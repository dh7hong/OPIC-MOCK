"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import {
  ADMIN_EMAIL,
  endSession,
  getCurrentUser,
  getDummyHash,
  hashPassword,
  normalizeEmail,
  safeEqual,
  startSession,
  verifyPassword,
} from "@/lib/auth";

export type AuthFormState = {
  error?: string;
  fieldErrors?: { name?: string; email?: string; password?: string; confirm?: string };
  email?: string;
  name?: string;
} | undefined;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------------------------------------------------------------------
// A light brake on password guessing: after 8 failures for one email (or one
// address) inside 15 minutes, further tries are refused until the window
// passes. It lives in memory, so it is per server instance — enough to make
// guessing slow, not a substitute for a firewall rule.
// ---------------------------------------------------------------------------
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;
const failures = new Map<string, { count: number; first: number }>();

function tooMany(key: string): boolean {
  const f = failures.get(key);
  if (!f) return false;
  if (Date.now() - f.first > WINDOW_MS) {
    failures.delete(key);
    return false;
  }
  return f.count >= MAX_FAILURES;
}
function recordFailure(key: string) {
  const f = failures.get(key);
  if (!f || Date.now() - f.first > WINDOW_MS) failures.set(key, { count: 1, first: Date.now() });
  else f.count += 1;
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

function noDatabase(): AuthFormState {
  return { error: "The database is not configured, so accounts are unavailable." };
}

// ---------------------------------------------------------------------------

export async function login(_prev: AuthFormState, form: FormData): Promise<AuthFormState> {
  if (!process.env.DATABASE_URL) return noDatabase();

  const email = normalizeEmail(String(form.get("email") ?? ""));
  const password = String(form.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter your email and password.", email };
  }

  const ip = await clientIp();
  if (tooMany(`e:${email}`) || tooMany(`i:${ip}`)) {
    return { error: "Too many failed attempts. Wait 15 minutes and try again.", email };
  }

  let user = await prisma.user.findUnique({ where: { email } });

  // First sign-in of the administrator creates the account from the
  // ADMIN_PASSWORD environment variable.
  if (!user && email === ADMIN_EMAIL) {
    const bootstrap = process.env.ADMIN_PASSWORD;
    if (bootstrap && safeEqual(password, bootstrap)) {
      user = await prisma.user.create({
        data: { email, name: "Administrator", role: "admin", passwordHash: await hashPassword(password) },
      });
    }
  }

  const ok = user
    ? await verifyPassword(password, user.passwordHash)
    : (await verifyPassword(password, await getDummyHash()), false);

  if (!user || !ok) {
    recordFailure(`e:${email}`);
    recordFailure(`i:${ip}`);
    return { error: "That email and password do not match an account.", email };
  }

  // Keep the administrator's role correct even if the row was edited.
  if (email === ADMIN_EMAIL && user.role !== "admin") {
    await prisma.user.update({ where: { id: user.id }, data: { role: "admin" } });
  }

  failures.delete(`e:${email}`);
  await startSession(user.id);
  // A student who has not filled in the profile page does that first; then
  // every sign-in goes to the speaker and microphone check.
  redirect(user.name?.trim() ? "/check" : "/profile");
}

export async function signup(_prev: AuthFormState, form: FormData): Promise<AuthFormState> {
  if (!process.env.DATABASE_URL) return noDatabase();

  const name = String(form.get("name") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  const email = normalizeEmail(String(form.get("email") ?? ""));
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");

  const fieldErrors: NonNullable<AuthFormState>["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Enter the student name.";
  if (!EMAIL_RE.test(email) || email.length > 254) fieldErrors.email = "Enter a valid email address.";
  if (password.length < 8) fieldErrors.password = "Use at least 8 characters.";
  else if (password.length > 200) fieldErrors.password = "Use at most 200 characters.";
  if (confirm !== password) fieldErrors.confirm = "The passwords do not match.";

  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, email, name };

  if (email === ADMIN_EMAIL) {
    return { error: "This email is reserved. Sign in instead.", email, name };
  }

  const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (existing) {
    return { fieldErrors: { email: "An account with this email already exists. Sign in instead." }, email, name };
  }

  let userId: string;
  try {
    const created = await prisma.user.create({
      data: { email, name, role: "user", passwordHash: await hashPassword(password) },
      select: { id: true },
    });
    userId = created.id;
  } catch {
    // A double-submit can race the uniqueness check above.
    return { fieldErrors: { email: "An account with this email already exists. Sign in instead." }, email, name };
  }

  await startSession(userId);
  // The name was given here, so a new account goes straight to the
  // speaker and microphone check.
  redirect("/check");
}

export type ProfileFormState = { error?: string; saved?: boolean; name?: string } | undefined;

/** Saves the student name from the profile page. */
export async function saveProfile(_prev: ProfileFormState, form: FormData): Promise<ProfileFormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=%2Fprofile");

  const name = String(form.get("name") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  if (!name) return { error: "Enter the student name.", name };

  await prisma.user.update({ where: { id: user.id }, data: { name } });
  // Re-render the layout from the root, so the name in the header (and on
  // every page already visited) shows the new name straight away.
  revalidatePath("/", "layout");

  // The first time through, sign-in goes on to the speaker and microphone check.
  if (!user.name?.trim()) redirect("/check");
  return { saved: true, name };
}

export async function logout(): Promise<void> {
  await endSession();
  redirect("/");
}
