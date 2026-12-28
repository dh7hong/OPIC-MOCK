import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { canView, isStaff, requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LocalTime } from "@/components/LocalTime";
import { Flag } from "@/components/Flag";
import { Kpi, signed } from "@/components/admin/AdminBits";
import { ActivityTab, AnswersTab, CourseTab, ExamTab, Overview, PracticeTab } from "@/components/admin/StudentSections";
import { ATTEMPT_SELECT, INACTIVE_DAYS, daysSince, lastActive, summarizeCourse, summarizeKind, toAttempt } from "@/lib/admin-stats";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Student — Admin — OPIc Mock" };

const TABS = [
  ["overview", "Overview"],
  ["eng", "Mock Exam (ENG)"],
  ["kor", "Mock Exam (KOR)"],
  ["practice", "Practice by Type"],
  ["answers", "Every Answer"],
  ["course", "Novice Course"],
  ["intermediate", "Intermediate Course"],
  ["advanced", "Advanced Full Course"],
  ["activity", "All Activity"],
] as const;

/** One student, in full. Open to their instructor and the administrator. */
export default async function StudentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string; type?: string; lesson?: string }>;
}) {
  const { id } = await params;
  const base = `/admin/students/${id}`;
  const viewer = await requireUser(base);
  if (!isStaff(viewer)) notFound();

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      instructorId: true,
      instructor: { select: { name: true, flag: true } },
      examSessions: { select: ATTEMPT_SELECT, orderBy: { createdAt: "asc" } },
      learnProgress: { select: { lesson: true, itemId: true, bestMark: true, updatedAt: true } },
    },
  });
  // Another instructor's student looks exactly like a missing one.
  if (!user || !canView(viewer, user)) notFound();

  const { tab: tabParam, type, lesson } = await searchParams;
  const tab = TABS.find(([key]) => key === tabParam)?.[0] ?? "overview";

  const attempts = user.examSessions.map(toAttempt);
  const course = summarizeCourse(user.learnProgress, "full");
  const intermediate = summarizeCourse(user.learnProgress, "intermediate");
  const advanced = summarizeCourse(user.learnProgress, "advanced");
  const en = summarizeKind(attempts, "en");
  const ko = summarizeKind(attempts, "ko");
  const practice = summarizeKind(attempts, "practice");
  const active = lastActive(attempts, [course, intermediate, advanced], user.createdAt);
  const idle = daysSince(active);
  const speakingMin = Math.round(attempts.reduce((s, a) => s + (a.metrics?.totalSpeakingSec ?? 0), 0) / 60);

  return (
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <p style={{ margin: "0 0 0.75rem", fontSize: "0.875rem" }}>
        <Link href="/admin" style={{ color: "var(--seq-550)" }}>← All students</Link>
      </p>
      <h1 style={{ fontSize: "1.625rem", fontWeight: 650, margin: "0 0 0.25rem" }}>{user.name || user.email}</h1>
      <p style={{ margin: "0 0 1.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        {user.email} · instructor <Flag code={user.instructor?.flag} height={16} /> {user.instructor?.name ?? "not assigned"} · joined{" "}
        <LocalTime iso={user.createdAt.toISOString()} options={{ dateStyle: "medium" }} /> · last active{" "}
        <LocalTime iso={active.toISOString()} options={{ dateStyle: "medium" }} />{" "}
        {idle >= INACTIVE_DAYS ? <span className="admin-badge warn">{idle} days idle</span> : idle <= 1 ? <span className="admin-badge ok">active</span> : null}
      </p>

      <div className="admin-kpis">
        <Kpi href={en.latest ? `/results/${en.latest.id}` : undefined} label="Current level (ENG)" value={en.latest?.estimatedLevel ?? "—"} note={en.latest ? `latest of ${en.graded.length} graded` : "no graded exam yet"} />
        <Kpi href={en.best ? `/results/${en.best.id}` : undefined} label="Best level (ENG)" value={en.best?.estimatedLevel ?? "—"} note={en.best ? <LocalTime iso={en.best.createdAt.toISOString()} options={{ dateStyle: "medium" }} /> : undefined} />
        <Kpi href={`${base}?tab=eng`} label="ENG score since first" value={signed(en.change)} unit="/ 5" note={en.change !== null ? `${en.first!.overallScore!.toFixed(1)} → ${en.latest!.overallScore!.toFixed(1)}` : "needs two exams"} />
        <Kpi href={`${base}?tab=course`} label="Course progress" value={`${course.overall}%`} note={`${course.completed} of ${course.available} lessons done`} />
        {intermediate.started > 0 && <Kpi href={`${base}?tab=intermediate`} label="Intermediate Course" value={`${intermediate.overall}%`} note={`${intermediate.completed} of ${intermediate.available} lessons done`} />}
        {advanced.started > 0 && <Kpi href={`${base}?tab=advanced`} label="Advanced Course" value={`${advanced.overall}%`} note={`${advanced.completed} of ${advanced.available} lessons done`} />}
        <Kpi href={`${base}?tab=activity`} label="Attempts" value={String(attempts.length)} note={`${en.count} ENG · ${ko.count} KOR · ${practice.count} practice`} />
        <Kpi href={`${base}?tab=answers`} label="Time speaking" value={String(speakingMin)} unit="min" note="across all attempts" />
      </div>

      <nav className="mode-tabs" aria-label="Student record">
        {TABS.map(([key, label]) => (
          <Link key={key} href={key === "overview" ? base : `${base}?tab=${key}`} className="mode-tab" aria-current={tab === key ? "page" : undefined} style={{ whiteSpace: "nowrap" }}>
            {label}
          </Link>
        ))}
      </nav>

      {tab === "overview" && <Overview base={base} attempts={attempts} course={course} intermediate={intermediate} advanced={advanced} idle={idle} />}
      {tab === "eng" && <ExamTab kind="en" attempts={attempts} />}
      {tab === "kor" && <ExamTab kind="ko" attempts={attempts} />}
      {tab === "practice" && <PracticeTab base={base} attempts={attempts} type={type} />}
      {tab === "answers" && <AnswersTab base={base} userId={id} type={type} />}
      {tab === "course" && <CourseTab base={base} userId={id} course={course} lessonParam={lesson} />}
      {tab === "intermediate" && <CourseTab base={base} userId={id} course={intermediate} lessonParam={lesson} />}
      {tab === "advanced" && <CourseTab base={base} userId={id} course={advanced} lessonParam={lesson} />}
      {tab === "activity" && <ActivityTab base={base} userId={id} attempts={attempts} />}
    </main>
  );
}
