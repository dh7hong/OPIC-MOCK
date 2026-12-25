import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TYPE_LABEL, type QuestionType } from "@/lib/questions";
import { PRACTICE_TYPES, getPracticeType, practiceSlugForQuestionType } from "@/lib/practice";
import { LocalTime } from "@/components/LocalTime";
import { LevelTrend } from "@/components/LevelTrend";
import { ProgressPanel, type ProgressAttempt } from "@/components/ProgressPanel";
import { BarRow, Delta, Kpi, LevelChip, SectionCard, Sparkline, signed } from "@/components/admin/AdminBits";
import {
  ATTEMPT_SELECT,
  INACTIVE_DAYS,
  RUBRIC_KEYS,
  daysSince,
  lastActive,
  summarizeCourse,
  summarizeKind,
  toAttempt,
  weakestCriterion,
  type AttemptRow,
  type KindSummary,
} from "@/lib/admin-stats";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Student — Admin — OPIc Mock" };

const KIND_LABEL = { en: "English exam", ko: "Korean-answer exam", practice: "Practice" } as const;

function toProgress(graded: AttemptRow[]): ProgressAttempt[] {
  return graded.map((a) => ({
    id: a.id,
    at: a.createdAt.toISOString(),
    score: a.overallScore as number,
    level: a.estimatedLevel,
    rubric: {
      fluency: a.fluencyScore,
      grammar: a.grammarScore,
      vocabulary: a.vocabularyScore,
      task: a.taskScore,
      coherence: a.coherenceScore,
    },
  }));
}

function trend(graded: AttemptRow[]) {
  return graded
    .filter((a) => a.levelRank !== null && a.estimatedLevel)
    .map((a) => ({ rank: a.levelRank as number, level: a.estimatedLevel as string, at: a.createdAt.toISOString() }));
}

