import Link from "next/link";

import { prisma } from "@/lib/prisma";
import { LEVEL_NAMES, OPIC_LEVELS, bandVarForLevel, isOpicLevel } from "@/lib/opic";
import { LevelTrend } from "@/components/LevelTrend";
import { LocalTime } from "@/components/LocalTime";
import { ProgressPanel, type ProgressAttempt } from "@/components/ProgressPanel";
import { DeleteAttempt } from "@/components/DeleteAttempt";
import { ExamineeFilter, type ExamineeOption } from "@/components/ExamineeFilter";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Attempt history — OPIc Mock" };

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ user?: string; mode?: string }>;
}) {
  if (!process.env.DATABASE_URL) {
    return (
      <Shell>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.75rem" }}>History</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          No database is configured. Set <code>DATABASE_URL</code> and run{" "}
          <code>npm run db:push</code> to start saving attempts.
        </p>
      </Shell>
    );
  }

  const viewer = await requireUser("/history");
  const isAdmin = viewer.role === "admin";
  const { user: userParam, mode: modeParam } = await searchParams;
  // English and Korean-answer results measure different things, so they are
  // shown on separate tabs and never mixed in one progress chart.
  const mode: "en" | "ko" = modeParam === "ko" ? "ko" : "en";

  // A client only ever sees their own attempts. The administrator sees one
  // examinee at a time, or every attempt listed side by side — never merged
  // into one person's statistics.
  let filter: string = "all";
  let where: { userId?: string | null } = { userId: viewer.id };
  let options: ExamineeOption[] = [];

  if (isAdmin) {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "asc" },
      select: { id: true, email: true, name: true, _count: { select: { examSessions: true } } },
    });
    const legacy = await prisma.examSession.count({ where: { userId: null } });

    options = [
      { value: "all", label: "All examinees" },
      ...users.map((u) => ({
        value: u.id,
        label: `${u.name ? `${u.name} — ` : ""}${u.email} (${u._count.examSessions})`,
      })),
      ...(legacy > 0 ? [{ value: "none", label: `No account — older attempts (${legacy})` }] : []),
    ];

    if (userParam === "none") {
      filter = "none";
      where = { userId: null };
    } else if (userParam && users.some((u) => u.id === userParam)) {
      filter = userParam;
      where = { userId: userParam };
    } else {
      filter = "all";
      where = {};
    }
  }

  const showOwner = isAdmin && filter === "all";

  const modeCounts = await prisma.examSession.groupBy({
    by: ["answerLanguage"],
    where,
    _count: { _all: true },
  });
  const countFor = (lang: string) =>
    modeCounts.find((c) => c.answerLanguage === lang)?._count._all ?? 0;
  const tabHref = (m: "en" | "ko") => {
    const q = new URLSearchParams();
    if (isAdmin && filter !== "all") q.set("user", filter);
    if (m === "ko") q.set("mode", "ko");
    const qs = q.toString();
    return qs ? `/history?${qs}` : "/history";
  };
  const examHref = mode === "ko" ? "/exam/korean" : "/exam";
  const selectedLabel = isAdmin ? options.find((o) => o.value === filter)?.label : null;

  const sessions = await prisma.examSession.findMany({
    where: { ...where, answerLanguage: mode },
    orderBy: { createdAt: "desc" },
    select: {
      user: { select: { email: true, name: true } },
      id: true,
      createdAt: true,
      examinee: true,
      status: true,
      estimatedLevel: true,
      levelRank: true,
      overallScore: true,
      fluencyScore: true,
      grammarScore: true,
      vocabularyScore: true,
      taskScore: true,
      coherenceScore: true,
      timeUsedSec: true,
      _count: { select: { answers: true } },
      answers: { where: { skipped: false }, select: { id: true } },
    },
  });

  const graded = sessions.filter((s) => isOpicLevel(s.estimatedLevel));
  const best = graded.reduce<(typeof graded)[number] | null>(
    (acc, s) => (acc === null || (s.levelRank ?? -1) > (acc.levelRank ?? -1) ? s : acc),
    null,
  );

  // Progress is one person's story; it is not drawn across all examinees.
  const showTrend = !showOwner;

  const trendPoints = [...graded]
    .reverse()
    .map((s) => ({
      rank: s.levelRank ?? 0,
      level: s.estimatedLevel as string,
      at: s.createdAt.toISOString(),
    }));

  // Scored attempts, oldest first, for the progress panel and the change column.
  const scored = sessions
    .filter((s) => s.overallScore !== null)
    .slice()
    .reverse();
  const progress: ProgressAttempt[] = scored.map((s) => ({
    id: s.id,
    at: s.createdAt.toISOString(),
    score: s.overallScore as number,
    level: s.estimatedLevel,
    rubric: {
      fluency: s.fluencyScore,
      grammar: s.grammarScore,
      vocabulary: s.vocabularyScore,
      task: s.taskScore,
      coherence: s.coherenceScore,
    },
  }));
  const changeById = new Map<string, number>();
  scored.forEach((s, i) => {
    if (i > 0) changeById.set(s.id, (s.overallScore as number) - (scored[i - 1].overallScore as number));
  });

  return (
    <Shell>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "1.75rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.3rem" }}>
            {isAdmin ? "All results" : "My results"}
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
            {sessions.length === 0
              ? isAdmin
                ? "No attempts match this filter."
                : "No attempts saved yet."
              : `${sessions.length} attempt${sessions.length === 1 ? "" : "s"} saved${
                  !showOwner && graded.length > 0 && best?.estimatedLevel
                    ? ` · best so far ${best.estimatedLevel} (${LEVEL_NAMES[best.estimatedLevel as keyof typeof LEVEL_NAMES]})`
                    : ""
                }`}
          </p>
        </div>
        <Link href={examHref} className="btn btn-primary">
          {mode === "ko" ? "New Korean-answer attempt" : "New attempt"}
        </Link>
      </div>

      <nav className="mode-tabs" aria-label="Which exam">
        {(["en", "ko"] as const).map((m) => (
          <Link
            key={m}
            href={tabHref(m)}
            className="mode-tab"
            aria-current={mode === m ? "page" : undefined}
          >
            {m === "en" ? "English exam" : "Korean-answer exam"}
            <span className="mono" style={{ color: "var(--text-muted)", fontWeight: 500 }}>
              {countFor(m)}
            </span>
          </Link>
        ))}
      </nav>

      {isAdmin && (
        <div style={{ marginBottom: "1.5rem" }}>
          <ExamineeFilter options={options} value={filter} mode={mode} />
          {showOwner ? (
            <p style={{ margin: "0.5rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
              Choose one examinee to see their progress chart. Each attempt opens its full report.
            </p>
          ) : (
            <p style={{ margin: "0.5rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
              Showing {selectedLabel}
            </p>
          )}
        </div>
      )}

      {showTrend && (
        <ProgressPanel
          attempts={progress}
          title={mode === "ko" ? "Your progress · Korean-answer exam" : "Your progress"}
        />
      )}
      {showTrend && <LevelTrend points={trendPoints} />}

      {sessions.length === 0 ? (
        <div className="card" style={{ padding: "3rem 2rem", textAlign: "center" }}>
          <p style={{ margin: "0 0 1.25rem", color: "var(--text-secondary)" }}>
            {mode === "ko"
              ? "Take the Korean-answer exam — English questions, answered in Korean — and your translated answers and scores will appear here."
              : "Sit the exam once and your transcripts, scores, and level estimate will appear here."}
          </p>
          <Link href={examHref} className="btn btn-primary">
            {mode === "ko" ? "Start the Korean-answer exam" : "Start the exam"}
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table className="attempts-table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Attempt", "Level", "Overall", "Change", "Answered", "Time", ""].map((h, i) => (
                    <th
                      key={h || i}
                      style={{
                        textAlign: i >= 2 && i <= 5 ? "right" : "left",
                        padding: "0.75rem 1rem",
                        fontSize: "0.6875rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "var(--text-muted)",
                        fontWeight: 650,
                        borderBottom: "1px solid var(--grid)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sessions.map((s) => {
                  const level = isOpicLevel(s.estimatedLevel) ? s.estimatedLevel : null;
                  const label = s.examinee || `attempt from ${s.createdAt.toISOString().slice(0, 10)}`;
                  const change = changeById.get(s.id);
                  return (
                    <tr key={s.id} style={{ borderBottom: "1px solid var(--grid)" }}>
                      <td style={{ padding: "0.75rem 1rem" }}>
                        <Link
                          href={`/results/${s.id}`}
                          style={{
                            color: "var(--text-primary)",
                            textDecoration: "none",
                            fontWeight: 550,
                            fontSize: "0.9375rem",
                          }}
                        >
                          {s.examinee || <LocalTime iso={s.createdAt.toISOString()} />}
                        </Link>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          {s.examinee ? (
                            <LocalTime iso={s.createdAt.toISOString()} />
                          ) : (
                            <span className="difficulty-note">Difficulty 6 of 6</span>
                          )}
                        </div>
                        {showOwner && (
                          <div
                            style={{
                              fontSize: "0.75rem",
                              color: "var(--seq-550)",
                              fontWeight: 550,
                              overflowWrap: "anywhere",
                            }}
                          >
                            {s.user ? s.user.name || s.user.email : "No account"}
                            {s.user?.name ? (
                              <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>
                                {" "}· {s.user.email}
                              </span>
                            ) : null}
                          </div>
                        )}
                      </td>

                      <td style={{ padding: "0.75rem 1rem" }}>
                        {level ? (
                          <span
                            style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}
                          >
                            <span
                              aria-hidden
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: 2,
                                background: bandVarForLevel(level),
                              }}
                            />
                            <span className="mono" style={{ fontWeight: 650 }}>
                              {level}
                            </span>
                            <span className="level-name" style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                              {LEVEL_NAMES[level]}
                            </span>
                          </span>
                        ) : (
                          <span style={{ fontSize: "0.8125rem", color: "var(--serious)" }}>
                            {s.status === "grading_failed" ? "Not graded" : "In progress"}
                          </span>
                        )}
                      </td>

                      <td
                        className="mono"
                        style={{ padding: "0.75rem 1rem", textAlign: "right", fontWeight: 600 }}
                      >
                        {s.overallScore !== null ? s.overallScore.toFixed(1) : "—"}
                      </td>

                      <td
                        className="mono"
                        style={{
                          padding: "0.75rem 1rem",
                          textAlign: "right",
                          color: "var(--text-secondary)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {change === undefined
                          ? "—"
                          : `${change > 0.05 ? "▲" : change < -0.05 ? "▼" : ""} ${
                              change > 0 ? "+" : change < 0 ? "−" : "±"
                            }${Math.abs(change).toFixed(1)}`}
                      </td>

                      <td
                        className="mono"
                        style={{
                          padding: "0.75rem 1rem",
                          textAlign: "right",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {s.answers.length}/{s._count.answers}
                      </td>

                      <td
                        className="mono"
                        style={{
                          padding: "0.75rem 1rem",
                          textAlign: "right",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {Math.round(s.timeUsedSec / 60)}m
                      </td>

                      <td
                        className="no-print"
                        style={{ padding: "0.75rem 1rem", textAlign: "right", whiteSpace: "nowrap" }}
                      >
                        <Link
                          href={`/results/${s.id}`}
                          className="btn btn-ghost open-link"
                          style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
                        >
                          Open
                        </Link>
                        <DeleteAttempt id={s.id} label={label} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {graded.length > 0 && (
        <p style={{ marginTop: "1.25rem", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          Levels run {OPIC_LEVELS[0]} through {OPIC_LEVELS[OPIC_LEVELS.length - 1]}. These are
          estimates from a mock exam, not official OPIc results.
        </p>
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main style={{ maxWidth: 940, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      {children}
    </main>
  );
}
