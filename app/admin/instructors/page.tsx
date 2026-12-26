import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { isMaster, requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Flag } from "@/components/Flag";
import { SectionCard } from "@/components/admin/AdminBits";
import { AddInstructorForm, InstructorActions } from "@/components/admin/AccountControls";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Instructors — Admin — OPIc Mock" };

/** Who students can choose as their instructor. Master account only. */
export default async function InstructorsPage() {
  if (!isMaster(await requireUser("/admin/instructors"))) notFound();

  const instructors = await prisma.user.findMany({
    where: { role: { in: ["instructor", "admin"] } },
    orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    select: { id: true, name: true, email: true, flag: true, role: true, _count: { select: { students: true } } },
  });

  return (
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.3rem" }}>Instructors</h1>
      <p style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
        Students choose one of these people when they sign up. An instructor sees only their own students.
      </p>

      <section className="admin-section">
        <SectionCard padded={false}>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr><th>Instructor</th><th>Email</th><th className="num">Students</th><th>Manage</th></tr>
              </thead>
              <tbody>
                {instructors.map((i) => (
                  <tr key={i.id}>
                    <td style={{ whiteSpace: "nowrap", fontWeight: 600 }}>
                      <span style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center" }}>
                        <Flag code={i.flag} /> {i.name ?? "Instructor"}
                      </span>
                      {i.role === "admin" && <span className="admin-badge muted" style={{ marginLeft: "0.5rem" }}>Master account</span>}
                    </td>
                    <td>{i.email}</td>
                    <td className="num mono"><Link href={`/admin?instructor=${i.id}`} style={{ color: "var(--seq-550)" }}>{i._count.students}</Link></td>
                    <td>{i.role === "admin" ? <span style={{ color: "var(--text-muted)" }}>—</span> : <InstructorActions id={i.id} name={i.name ?? i.email} />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </section>

      <section className="admin-section">
        <h2>Add an instructor</h2>
        <p className="admin-sub">A new instructor gets a random password to sign in with. If the email already has a student account, that account becomes the instructor account.</p>
        <SectionCard><AddInstructorForm /></SectionCard>
      </section>
    </main>
  );
}
