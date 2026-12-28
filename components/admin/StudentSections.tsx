import Link from "next/link";

import { prisma } from "@/lib/prisma";
import { TYPE_LABEL, type QuestionType } from "@/lib/questions";
import { PRACTICE_TYPES, getPracticeType, practiceSlugForQuestionType } from "@/lib/practice";
import { COURSES, courseOf, getLesson, lessonItems, lessonLabel } from "@/lib/learn/content";
import { LocalTime } from "@/components/LocalTime";
import { BarRow, Delta, LevelChip, SectionCard, Sparkline } from "@/components/admin/AdminBits";
import { ScoreChart, type ScorePoint } from "@/components/admin/ScoreChart";
import { INACTIVE_DAYS, RUBRIC_KEYS, summarizeKind, weakestCriterion, type AttemptRow, type CourseSummary, type KindSummary } from "@/lib/admin-stats";

/** The tabs of a student's page. Each is a server component given only that student's data. */

const LINK = { color: "var(--seq-550)", fontWeight: 600 } as const;
const MUTED = { color: "var(--text-muted)" } as const;
export const KIND_LABEL = { en: "English exam", ko: "Korean-answer exam", practice: "Practice" } as const;

const mean = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0);
const toPoints = (graded: AttemptRow[]): ScorePoint[] =>
  graded.map((a) => ({ id: a.id, at: a.createdAt.toISOString(), score: a.overallScore as number, level: a.estimatedLevel }));
const attemptName = (a: AttemptRow) => (a.practiceType ? `${getPracticeType(a.practiceType)?.label ?? a.practiceType} practice` : KIND_LABEL[a.kind]);

function Empty({ children }: { children: React.ReactNode }) {
  return <SectionCard><p style={{ margin: 0, color: "var(--text-secondary)" }}>{children}</p></SectionCard>;
}

