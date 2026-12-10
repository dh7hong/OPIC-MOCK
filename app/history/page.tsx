import Link from "next/link";

import { prisma } from "@/lib/prisma";
import { LEVEL_NAMES, OPIC_LEVELS, bandVarForLevel, isOpicLevel } from "@/lib/opic";
import { LevelTrend } from "@/components/LevelTrend";
import { DeleteAttempt } from "@/components/DeleteAttempt";

export const dynamic = "force-dynamic";

export const metadata = { title: "Attempt history — OPIc Mock" };

export default async function HistoryPage() {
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

  const sessions = await prisma.examSession.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      createdAt: true,
      examinee: true,
      status: true,
      estimatedLevel: true,
      levelRank: true,
      overallScore: true,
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

  const trendPoints = [...graded]
    .reverse()
    .map((s) => ({
      rank: s.levelRank ?? 0,
      level: s.estimatedLevel as string,
      date: s.createdAt.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    }));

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
            Attempt history
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
            {sessions.length === 0
              ? "No attempts saved yet."
              : `${sessions.length} attempt${sessions.length === 1 ? "" : "s"} saved${
                  graded.length > 0 && best?.estimatedLevel
                    ? ` · best so far ${best.estimatedLevel} (${LEVEL_NAMES[best.estimatedLevel as keyof typeof LEVEL_NAMES]})`
                    : ""
                }`}
          </p>
        </div>
        <Link href="/exam" className="btn btn-primary">
          New attempt
        </Link>
      </div>

      <LevelTrend points={trendPoints} />

      {sessions.length === 0 ? (
        <div className="card" style={{ padding: "3rem 2rem", textAlign: "center" }}>
          <p style={{ margin: "0 0 1.25rem", color: "var(--text-secondary)" }}>
            Sit the exam once and your transcripts, scores, and level estimate will appear here.
          </p>
          <Link href="/exam" className="btn btn-primary">
            Start the exam
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680 }}>
              <thead>
                <tr>
                  {["Attempt", "Level", "Overall", "Answered", "Time", ""].map((h, i) => (
                    <th
                      key={h || i}
                      style={{
                        textAlign: i >= 2 && i <= 4 ? "right" : "left",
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
                  const label =
                    s.examinee ||
                    s.createdAt.toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    });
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
                          {label}
                        </Link>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          {s.examinee
                            ? s.createdAt.toLocaleString(undefined, {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })
                            : "Difficulty 6 of 6"}
                        </div>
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
                            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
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
                          className="btn btn-ghost"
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
