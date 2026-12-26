"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { ADMIN_EMAIL, getCurrentUser, hashPassword, isMaster, normalizeEmail } from "@/lib/auth";
import { generatePassword, openPassword, sealPassword } from "@/lib/password-vault";
import { isFlag } from "@/components/Flag";

/**
 * Account management. Every action checks for the master account itself: a
 * server action can be called directly, without going through its page.
 */

const DENIED = "Only the administrator can do this.";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type InstructorFormState =
  | { error?: string; done?: string; password?: string; name?: string; email?: string; flag?: string }
  | undefined;

/** Adds an instructor: a new account, or an existing student account turned into one. */
export async function addInstructor(_prev: InstructorFormState, form: FormData): Promise<InstructorFormState> {
  if (!isMaster(await getCurrentUser())) return { error: DENIED };

  const name = String(form.get("name") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  const email = normalizeEmail(String(form.get("email") ?? ""));
  const flagRaw = String(form.get("flag") ?? "");
  const flag = isFlag(flagRaw) ? flagRaw : null;
  const kept = { name, email, flag: flagRaw };

  if (!name) return { error: "Enter the instructor's name.", ...kept };
  if (!EMAIL_RE.test(email) || email.length > 254) return { error: "Enter a valid email address.", ...kept };

  const existing = await prisma.user.findUnique({ where: { email }, select: { id: true, role: true } });
  if (existing && existing.role !== "user") return { error: "That email already belongs to an instructor.", ...kept };

  if (existing) {
    // Their password still works. The readable copy is for students only.
    await prisma.user.update({
      where: { id: existing.id },
      data: { name, flag, role: "instructor", instructorId: null, passwordEnc: null },
    });
    revalidatePath("/admin", "layout");
    return { done: `${name} already had an account, so it is now an instructor account. They sign in with the same password.` };
  }

  const password = generatePassword();
  try {
    await prisma.user.create({
      data: { email, name, flag, role: "instructor", passwordHash: await hashPassword(password) },
    });
  } catch {
    return { error: "That email already has an account.", ...kept };
  }
  revalidatePath("/admin", "layout");
  return { done: `${name} was added. Give them this password; it is shown only once.`, password };
}

/** Takes instructor access away. Their students move to the administrator. */
export async function removeInstructor(id: string): Promise<{ error?: string }> {
  const viewer = await getCurrentUser();
  if (!isMaster(viewer)) return { error: DENIED };
  const target = await prisma.user.findUnique({ where: { id }, select: { role: true } });
  if (target?.role !== "instructor") return { error: "That instructor was not found." };

  await prisma.$transaction([
    prisma.user.updateMany({ where: { instructorId: id }, data: { instructorId: viewer.id } }),
    prisma.user.update({ where: { id }, data: { role: "user", flag: null, instructorId: viewer.id } }),
  ]);
  revalidatePath("/admin", "layout");
  return {};
}

/** Moves a student to another instructor. */
export async function assignInstructor(studentId: string, instructorId: string): Promise<{ error?: string }> {
  if (!isMaster(await getCurrentUser())) return { error: DENIED };
  const instructor = await prisma.user.findFirst({
    where: { id: instructorId, role: { in: ["instructor", "admin"] } },
    select: { id: true },
  });
  if (!instructor) return { error: "That instructor was not found." };
  const { count } = await prisma.user.updateMany({
    where: { id: studentId, role: "user" },
    data: { instructorId: instructor.id },
  });
  if (count === 0) return { error: "That student was not found." };
  revalidatePath("/admin", "layout");
  return {};
}

/** One student's password, fetched only when the administrator asks to see it. */
export async function revealPassword(studentId: string): Promise<{ password?: string; error?: string }> {
  if (!isMaster(await getCurrentUser())) return { error: DENIED };
  const row = await prisma.user.findFirst({
    where: { id: studentId, role: "user" },
    select: { email: true, passwordEnc: true },
  });
  const password = row?.passwordEnc ? openPassword(row.passwordEnc, row.email) : null;
  return password === null ? { error: "Not on file" } : { password };
}

/** Sets a new random password and signs the person out everywhere. */
export async function resetPassword(userId: string): Promise<{ password?: string; error?: string }> {
  if (!isMaster(await getCurrentUser())) return { error: DENIED };
  const row = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, role: true } });
  if (!row || row.role === "admin" || row.email === ADMIN_EMAIL) return { error: "That account cannot be reset here." };

  const password = generatePassword();
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: await hashPassword(password),
        passwordEnc: row.role === "user" ? sealPassword(password, row.email) : null,
      },
    }),
    prisma.authSession.deleteMany({ where: { userId } }),
  ]);
  revalidatePath("/admin/accounts");
  return { password };
}