/** Every attempt given, newest first, each opening its full result. */
export function AttemptsTable({ attempts, showType = false, limit }: { attempts: AttemptRow[]; showType?: boolean; limit?: number }) {
  // Change is against the previous graded attempt of the same kind and type.
  const change = new Map<string, number>();
  const prev = new Map<string, number>();
  for (const a of [...attempts].sort((x, y) => x.createdAt.getTime() - y.createdAt.getTime())) {
    if (a.overallScore === null) continue;
    const key = `${a.kind}:${a.practiceType}`;
    const p = prev.get(key);
    if (p !== undefined) change.set(a.id, a.overallScore - p);
    prev.set(key, a.overallScore);
  }
  const rows = [...attempts].sort((x, y) => y.createdAt.getTime() - x.createdAt.getTime()).slice(0, limit);
  return (
    <SectionCard padded={false}>
      <div style={{ overflowX: "auto" }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              {showType && <th>Type</th>}
              <th>Level</th>
              <th className="num">Score</th>
              <th className="num">Change</th>
              {RUBRIC_KEYS.map(([k, label]) => <th key={k} className="num">{label === "Task completion" ? "Task" : label}</th>)}
              <th className="num" title="Difficulty chosen, 1 to 6">Diff.</th>
              <th className="num">Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td style={{ whiteSpace: "nowrap" }}><Link href={`/results/${a.id}`} style={LINK}><LocalTime iso={a.createdAt.toISOString()} options={{ dateStyle: "medium" }} /></Link></td>
                {showType && <td>{attemptName(a)}</td>}
                <td>{a.status === "graded" ? <LevelChip level={a.estimatedLevel} /> : <span className="admin-badge warn">{a.status === "grading_failed" ? "not graded" : "in progress"}</span>}</td>
                <td className="num mono" style={{ fontWeight: 650 }}>{a.overallScore?.toFixed(1) ?? "—"}</td>
                <td className="num"><Delta value={change.get(a.id) ?? null} /></td>
                {RUBRIC_KEYS.map(([k]) => <td key={k} className="num mono">{a[k]?.toFixed(1) ?? "—"}</td>)}
                <td className="num mono">{a.difficulty}</td>
                <td className="num mono">{Math.round(a.timeUsedSec / 60)} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

function ChartCard({ title, summary, href, height }: { title: string; summary: KindSummary; href?: string; height?: number }) {
  return (
    <SectionCard>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "0.75rem", alignItems: "baseline", marginBottom: "0.5rem" }}>
        <h3 style={{ fontSize: "0.9375rem", fontWeight: 650, margin: 0 }}>
          {href ? <Link href={href} style={{ color: "var(--text-primary)" }}>{title}</Link> : title}
        </h3>
        <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
          {summary.latest && <><LevelChip level={summary.latest.estimatedLevel} /> <Delta value={summary.change} /></>}
        </span>
      </div>
      {summary.graded.length ? (
        <ScoreChart points={toPoints(summary.graded)} name={title} height={height} />
      ) : (
        <p style={{ margin: 0, fontSize: "0.875rem", ...MUTED }}>{summary.count ? `${summary.count} done, none graded.` : "Not attempted yet."}</p>
      )}
    </SectionCard>
  );
}

// ---------------------------------------------------------------------------

export function Overview({ base, attempts, course, intermediate, advanced, idle }: { base: string; attempts: AttemptRow[]; course: CourseSummary; intermediate: CourseSummary; advanced: CourseSummary; idle: number }) {
  const en = summarizeKind(attempts, "en");
  const ko = summarizeKind(attempts, "ko");
  const practice = summarizeKind(attempts, "practice");

  const recs: { text: string; href?: string; cta?: string }[] = [];
  const weak = weakestCriterion([...en.graded, ...practice.graded].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()));
  if (weak) recs.push({ text: `Lowest rubric criterion over recent attempts: ${weak.label} (${weak.mean.toFixed(1)} / 5).` });
  const untried = PRACTICE_TYPES.filter((p) => !attempts.some((a) => a.practiceType === p.slug));
  if (untried.length) recs.push({ text: `Question types never practiced: ${untried.map((p) => p.label).join(", ")}.`, href: `${base}?tab=practice`, cta: "Practice results" });
  const m = en.latest?.metrics;
  if (m && m.paragraphLengthRate < 0.5) recs.push({ text: `Only ${Math.round(m.paragraphLengthRate * 100)}% of answers on the latest English exam reached paragraph length (90+ words). Longer answers are needed for IM3 and above.`, href: `/results/${en.latest!.id}`, cta: "Open exam" });
  if (m && m.avgFillerRate > 0.08) recs.push({ text: `Fillers and hedges made up ${(m.avgFillerRate * 100).toFixed(1)}% of words on the latest English exam.`, href: `/results/${en.latest!.id}`, cta: "Open exam" });
  const next = course.perLesson.find((l) => l.percent < 100);
  if (next) recs.push({ text: `Course: ${course.overall}% complete. Next unfinished lesson: ${next.number}. ${next.title}.`, href: `${base}?tab=course&lesson=${next.number}`, cta: "Their answers" });
  // Only once they have begun them: the higher courses are not for everyone.
  for (const higher of [intermediate, advanced]) {
    const unfinished = higher.started > 0 ? higher.perLesson.find((l) => l.percent < 100) : undefined;
    if (unfinished) recs.push({ text: `${COURSE_LABEL[higher.id]}: ${higher.overall}% complete. Next unfinished lesson: ${lessonLabel(unfinished.number)}. ${unfinished.title}.`, href: `${base}?tab=${courseTab(higher.id)}&lesson=${unfinished.number}`, cta: "Their answers" });
  }
  if (idle >= INACTIVE_DAYS) recs.push({ text: `No activity for ${idle} days — worth a check-in.` });
  if (en.count === 0) recs.push({ text: "No English mock exam yet: a first full exam gives a starting level to measure progress against." });

  return (
    <>
      <section className="admin-section">
        <h2>Progress by test</h2>
        <p className="admin-sub">Overall score out of 5, oldest to newest. Select a point to open that attempt.</p>
        <div className="type-chart-grid">
          <ChartCard title="Mock Exam (ENG)" summary={en} href={`${base}?tab=eng`} />
          <ChartCard title="Mock Exam (KOR)" summary={ko} href={`${base}?tab=kor`} />
        </div>
      </section>
      {recs.length > 0 && (
        <section className="admin-section">
          <h2>Recommended focus</h2>
          <p className="admin-sub">Worked out from the student&apos;s scores, speech measurements and activity.</p>
          <SectionCard>
            <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "0.5rem", fontSize: "0.9rem" }}>
              {recs.map((r) => (
                <li key={r.text}>{r.text} {r.href && <Link href={r.href} style={{ ...LINK, whiteSpace: "nowrap" }}>{r.cta} →</Link>}</li>
              ))}
            </ul>
          </SectionCard>
        </section>
      )}
      <section className="admin-section">
        <h2>Latest attempts</h2>
        {attempts.length ? (
          <>
            <AttemptsTable attempts={attempts} limit={5} showType />
            <p style={{ margin: "0.75rem 0 0", fontSize: "0.875rem" }}><Link href={`${base}?tab=activity`} style={LINK}>Everything this student has done →</Link></p>
          </>
        ) : <Empty>No attempts yet.</Empty>}
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------

