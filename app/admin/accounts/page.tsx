import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { isMaster, requireUser } from "@/lib/auth";
import { listInstructors } from "@/lib/instructors";
import { vaultReady } from "@/lib/password-vault";
import { prisma } from "@/lib/prisma";
import { LocalTime } from "@/components/LocalTime";
import { SectionCard } from "@/components/admin/AdminBits";
import { InstructorSelect, PasswordCell } from "@/components/admin/AccountControls";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Accounts & Passwords — Admin — OPIc Mock" };

/** Every student's name, email and password. Master account only. */
export default async function AccountsPage() {
  if (!isMaster(await requireUser("/admin/accounts"))) notFound();

  const [students, instructors] = await Promise.all([
    prisma.user.findMany({
      where: { role: "user" },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, email: true, createdAt: true, instructorId: true, passwordEnc: true },
    }),
    listInstructors(),
  ]);

  return (
    <main style={{ maxWidth: 1180, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.3rem" }}>Accounts &amp; Passwords</h1>
      <p style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", fontSize: "0.9375rem", maxWidth: "75ch" }}>
        Only this account can open this page. “Not on file” means the student has not signed in since this page was added:
        their password appears after their next sign-in, or you can set a new one now.
      </p>
      {!vaultReady() && (
        <p role="alert" className="auth-error">
          Passwords cannot be shown because PASSWORD_VIEW_KEY is not set on this server. See .env.example.
        </p>
      )}
      <SectionCard padded={false}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr><th>Student</th><th>Email</th><th>Password</th><th>Instructor</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td><Link href={`/admin/students/${s.id}`} style={{ fontWeight: 600, color: "var(--text-primary)" }}>{s.name || "(no name)"}</Link></td>
                  <td style={{ overflowWrap: "anywhere" }}>{s.email}</td>
                  <td><PasswordCell userId={s.id} who={s.name || s.email} onFile={vaultReady() && s.passwordEnc !== null} /></td>
                  <td><InstructorSelect studentId={s.id} who={s.name || s.email} value={s.instructorId ?? ""} options={instructors} /></td>
                  <td style={{ whiteSpace: "nowrap" }}><LocalTime iso={s.createdAt.toISOString()} options={{ dateStyle: "medium" }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </main>
  );
}
