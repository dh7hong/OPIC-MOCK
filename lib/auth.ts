import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";

const scrypt = promisify(scryptCb) as (
  password: string,
  salt: Buffer,
  keylen: number,
  options: { N: number; r: number; p: number; maxmem: number },
) => Promise<Buffer>;

export const SESSION_COOKIE = "opic_session";
const SESSION_DAYS = 30;

/**
 * The administrator sees every examinee's attempts. The account is created the
 * first time someone signs in with ADMIN_EMAIL and ADMIN_PASSWORD, so the
 * password never lives in the repository.
 */
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "dh7hong@gmail.com").trim().toLowerCase();

export type Role = "user" | "instructor" | "admin";

export type CurrentUser = {
  id: string;
  email: string;
  name: string | null;
  role: Role;
};

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

// ---------------------------------------------------------------------------
// Passwords — scrypt from Node's standard library, no native dependency.
// ---------------------------------------------------------------------------

const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password.normalize("NFKC"), salt, SCRYPT.keylen, {
    N: SCRYPT.N,
    r: SCRYPT.r,
    p: SCRYPT.p,
    maxmem: 64 * 1024 * 1024,
  });
  return [
    "scrypt",
    SCRYPT.N,
    SCRYPT.r,
    SCRYPT.p,
    salt.toString("base64url"),
    hash.toString("base64url"),
  ].join("$");
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, saltB64, hashB64] = parts;
  const expected = Buffer.from(hashB64, "base64url");
  try {
    const actual = await scrypt(password.normalize("NFKC"), Buffer.from(saltB64, "base64url"), expected.length, {
      N: Number(n),
      r: Number(r),
      p: Number(p),
      maxmem: 64 * 1024 * 1024,
    });
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

/** Constant-time string comparison for the bootstrap admin password. */
export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

// A hash of a throwaway password, compared against when an email is unknown
// so a wrong email takes as long as a wrong password.
let dummyHash: Promise<string> | null = null;
export function getDummyHash(): Promise<string> {
  dummyHash ??= hashPassword(randomBytes(12).toString("hex"));
  return dummyHash;
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

function digest(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function startSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await prisma.authSession.create({
    data: { tokenHash: digest(token), userId, expiresAt },
  });

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    // Plain http on localhost would drop a Secure cookie in Safari.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    await prisma.authSession.deleteMany({ where: { tokenHash: digest(token) } }).catch(() => undefined);
  }
  store.delete(SESSION_COOKIE);
}

/** The signed-in user for this request, or null. Cached per request. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  if (!process.env.DATABASE_URL) return null;
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const row = await prisma.authSession.findUnique({
    where: { tokenHash: digest(token) },
    select: {
      id: true,
      expiresAt: true,
      user: { select: { id: true, email: true, name: true, role: true } },
    },
  });
  if (!row) return null;
  if (row.expiresAt.getTime() < Date.now()) {
    await prisma.authSession.delete({ where: { id: row.id } }).catch(() => undefined);
    return null;
  }

  return {
    id: row.user.id,
    email: row.user.email,
    name: row.user.name,
    role: row.user.role === "admin" || row.user.role === "instructor" ? row.user.role : "user",
  };
});

/** For pages: sends a signed-out visitor to the sign-in page and back. */
export async function requireUser(returnTo: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return user;
}

/** Only same-site relative paths are allowed as a post-login destination. */
export function safeNext(next: unknown, fallback = "/history"): string {
  if (typeof next !== "string") return fallback;
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}

/** Instructors and the administrator: the people who have students to look after. */
export function isStaff(user: CurrentUser): boolean {
  return user.role === "admin" || user.role === "instructor";
}

/** The master account: the only one that manages instructors and sees passwords. */
export function isMaster(user: CurrentUser | null): user is CurrentUser {
  return user !== null && user.role === "admin" && user.email === ADMIN_EMAIL;
}

/** The owner of some results, as far as access is concerned. Null: saved before accounts existed. */
export type Owner = { id: string; instructorId: string | null } | null;

/**
 * Whether this user may see a person's results and progress: their own, a
 * student of theirs, or (the administrator) anyone's.
 */
export function canView(user: CurrentUser, owner: Owner): boolean {
  if (user.role === "admin") return true;
  if (!owner) return false;
  return owner.id === user.id || (user.role === "instructor" && owner.instructorId === user.id);
}

/** Deleting is narrower than viewing: an instructor cannot delete a student's attempts. */
export function canDelete(user: CurrentUser, ownerId: string | null): boolean {
  return user.role === "admin" || (ownerId !== null && ownerId === user.id);
}

/** The students a member of staff may see, as a database filter. */
export function studentScope(user: CurrentUser): { role: string; instructorId?: string } {
  return user.role === "admin" ? { role: "user" } : { role: "user", instructorId: user.id };
}