/** How the student speaks, first attempt against latest, from the transcripts. */
function SpeakingHabits({ graded, what }: { graded: AttemptRow[]; what: string }) {
  const measured = graded.filter((a) => a.metrics);
  const metricRows: { label: string; get: (a: AttemptRow) => number; fmt: (n: number) => string; max: number; better: "up" | "down" }[] = [
    { label: "Speaking rate (wpm)", get: (a) => a.metrics!.avgWpm, fmt: (n) => n.toFixed(0), max: 180, better: "up" },
    { label: "Average answer length (s)", get: (a) => a.metrics!.avgAnswerSec, fmt: (n) => n.toFixed(0), max: 150, better: "up" },
    { label: "Words per sentence", get: (a) => a.metrics!.avgWordsPerSentence, fmt: (n) => n.toFixed(1), max: 25, better: "up" },
    { label: "Paragraph-length answers", get: (a) => a.metrics!.paragraphLengthRate * 100, fmt: (n) => `${n.toFixed(0)}%`, max: 100, better: "up" },
    { label: "Distinct connectives", get: (a) => a.metrics!.distinctConnectives, fmt: (n) => n.toFixed(0), max: 30, better: "up" },
    { label: "Fillers + hedges", get: (a) => a.metrics!.avgFillerRate * 100, fmt: (n) => `${n.toFixed(1)}%`, max: 20, better: "down" },
  ];
  if (!measured.length) return null;

  return (
    <section className="admin-section">
      <h2>Speaking habits over time</h2>
      <p className="admin-sub">Measured from the transcripts of each graded {what}, first to latest.</p>
      <SectionCard padded={false}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead><tr><th>Measure</th><th className="num">First</th><th className="num">Latest</th><th className="num">Change</th><th>Trend</th></tr></thead>
            <tbody>
              {metricRows.map((m) => {
                const vals = measured.map(m.get);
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
        </div>
      </SectionCard>
    </section>
  );
}

export function ExamTab({ kind, attempts }: { kind: "en" | "ko"; attempts: AttemptRow[] }) {
  const s = summarizeKind(attempts, kind);
  const mine = attempts.filter((a) => a.kind === kind);
  const title = kind === "en" ? "Mock Exam (ENG)" : "Mock Exam (KOR)";
  if (!mine.length) return <Empty>No {title} attempts yet.</Empty>;

  return (
    <>
      <section className="admin-section">
        <h2>{title}: score over time</h2>
        <p className="admin-sub">Overall score out of 5. Select a point to open that exam.</p>
        <ChartCard title="Overall score" summary={s} height={270} />
      </section>
      <section className="admin-section">
        <h2>Results</h2>
        <p className="admin-sub">Every exam, newest first. Opening one shows each question, the answer given, its score and corrections.</p>
        <AttemptsTable attempts={mine} />
      </section>
      {kind === "en" && <SpeakingHabits graded={s.graded} what="exam" />}
    </>
  );
}

// ---------------------------------------------------------------------------

export function PracticeTab({ base, attempts, type }: { base: string; attempts: AttemptRow[]; type: string | undefined }) {
  const chosen = getPracticeType(type);
  const mine = attempts.filter((a) => a.kind === "practice" && (!chosen || a.practiceType === chosen.slug));
  return (
    <>
      <nav className="site-tabs-row site-tabs-sub" style={{ padding: 0, margin: "0 0 1.25rem", border: 0, maxWidth: "none" }} aria-label="Question type">
        <Link href={`${base}?tab=practice`} className="site-subtab" aria-current={chosen ? undefined : "page"}>All types</Link>
        {PRACTICE_TYPES.map((p) => (
          <Link key={p.slug} href={`${base}?tab=practice&type=${p.slug}`} className="site-subtab" aria-current={chosen?.slug === p.slug ? "page" : undefined}>{p.label}</Link>
        ))}
      </nav>
      <section className="admin-section">
        <h2>{chosen ? `${chosen.label}: score over time` : "Practice by Type: score over time"}</h2>
        <p className="admin-sub">Overall score out of 5 for each practice set. Select a point to open that set.</p>
        {chosen ? (
          <ChartCard title={chosen.label} summary={summarizeKind(attempts, "practice", chosen.slug)} height={270} />
        ) : (
          <div className="type-chart-grid">
            {PRACTICE_TYPES.map((p) => (
              <ChartCard key={p.slug} title={p.label} summary={summarizeKind(attempts, "practice", p.slug)} href={`${base}?tab=practice&type=${p.slug}`} height={180} />
            ))}
          </div>
        )}
      </section>
      <section className="admin-section">
        <h2>Results</h2>
        <p className="admin-sub">Every practice set, newest first. Opening one shows the same full report as an exam: summary, strengths, weaknesses, advice, and corrections for each answer.</p>
        {mine.length ? <AttemptsTable attempts={mine} showType={!chosen} /> : <Empty>No practice sets of this kind yet.</Empty>}
      </section>
      {chosen && <SpeakingHabits graded={summarizeKind(attempts, "practice", chosen.slug).graded} what="practice set" />}
    </>
  );
}

// ---------------------------------------------------------------------------

const typeKey = (t: string) => (t.startsWith("roleplay") ? "roleplay" : t);
const typeLabel = (key: string) => (key === "roleplay" ? "Role play (all parts)" : (TYPE_LABEL[key as QuestionType] ?? key));

/** Every answer the student has given, in exams and practice, by kind of question. */
export async function AnswersTab({ base, userId, type }: { base: string; userId: string; type: string | undefined }) {
  const answers = await prisma.answer.findMany({
    where: { session: { userId } },
    select: {
      id: true, index: true, questionType: true, questionText: true, transcript: true, skipped: true, score: true, wordCount: true, sessionId: true,
      session: { select: { createdAt: true, answerLanguage: true, practiceType: true } },
    },
    orderBy: [{ session: { createdAt: "asc" } }, { index: "asc" }],
  });
  if (!answers.length) return <Empty>No answers yet.</Empty>;

  const groups = new Map<string, typeof answers>();
  for (const a of answers) groups.set(typeKey(a.questionType), [...(groups.get(typeKey(a.questionType)) ?? []), a]);
  const rows = [...groups.entries()]
    .map(([key, list]) => {
      const scored = list.filter((a) => a.score !== null && !a.skipped);
      const scores = scored.map((a) => a.score as number);
      return { key, count: list.length, scores, avg: mean(scores), words: Math.round(mean(scored.map((a) => a.wordCount))) };
    })
    .sort((a, b) => (a.scores.length ? a.avg : 9) - (b.scores.length ? b.avg : 9));
  const chosen = type && groups.has(type) ? type : null;
  const shown = [...(chosen ? groups.get(chosen)! : answers)].reverse();

  return (
    <>
      <section className="admin-section">
        <h2>Performance by question type</h2>
        <p className="admin-sub">Graded answers from exams and practice, weakest first. Select a type to see only those answers.</p>
        <SectionCard padded={false}>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead><tr><th>Question type</th><th className="num">Answers</th><th style={{ minWidth: 200 }}>Average / 5</th><th className="num">Avg words</th><th>Trend</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.key} style={chosen === r.key ? { background: "var(--surface-2)" } : undefined}>
                    <td>
                      <Link href={`${base}?tab=answers&type=${r.key}`} style={LINK}>{typeLabel(r.key)}</Link>
                    </td>
                    <td className="num mono">{r.count}</td>
                    <td>{r.scores.length ? <BarRow label="" value={r.avg} max={5} display={r.avg.toFixed(1)} /> : "—"}</td>
                    <td className="num mono">{r.words || "—"}</td>
                    <td><Sparkline values={r.scores} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </section>
      <section className="admin-section">
        <h2>{chosen ? `${typeLabel(chosen)} answers` : "Every answer"} ({shown.length})</h2>
        <p className="admin-sub">
          Newest first. Select a question to open the graded answer. {chosen && <Link href={`${base}?tab=answers`} style={LINK}>Show every type</Link>}
        </p>
        <SectionCard padded={false}>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead><tr><th>Date</th><th>Question and answer</th><th className="num">Words</th><th className="num">Score</th></tr></thead>
              <tbody>
                {shown.map((a) => (
                  <tr key={a.id}>
                    <td style={{ whiteSpace: "nowrap", color: "var(--text-secondary)" }}>
                      <LocalTime iso={a.session.createdAt.toISOString()} options={{ dateStyle: "medium" }} />
                      <div style={{ fontSize: "0.75rem", ...MUTED }}>{a.session.practiceType ? "Practice" : a.session.answerLanguage === "ko" ? "KOR exam" : "ENG exam"} · Q{a.index + 1}</div>
                    </td>
                    <td style={{ minWidth: 280 }}>
                      <Link href={`/results/${a.sessionId}#q${a.index + 1}`} style={{ color: "var(--text-primary)", fontWeight: 550 }}>{a.questionText}</Link>
                      <div style={{ marginTop: 3, fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
                        {a.skipped || !a.transcript.trim() ? "No answer" : a.transcript.length > 180 ? `${a.transcript.slice(0, 180)}…` : a.transcript}
                      </div>
                    </td>
                    <td className="num mono">{a.wordCount}</td>
                    <td className="num mono" style={{ fontWeight: 650 }}>{a.score?.toFixed(1) ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------

const MARK: Record<string, { label: string; tone: string }> = {
  independent: { label: "correct on their own", tone: "ok" },
  hint: { label: "correct with a hint", tone: "ok" },
  retry: { label: "needs a retry", tone: "warn" },
  done: { label: "homework done", tone: "ok" },
};

/** A course's tab on the student page. */
const courseTab = (id: CourseSummary["id"]) => (id === "full" ? "course" : id);

const COURSE_LABEL: Record<CourseSummary["id"], string> = {
  full: "Course",
  intermediate: "Intermediate course",
  advanced: "Advanced course",
};

export async function CourseTab({ base, userId, course, lessonParam }: { base: string; userId: string; course: CourseSummary; lessonParam: string | undefined }) {
  const tab = courseTab(course.id);
  const lesson = getLesson(Number(lessonParam));
  if (lesson && courseOf(lesson.number).id === course.id) {
    const rows = await prisma.learnProgress.findMany({ where: { userId, lesson: lesson.number } });
    const items = lessonItems(lesson);
    const order = new Map(items.map((i, n) => [i.id, n]));
    const byId = new Map(items.map((i) => [i.id, i]));
    rows.sort((a, b) => (order.get(a.itemId) ?? 999) - (order.get(b.itemId) ?? 999) || a.itemId.localeCompare(b.itemId));
    return (
      <section className="admin-section">
        <p style={{ margin: "0 0 0.75rem", fontSize: "0.875rem" }}><Link href={`${base}?tab=${tab}`} style={LINK}>← All lessons</Link></p>
        <h2>Lesson {lessonLabel(lesson.number)}. {lesson.title}</h2>
        <p className="admin-sub">{rows.length} exercise{rows.length === 1 ? "" : "s"} tried. The answer shown is the most recent one.</p>
        {rows.length === 0 ? <Empty>Nothing tried in this lesson yet.</Empty> : (
          <SectionCard padded={false}>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead><tr><th>Exercise</th><th>Prompt</th><th>Student&apos;s answer</th><th>Expected</th><th>Best result</th><th className="num">Tries</th><th>Last tried</th></tr></thead>
                <tbody>
                  {rows.map((r) => {
                    const item = byId.get(r.itemId);
                    const hw = /^HW(\d+)$/.exec(r.itemId);
                    const mark = MARK[r.bestMark];
                    return (
                      <tr key={r.id}>
                        <td className="mono">{r.itemId}</td>
                        <td style={{ minWidth: 160 }}>{hw ? lesson.homework[Number(hw[1]) - 1] : item?.prompt || item?.audio || item?.reveal.answer || "—"}</td>
                        <td style={{ minWidth: 180 }}>
                          {r.lastAnswer || <span style={MUTED}>{r.lastVerdict === "revealed" ? "asked to see the answer" : "—"}</span>}
                          {r.lastFeedback && <div style={{ fontSize: "0.75rem", ...MUTED }}>{r.lastFeedback}</div>}
                        </td>
                        <td style={{ minWidth: 160, color: "var(--text-secondary)" }}>{item?.reveal.answer ?? "—"}</td>
                        <td><span className={`admin-badge ${mark?.tone ?? "muted"}`}>{mark?.label ?? r.bestMark}</span></td>
                        <td className="num mono">{r.attempts}</td>
                        <td style={{ whiteSpace: "nowrap" }}><LocalTime iso={r.updatedAt.toISOString()} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionCard>
        )}
      </section>
    );
  }

  const tried = course.marks.independent + course.marks.hint + course.marks.retry;
  return (
    <section className="admin-section">
      <h2>{COURSES[course.id].name} progress</h2>
      <p className="admin-sub">A lesson counts as done when every core exercise has been answered correctly. Select a lesson to see the student&apos;s answers.</p>
      <div className="admin-two-col">
        <SectionCard>
          <div style={{ display: "grid", gap: "0.35rem" }}>
            {course.perLesson.map((l) => (
              <BarRow
                key={l.number}
                label={<Link href={`${base}?tab=${tab}&lesson=${l.number}`} title={l.title} style={{ color: "var(--text-primary)" }}>{lessonLabel(l.number)}. {l.title}</Link>}
                value={l.percent}
                max={100}
                display={`${l.percent}%`}
              />
            ))}
          </div>
        </SectionCard>
        <SectionCard>
          <h3 style={{ fontSize: "0.875rem", fontWeight: 650, margin: "0 0 0.75rem" }}>How exercises were answered</h3>
          <div style={{ display: "grid", gap: "0.45rem" }}>
            <BarRow label="Correct on their own" value={course.marks.independent} max={Math.max(1, tried)} display={String(course.marks.independent)} />
            <BarRow label="Correct with a hint" value={course.marks.hint} max={Math.max(1, tried)} display={String(course.marks.hint)} />
            <BarRow label="Needs a retry" value={course.marks.retry} max={Math.max(1, tried)} display={String(course.marks.retry)} />
          </div>
          <p style={{ margin: "1rem 0 0", fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
            {tried ? `${course.started} lesson${course.started === 1 ? "" : "s"} started, ${course.completed} completed, ${course.homeworkDone} homework task${course.homeworkDone === 1 ? "" : "s"} marked done.` : "No course exercises attempted yet."}
          </p>
        </SectionCard>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------

/** Everything on record, newest first: attempts, course work, and question sets handed out. */
export async function ActivityTab({ base, userId, attempts }: { base: string; userId: string; attempts: AttemptRow[] }) {
  const [progress, issued, answered] = await Promise.all([
    prisma.learnProgress.findMany({ where: { userId }, select: { lesson: true, updatedAt: true } }),
    prisma.issuedQuestion.findMany({ where: { userId }, orderBy: { createdAt: "asc" }, select: { id: true, createdAt: true, text: true } }),
    prisma.answer.findMany({ where: { session: { userId } }, select: { questionText: true } }),
  ]);

  // Course work, one line per lesson per day.
  const lessons = new Map<string, { at: Date; lesson: number; items: number }>();
  for (const r of progress) {
    const key = `${r.updatedAt.toISOString().slice(0, 10)}:${r.lesson}`;
    const e = lessons.get(key) ?? { at: r.updatedAt, lesson: r.lesson, items: 0 };
    e.items += 1;
    if (r.updatedAt > e.at) e.at = r.updatedAt;
    lessons.set(key, e);
  }

  // Question sets are saved in one go, so questions seconds apart are one set.
  const done = new Set(answered.map((a) => a.questionText));
  const sets: { at: Date; texts: { id: string; text: string }[] }[] = [];
  for (const q of issued) {
    const cur = sets[sets.length - 1];
    if (cur && q.createdAt.getTime() - cur.at.getTime() < 5000) cur.texts.push(q);
    else sets.push({ at: q.createdAt, texts: [q] });
  }

  const rows: { key: string; at: Date; what: React.ReactNode; detail: React.ReactNode }[] = [
    ...attempts.map((a) => ({
      key: a.id,
      at: a.createdAt,
      what: <Link href={`/results/${a.id}`} style={LINK}>{attemptName(a)}</Link>,
      detail: a.status === "graded" ? `${a.estimatedLevel ?? "—"} · ${a.overallScore?.toFixed(1) ?? "—"} / 5 · difficulty ${a.difficulty}` : a.status === "grading_failed" ? "Not graded" : "In progress",
    })),
    ...[...lessons.values()].map((l) => ({
      key: `lesson-${l.at.toISOString()}-${l.lesson}`,
      at: l.at,
      what: <Link href={`${base}?tab=${courseTab(courseOf(l.lesson).id)}&lesson=${l.lesson}`} style={LINK}>{COURSE_LABEL[courseOf(l.lesson).id]} · Lesson {lessonLabel(l.lesson)}</Link>,
      detail: `${l.items} exercise${l.items > 1 ? "s" : ""}`,
    })),
    ...sets.map((s) => {
      const n = s.texts.filter((q) => done.has(q.text)).length;
      return {
        key: s.texts[0].id,
        at: s.at,
        what: "Question set given",
        detail: (
          <details>
            <summary style={{ cursor: "pointer", color: "var(--seq-550)", fontWeight: 600 }}>{s.texts.length} question{s.texts.length > 1 ? "s" : ""}, {n === 0 ? "none submitted (left before finishing)" : `${n} submitted`}</summary>
            <ol style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", display: "grid", gap: "0.35rem" }}>
              {s.texts.map((q) => <li key={q.id}>{q.text}</li>)}
            </ol>
          </details>
        ),
      };
    }),
  ].sort((a, b) => b.at.getTime() - a.at.getTime());

  if (!rows.length) return <Empty>Nothing yet.</Empty>;
  return (
    <section className="admin-section">
      <h2>All activity ({rows.length})</h2>
      <p className="admin-sub">Every exam, practice set, course lesson and question set on record, newest first.</p>
      <SectionCard padded={false}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead><tr><th>When</th><th>What</th><th>Details</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key}>
                  <td style={{ whiteSpace: "nowrap", color: "var(--text-secondary)" }}><LocalTime iso={r.at.toISOString()} /></td>
                  <td style={{ whiteSpace: "nowrap" }}>{r.what}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </section>
  );
}