export default async function StudentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await requireUser(`/admin/students/${id}`);
  if (viewer.role !== "admin") notFound();

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      examSessions: { select: ATTEMPT_SELECT, orderBy: { createdAt: "asc" } },
      learnProgress: { select: { lesson: true, itemId: true, bestMark: true, updatedAt: true, attempts: true } },
    },
  });
  if (!user) notFound();

  const answers = await prisma.answer.findMany({
    where: { session: { userId: id }, score: { not: null }, skipped: false },
    select: { questionType: true, score: true, wordCount: true, session: { select: { createdAt: true } } },
    orderBy: { session: { createdAt: "asc" } },
  });

  const attempts = user.examSessions.map(toAttempt);
  const course = summarizeCourse(user.learnProgress);
  const en = summarizeKind(attempts, "en");
  const ko = summarizeKind(attempts, "ko");
  const practice = summarizeKind(attempts, "practice");
  const active = lastActive(attempts, course, user.createdAt);
  const idle = daysSince(active);
  const speakingMin = Math.round(attempts.reduce((s, a) => s + (a.metrics?.totalSpeakingSec ?? 0), 0) / 60);
  const exercisesTried = user.learnProgress.filter((r) => r.bestMark !== "done");
  const firstTry = exercisesTried.filter((r) => r.bestMark === "independent").length;

  // ---- performance by question type, from every graded answer ------------
  const byType = new Map<string, { scores: number[]; words: number[] }>();
  for (const a of answers) {
    const key = a.questionType.startsWith("roleplay") ? "roleplay" : a.questionType;
    const e = byType.get(key) ?? { scores: [], words: [] };
    e.scores.push(a.score as number);
    e.words.push(a.wordCount);
    byType.set(key, e);
  }
  const mean = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
  const typeRows = [...byType.entries()]
    .map(([key, e]) => ({
      key,
      label: key === "roleplay" ? "Role play (all parts)" : (TYPE_LABEL[key as QuestionType] ?? key),
      practiceSlug: key === "roleplay" ? "role-play" : practiceSlugForQuestionType(key),
      count: e.scores.length,
      avg: mean(e.scores),
      recent: mean(e.scores.slice(-5)),
      early: mean(e.scores.slice(0, 5)),
      words: Math.round(mean(e.words)),
    }))
    .sort((a, b) => a.avg - b.avg);

  // ---- recommendations -----------------------------------------------------
  const recs: { text: string; href?: string; cta?: string }[] = [];
  const weakType = typeRows.find((t) => t.count >= 2 && t.practiceSlug);
  if (weakType) {
    const p = getPracticeType(weakType.practiceSlug);
    recs.push({
      text: `Weakest question type: ${weakType.label} (average ${weakType.avg.toFixed(1)} / 5 over ${weakType.count} answers).`,
      href: p ? `/practice/${p.slug}` : undefined,
      cta: p ? `${p.label} practice` : undefined,
    });
  }
  const weak = weakestCriterion([...en.graded, ...practice.graded].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()));
  if (weak) recs.push({ text: `Lowest rubric criterion over recent attempts: ${weak.label} (${weak.mean.toFixed(1)} / 5).` });
  const untried = PRACTICE_TYPES.filter((p) => !attempts.some((a) => a.practiceType === p.slug));
  if (untried.length) recs.push({ text: `Question types never practised: ${untried.map((p) => p.label).join(", ")}.` });
  const latestM = en.latest?.metrics;
  if (latestM && latestM.paragraphLengthRate < 0.5) {
    recs.push({ text: `Only ${Math.round(latestM.paragraphLengthRate * 100)}% of answers on the latest English exam reached paragraph length (90+ words). Longer answers are needed for IM3 and above.` });
  }
  if (latestM && latestM.avgFillerRate > 0.08) {
    recs.push({ text: `Fillers and hedges made up ${(latestM.avgFillerRate * 100).toFixed(1)}% of words on the latest English exam — work on pausing silently instead.` });
  }
  if (course.available && course.overall < 100) {
    const next = course.perLesson.find((l) => l.percent < 100);
    if (next) recs.push({ text: `Course: ${course.overall}% complete. Next unfinished lesson: ${next.number}. ${next.title}.`, href: `/learn/${next.number}`, cta: "Open lesson" });
  }
  if (idle >= INACTIVE_DAYS) recs.push({ text: `No activity for ${idle} days — worth a check-in.` });
  if (en.count === 0) recs.push({ text: "No English mock exam yet: a first full exam gives a starting level to measure progress against.", href: "/exam", cta: "Mock exam" });

  // ---- recent activity -----------------------------------------------------
  const lessonDays = new Map<string, { at: Date; lessons: Set<number>; items: number }>();
  for (const r of user.learnProgress) {
    const day = r.updatedAt.toISOString().slice(0, 10);
    const e = lessonDays.get(day) ?? { at: r.updatedAt, lessons: new Set<number>(), items: 0 };
    e.lessons.add(r.lesson);
    e.items += 1;
    if (r.updatedAt > e.at) e.at = r.updatedAt;
    lessonDays.set(day, e);
  }
  const activity = [
    ...attempts.map((a) => ({
      at: a.createdAt,
      what: a.practiceType ? `${getPracticeType(a.practiceType)?.label ?? a.practiceType} practice` : KIND_LABEL[a.kind],
      detail:
        a.status === "graded"
          ? `${a.estimatedLevel ?? "—"} · ${a.overallScore?.toFixed(1) ?? "—"} / 5 · difficulty ${a.difficulty}`
          : a.status === "grading_failed"
            ? "not graded"
            : "in progress",
      href: `/results/${a.id}`,
    })),
    ...[...lessonDays.values()].map((d) => ({
      at: d.at,
      what: "Course",
      detail: `worked on lesson ${[...d.lessons].sort((a, b) => a - b).join(", ")} (${d.items} exercise${d.items > 1 ? "s" : ""})`,
      href: undefined as string | undefined,
    })),
  ]
    .sort((a, b) => b.at.getTime() - a.at.getTime())
    .slice(0, 15);

  const enMetrics = en.graded.filter((a) => a.metrics);
  const metricRows: { label: string; get: (a: AttemptRow) => number; fmt: (n: number) => string; max: number; better: "up" | "down" }[] = [
    { label: "Speaking rate (wpm)", get: (a) => a.metrics!.avgWpm, fmt: (n) => n.toFixed(0), max: 180, better: "up" },
    { label: "Average answer length (s)", get: (a) => a.metrics!.avgAnswerSec, fmt: (n) => n.toFixed(0), max: 150, better: "up" },
    { label: "Words per sentence", get: (a) => a.metrics!.avgWordsPerSentence, fmt: (n) => n.toFixed(1), max: 25, better: "up" },
    { label: "Paragraph-length answers", get: (a) => a.metrics!.paragraphLengthRate * 100, fmt: (n) => `${n.toFixed(0)}%`, max: 100, better: "up" },
    { label: "Distinct connectives", get: (a) => a.metrics!.distinctConnectives, fmt: (n) => n.toFixed(0), max: 30, better: "up" },
    { label: "Fillers + hedges", get: (a) => a.metrics!.avgFillerRate * 100, fmt: (n) => `${n.toFixed(1)}%`, max: 20, better: "down" },
  ];

  return (
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <p style={{ margin: "0 0 0.75rem", fontSize: "0.875rem" }}>
        <Link href="/admin" style={{ color: "var(--seq-550)" }}>← Admin dashboard</Link>
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end", marginBottom: "1.5rem" }}>
        <div>
          <h1 style={{ fontSize: "1.625rem", fontWeight: 650, margin: "0 0 0.25rem" }}>{user.name || user.email}</h1>
          <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
            {user.email} · joined <LocalTime iso={user.createdAt.toISOString()} options={{ dateStyle: "medium" }} /> · last active{" "}
            <LocalTime iso={active.toISOString()} options={{ dateStyle: "medium" }} />{" "}
            {idle >= INACTIVE_DAYS ? <span className="admin-badge warn">{idle} days idle</span> : idle <= 1 ? <span className="admin-badge ok">active</span> : null}
          </p>
        </div>
        <Link href={`/history?user=${user.id}`} className="btn btn-secondary">All attempts</Link>
      </div>

      <div className="admin-kpis">
        <Kpi label="Current level (ENG)" value={en.latest?.estimatedLevel ?? "—"} note={en.latest ? <>latest of {en.graded.length} graded</> : "no graded exam yet"} />
        <Kpi label="Best level (ENG)" value={en.best?.estimatedLevel ?? "—"} note={en.best ? <LocalTime iso={en.best.createdAt.toISOString()} options={{ dateStyle: "medium" }} /> : undefined} />
        <Kpi label="Score since first exam" value={signed(en.change)} unit="/ 5" note={en.first && en.latest ? `${en.first.overallScore!.toFixed(1)} → ${en.latest.overallScore!.toFixed(1)}` : "needs two exams"} />
        <Kpi label="Course progress" value={`${course.overall}%`} note={`${course.completed} of ${course.available} lessons done`} />
        <Kpi label="Attempts" value={String(attempts.length)} note={`${en.count} ENG · ${ko.count} KOR · ${practice.count} practice`} />
        <Kpi label="Time speaking" value={String(speakingMin)} unit="min" note="across all attempts" />
      </div>

      {recs.length > 0 && (
        <section className="admin-section">
          <h2>Recommended focus</h2>
          <p className="admin-sub">Worked out from the student&apos;s scores, speech measurements and activity.</p>
          <SectionCard>
            <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "0.5rem", fontSize: "0.9rem" }}>
              {recs.map((r, i) => (
                <li key={i}>
                  {r.text}{" "}
                  {r.href && (
                    <Link href={r.href} style={{ color: "var(--seq-550)", fontWeight: 600, whiteSpace: "nowrap" }}>
                      {r.cta} →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </SectionCard>
        </section>
      )}

      <section className="admin-section">
        <h2>English learning progress · Full Course</h2>
        <p className="admin-sub">
          A lesson counts as done when every core exercise has been answered correctly, with or without a hint.
        </p>
        <div className="admin-two-col">
          <SectionCard>
            <div style={{ display: "grid", gap: "0.35rem", maxHeight: 340, overflowY: "auto", paddingRight: 4 }}>
              {course.perLesson.map((l) => (
                <BarRow key={l.number} label={<span title={l.title}>{l.number}. {l.title}</span>} value={l.percent} max={100} display={`${l.percent}%`} />
              ))}
            </div>
          </SectionCard>
          <SectionCard>
            <h3 style={{ fontSize: "0.875rem", fontWeight: 650, margin: "0 0 0.75rem" }}>How exercises were answered</h3>
            <div style={{ display: "grid", gap: "0.45rem" }}>
              {(
                [
                  ["Correct on their own", course.marks.independent],
                  ["Correct with a hint", course.marks.hint],
                  ["Still needs a retry", course.marks.retry],
                ] as const
              ).map(([label, n]) => (
                <BarRow key={label} label={label} value={n} max={Math.max(1, exercisesTried.length)} display={String(n)} />
              ))}
            </div>
            <p style={{ margin: "1rem 0 0", fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
              {exercisesTried.length
                ? `${Math.round((firstTry / exercisesTried.length) * 100)}% of ${exercisesTried.length} exercises tried were answered without help. ${course.started} lesson${course.started === 1 ? "" : "s"} started, ${course.homeworkDone} homework task${course.homeworkDone === 1 ? "" : "s"} marked done.`
                : "No course exercises attempted yet."}
            </p>
          </SectionCard>
        </div>
      </section>

      <ExamSection title="English mock exam progress" summary={en} />
      <ExamSection title="Korean-answer exam progress" summary={ko} />

      <section className="admin-section">
        <h2>Practice by question type</h2>
        <p className="admin-sub">Each type&apos;s scores over time, oldest to newest.</p>
        <SectionCard padded={false}>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Question type</th>
                  <th className="num">Sets</th>
                  <th>Latest level</th>
                  <th className="num">Latest</th>
                  <th className="num">Best</th>
                  <th className="num">Change</th>
                  <th>Trend</th>
                  <th>Last practised</th>
                </tr>
              </thead>
              <tbody>
                {PRACTICE_TYPES.map((p) => {
                  const s = summarizeKind(attempts, "practice", p.slug);
                  const last = attempts.filter((a) => a.practiceType === p.slug).at(-1);
                  return (
                    <tr key={p.slug}>
                      <td>
                        <span style={{ fontWeight: 550 }}>{p.label}</span>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{p.labelKo}</div>
                      </td>
                      <td className="num mono">{s.count}</td>
                      <td><LevelChip level={s.latest?.estimatedLevel} /></td>
                      <td className="num mono">{s.latest?.overallScore?.toFixed(1) ?? "—"}</td>
                      <td className="num mono">
                        {s.graded.length ? Math.max(...s.graded.map((a) => a.overallScore as number)).toFixed(1) : "—"}
                      </td>
                      <td className="num"><Delta value={s.change} /></td>
                      <td><Sparkline values={s.graded.map((a) => a.overallScore as number)} /></td>
                      <td style={{ whiteSpace: "nowrap", fontSize: "0.8125rem" }}>
                        {last ? (
                          <Link href={`/results/${last.id}`} style={{ color: "var(--text-secondary)" }}>
                            <LocalTime iso={last.createdAt.toISOString()} options={{ dateStyle: "medium" }} />
                          </Link>
                        ) : (
                          <span className="admin-badge muted">never</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </section>

      <section className="admin-section">
        <h2>Performance by question type</h2>
        <p className="admin-sub">
          Every graded answer from exams and practice, grouped by the kind of question asked. Weakest first. “Recent” is the latest five answers of that type; “early” the first five.
        </p>
        {typeRows.length === 0 ? (
          <SectionCard><p style={{ margin: 0, color: "var(--text-secondary)" }}>No graded answers yet.</p></SectionCard>
        ) : (
          <SectionCard padded={false}>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Question type</th>
                    <th className="num">Answers</th>
                    <th style={{ minWidth: 160 }}>Average / 5</th>
                    <th className="num">Early → recent</th>
                    <th className="num">Avg words</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {typeRows.map((t) => (
                    <tr key={t.key}>
                      <td style={{ fontWeight: 550 }}>{t.label}</td>
                      <td className="num mono">{t.count}</td>
                      <td>
                        <BarRow label="" value={t.avg} max={5} display={t.avg.toFixed(1)} />
                      </td>
                      <td className="num mono">
                        {t.count > 5 ? (
                          <>
                            {t.early.toFixed(1)} → {t.recent.toFixed(1)} <Delta value={t.recent - t.early} />
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="num mono">{t.words}</td>
                      <td>
                        {t.practiceSlug && (
                          <Link href={`/practice/${t.practiceSlug}`} style={{ fontSize: "0.8125rem", color: "var(--seq-550)", whiteSpace: "nowrap" }}>
                            Practice →
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        )}
      </section>

      {enMetrics.length > 0 && (
        <section className="admin-section">
          <h2>Speaking habits over time · English exams</h2>
          <p className="admin-sub">Measured from the transcripts of each graded English exam, first to latest.</p>
          <SectionCard padded={false}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Measure</th>
                  <th className="num">First</th>
                  <th className="num">Latest</th>
                  <th className="num">Change</th>
                  <th>Trend</th>
                </tr>
              </thead>
              <tbody>
                {metricRows.map((m) => {
                  const vals = enMetrics.map(m.get);
                  const d = vals.length > 1 ? vals[vals.length - 1] - vals[0] : null;
                  const good = d === null ? null : m.better === "up" ? d > 0 : d < 0;
                  return (
                    <tr key={m.label}>
                      <td>{m.label}</td>
                      <td className="num mono">{m.fmt(vals[0])}</td>
                      <td className="num mono">{m.fmt(vals[vals.length - 1])}</td>
                      <td className="num mono" style={{ color: good === null || Math.abs(d!) < 0.05 ? "var(--text-muted)" : good ? "var(--success-text)" : "var(--serious)" }}>
                        {d === null ? "—" : `${d > 0 ? "+" : d < 0 ? "−" : "±"}${m.fmt(Math.abs(d))}`}
                      </td>
                      <td><Sparkline values={vals} max={m.max} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </SectionCard>
        </section>
      )}

      <section className="admin-section">
        <h2>Recent activity</h2>
        {activity.length === 0 ? (
          <SectionCard><p style={{ margin: 0, color: "var(--text-secondary)" }}>Nothing yet.</p></SectionCard>
        ) : (
          <SectionCard padded={false}>
            <table className="admin-table">
              <tbody>
                {activity.map((a, i) => (
                  <tr key={i}>
                    <td style={{ whiteSpace: "nowrap", color: "var(--text-secondary)", width: 1 }}>
                      <LocalTime iso={a.at.toISOString()} />
                    </td>
                    <td style={{ fontWeight: 550 }}>{a.href ? <Link href={a.href} style={{ color: "var(--text-primary)" }}>{a.what}</Link> : a.what}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{a.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        )}
      </section>
    </main>
  );
}

function ExamSection({ title, summary }: { title: string; summary: KindSummary }) {
  return (
    <section className="admin-section">
      <h2>{title}</h2>
      {summary.graded.length === 0 ? (
        <>
          <p className="admin-sub">{summary.count ? `${summary.count} attempt(s), none graded.` : "No attempts yet."}</p>
        </>
      ) : (
        <>
          <p className="admin-sub">
            {summary.graded.length} graded · rubric averages over all of them:{" "}
            {RUBRIC_KEYS.map(([k, label]) => {
              const vals = summary.graded.map((a) => a[k]).filter((v): v is number => typeof v === "number");
              return `${label} ${vals.length ? (vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(1) : "—"}`;
            }).join(" · ")}
          </p>
          <ProgressPanel attempts={toProgress(summary.graded)} title="Score over time" />
          <LevelTrend points={trend(summary.graded)} />
        </>
      )}
    </section>
  );
}
