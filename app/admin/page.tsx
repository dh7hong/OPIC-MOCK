import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { isStaff, requireUser } from "@/lib/auth";
import { listInstructors } from "@/lib/instructors";
import { Flag } from "@/components/Flag";
import { prisma } from "@/lib/prisma";
import { OPIC_LEVELS } from "@/lib/opic";
import { LocalTime } from "@/components/LocalTime";
import { Delta, Kpi, LevelChip, SectionCard, Sparkline } from "@/components/admin/AdminBits";
import { INACTIVE_DAYS, daysSince, levelIndex, loadStudents, weakestCriterion, withinDays, type AttemptRow } from "@/lib/admin-stats";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin dashboard — OPIc Mock" };

/** Every student of the instructor signed in; for the administrator, every student. */
export default async function AdminPage({ searchParams }: { searchParams: Promise<{ instructor?: string }> }) {
  const viewer = await requireUser("/admin");
  if (!isStaff(viewer)) notFound();
  const seesAll = viewer.role === "admin";
  const heading = seesAll ? "Admin dashboard" : "My students";

  if (!process.env.DATABASE_URL) {
    return (
      <Shell>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 650 }}>{heading}</h1>
        <p style={{ color: "var(--text-secondary)" }}>The database is not configured.</p>
      </Shell>
    );
  }

  const { instructor: instructorParam } = await searchParams;
  const [everyone, legacy, instructors] = await Promise.all([
    loadStudents(viewer),
    seesAll ? prisma.examSession.count({ where: { userId: null } }) : 0,
    seesAll ? listInstructors() : [],
  ]);
  // The administrator can narrow the page to one instructor's students.
  const chosen = instructors.find((i) => i.id === instructorParam) ?? null;
  const students = chosen ? everyone.filter((s) => s.instructor?.id === chosen.id) : everyone;

  const all = students.flatMap((s) => s.attempts);
  const week = all.filter((a) => withinDays(a.createdAt, 7));
  const activeWeek = students.filter((s) => withinDays(s.lastActive, 7)).length;
  const failed = all.filter((a) => a.status === "grading_failed");

  const placed = students.filter((s) => s.en.latest);
  const medianIdx = placed.length
    ? placed.map((s) => levelIndex(s.en.latest!.estimatedLevel) ?? 0).sort((a, b) => a - b)[Math.floor(placed.length / 2)]
    : null;

  // Students who need a look.
  const attention: { id: string; who: string; reason: string }[] = [];
  for (const s of students) {
    const who = s.name || s.email;
    if (daysSince(s.lastActive) >= INACTIVE_DAYS) attention.push({ id: s.id, who, reason: `No activity for ${daysSince(s.lastActive)} days` });
    const g = s.en.graded;
    if (g.length >= 2 && (g[g.length - 1].levelRank ?? 0) < (g[g.length - 2].levelRank ?? 0)) {
      attention.push({ id: s.id, who, reason: `Level dropped ${g[g.length - 2].estimatedLevel} → ${g[g.length - 1].estimatedLevel} on the latest English exam` });
    }
    const f = s.attempts.filter((a) => a.status === "grading_failed" && withinDays(a.createdAt, 14)).length;
    if (f > 0) attention.push({ id: s.id, who, reason: `${f} attempt${f > 1 ? "s" : ""} not graded in the last 14 days` });
    if (s.attempts.length === 0 && s.course.started === 0 && s.intermediate.started === 0 && s.advanced.started === 0) attention.push({ id: s.id, who, reason: "Signed up but has not started anything" });
  }

  const sorted = [...students].sort((a, b) => b.lastActive.getTime() - a.lastActive.getTime());

  const withResults = sorted.filter((s) => s.en.latest || s.ko.latest || s.practice.latest);

  return (
    <Shell>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.3rem" }}>{heading}</h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
            Every student&apos;s exams, practice and course progress. Select a student for the full picture.
          </p>
        </div>
        <Link href="/history" className="btn btn-secondary">
          All attempts
        </Link>
      </div>

      {seesAll && (
        <nav className="mode-tabs" aria-label="Instructor">
          <Link href="/admin" className="mode-tab" aria-current={chosen ? undefined : "page"}>
            All students <span className="mono" style={{ color: "var(--text-muted)", fontWeight: 500 }}>{everyone.length}</span>
          </Link>
          {instructors.map((i) => (
            <Link key={i.id} href={`/admin?instructor=${i.id}`} className="mode-tab" aria-current={chosen?.id === i.id ? "page" : undefined} style={{ whiteSpace: "nowrap" }}>
              <Flag code={i.flag} height={18} /> {i.name}
              <span className="mono" style={{ color: "var(--text-muted)", fontWeight: 500 }}>{everyone.filter((s) => s.instructor?.id === i.id).length}</span>
            </Link>
          ))}
        </nav>
      )}

      <div className="admin-kpis">
        <Kpi label="Students" value={String(students.length)} note={`${activeWeek} active in the last 7 days`} />
        <Kpi label="Attempts this week" value={String(week.length)} note={`${all.length} in total`} />
        <Kpi label="English exams" value={String(all.filter((a) => a.kind === "en").length)} note={`${all.filter((a) => a.kind === "ko").length} Korean-answer`} />
        <Kpi label="Practice sets" value={String(all.filter((a) => a.kind === "practice").length)} note="by question type" />
        <Kpi label="Median current level" value={medianIdx !== null ? OPIC_LEVELS[medianIdx] : "—"} note={`${placed.length} student${placed.length === 1 ? "" : "s"} placed`} />
        <Kpi label="Not graded" value={String(failed.length)} note="grading failed" />
      </div>

      <div className="admin-two-col admin-section">
        <SectionCard>
          <h2 style={{ fontSize: "1rem", fontWeight: 650, margin: "0 0 0.25rem" }}>Latest results</h2>
          <p style={{ margin: "0 0 0.75rem", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
            Each student&apos;s most recent level and score out of 5. Select one to open it.
          </p>
          {withResults.length === 0 ? (
            <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>No graded results yet.</p>
          ) : (
            <table className="admin-table latest-results">
              <thead>
                <tr><th>Student</th><th>Exam (ENG)</th><th>Exam (KOR)</th><th>Practice</th></tr>
              </thead>
              <tbody>
                {withResults.map((s) => (
                  <tr key={s.id}>
                    <td><Link href={`/admin/students/${s.id}`} style={{ fontWeight: 600, color: "var(--text-primary)" }}>{s.name || s.email}</Link></td>
                    <td><LatestResult attempt={s.en.latest} /></td>
                    <td><LatestResult attempt={s.ko.latest} /></td>
                    <td><LatestResult attempt={s.practice.latest} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </SectionCard>

        <SectionCard>
          <h2 style={{ fontSize: "1rem", fontWeight: 650, margin: "0 0 0.75rem" }}>Needs attention</h2>
          {attention.length === 0 ? (
            <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>Nothing to flag. Every student is active and grading is working.</p>
          ) : (
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.6rem" }}>
              {attention.slice(0, 12).map((a, i) => (
                <li key={i} style={{ fontSize: "0.875rem" }}>
                  <Link href={`/admin/students/${a.id}`} style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    {a.who}
                  </Link>
                  <span style={{ color: "var(--text-secondary)" }}> — {a.reason}</span>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      <section className="admin-section">
        <h2>Students</h2>
        <p className="admin-sub">Most recently active first. English exam figures are from graded attempts.</p>
        {students.length === 0 ? (
          <SectionCard>
            <p style={{ margin: 0, color: "var(--text-secondary)" }}>No student accounts yet.</p>
          </SectionCard>
        ) : (
          <SectionCard padded={false}>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    {seesAll && <th>Instructor</th>}
                    <th>Last active</th>
                    <th>Current level</th>
                    <th>Best</th>
                    <th className="num">Score change</th>
                    <th>English trend</th>
                    <th className="num">Exams ENG / KOR</th>
                    <th className="num">Practice</th>
                    <th>Course</th>
                    <th>Weakest area</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((s) => {
                    const idle = daysSince(s.lastActive);
                    const weak = weakestCriterion([...s.en.graded, ...s.practice.graded].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()));
                    return (
                      <tr key={s.id}>
                        <td style={{ minWidth: 170 }}>
                          <Link href={`/admin/students/${s.id}`} style={{ fontWeight: 600, color: "var(--text-primary)", textDecoration: "none" }}>
                            {s.name || s.email}
                          </Link>
                          {s.name && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", overflowWrap: "anywhere" }}>{s.email}</div>}
                        </td>
                        {seesAll && (
                          <td style={{ whiteSpace: "nowrap" }}>
                            <Flag code={s.instructor?.flag} height={16} /> {s.instructor?.name ?? "—"}
                          </td>
                        )}
                        <td style={{ whiteSpace: "nowrap" }}>
                          <LocalTime iso={s.lastActive.toISOString()} options={{ dateStyle: "medium" }} />
                          <div>
                            {idle >= INACTIVE_DAYS ? (
                              <span className="admin-badge warn">{idle} days idle</span>
                            ) : idle <= 1 ? (
                              <span className="admin-badge ok">active</span>
                            ) : (
                              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{idle} days ago</span>
                            )}
                          </div>
                        </td>
                        <td>{s.en.latest ? <Link href={`/results/${s.en.latest.id}`} style={{ color: "inherit" }}><LevelChip level={s.en.latest.estimatedLevel} /></Link> : "—"}</td>
                        <td>{s.en.best ? <Link href={`/results/${s.en.best.id}`} style={{ color: "inherit" }}><LevelChip level={s.en.best.estimatedLevel} /></Link> : "—"}</td>
                        <td className="num"><Delta value={s.en.change} /></td>
                        <td><Sparkline values={s.en.graded.map((a) => a.overallScore as number)} /></td>
                        <td className="num mono"><Link href={`/admin/students/${s.id}?tab=eng`} style={{ color: "var(--seq-550)" }}>{s.en.count}</Link> / <Link href={`/admin/students/${s.id}?tab=kor`} style={{ color: "var(--seq-550)" }}>{s.ko.count}</Link></td>
                        <td className="num mono"><Link href={`/admin/students/${s.id}?tab=practice`} style={{ color: "var(--seq-550)" }}>{s.practice.count}</Link></td>
                        <td style={{ minWidth: 120 }}>
                          <div className="bar-track" aria-hidden><div className="bar-fill" style={{ width: `${s.course.overall}%` }} /></div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 3 }}>
                            <Link href={`/admin/students/${s.id}?tab=course`} style={{ color: "var(--seq-550)" }}>{s.course.overall}% · {s.course.completed}/{s.course.available} lessons</Link>
                            {s.intermediate.started > 0 && (
                              <Link href={`/admin/students/${s.id}?tab=intermediate`} style={{ color: "var(--seq-550)", display: "block" }}>Intermediate: {s.intermediate.overall}% · {s.intermediate.completed}/{s.intermediate.available}</Link>
                            )}
                            {s.advanced.started > 0 && (
                              <Link href={`/admin/students/${s.id}?tab=advanced`} style={{ color: "var(--seq-550)", display: "block" }}>Advanced: {s.advanced.overall}% · {s.advanced.completed}/{s.advanced.available}</Link>
                            )}
                          </div>
                        </td>
                        <td style={{ fontSize: "0.8125rem" }}>
                          {weak ? (
                            <>
                              {weak.label} <span className="mono" style={{ color: "var(--text-muted)" }}>{weak.mean.toFixed(1)}</span>
                            </>
                          ) : (
                            <span style={{ color: "var(--text-muted)" }}>—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionCard>
        )}
        {legacy > 0 && (
          <p style={{ margin: "0.75rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
            {legacy} attempt{legacy > 1 ? "s" : ""} saved before accounts existed —{" "}
            <Link href="/history?user=none">view them</Link>.
          </p>
        )}
      </section>
    </Shell>
  );
}

function LatestResult({ attempt }: { attempt: AttemptRow | null }) {
  if (!attempt) return <span style={{ color: "var(--text-muted)" }}>—</span>;
  return (
    <Link href={`/results/${attempt.id}`} style={{ color: "var(--seq-550)", whiteSpace: "nowrap" }}>
      <LevelChip level={attempt.estimatedLevel} /> <span className="mono">{attempt.overallScore?.toFixed(1)}</span>
    </Link>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <main style={{ maxWidth: 1180, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>{children}</main>;
}
