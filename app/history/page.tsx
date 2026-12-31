import Link from "next/link";

import { prisma } from "@/lib/prisma";
import { LEVEL_NAMES, OPIC_LEVELS, bandVarForLevel, isOpicLevel } from "@/lib/opic";
import { LevelTrend } from "@/components/LevelTrend";
import { LocalTime } from "@/components/LocalTime";
import { ProgressPanel, type ProgressAttempt } from "@/components/ProgressPanel";
import { DeleteAttempt } from "@/components/DeleteAttempt";
import { ReviewReminder } from "@/components/reviews/ReviewReminder";
import { ExamineeFilter, type ExamineeOption } from "@/components/ExamineeFilter";
import { canDelete, isStaff, requireUser } from "@/lib/auth";
import { PRACTICE_TYPES, getPracticeType } from "@/lib/practice";

export const dynamic = "force-dynamic";

export const metadata = { title: "응시 기록 — OPIc Mock" };

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ user?: string; mode?: string }>;
}) {
  if (!process.env.DATABASE_URL) {
    return (
      <Shell>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.75rem" }}>응시 기록</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          데이터베이스가 설정되지 않았어요. <code>DATABASE_URL</code>을 설정하고{" "}
          <code>npm run db:push</code>를 실행하면 응시 기록이 저장돼요.
        </p>
      </Shell>
    );
  }

  const viewer = await requireUser("/history");
  // Instructors get the same picker as the administrator, limited to themselves
  // and their own students.
  const isAdmin = isStaff(viewer);
  const seesAll = viewer.role === "admin";
  const scope = seesAll ? {} : { OR: [{ id: viewer.id }, { instructorId: viewer.id }] };
  const { user: userParam, mode: modeParam } = await searchParams;
  // English and Korean-answer results measure different things, so they are
  // shown on separate tabs and never mixed in one progress chart.
  // Practice-by-type drills are a third tab, never mixed into exam progress.
  const mode: Mode = modeParam === "ko" ? "ko" : modeParam === "practice" ? "practice" : "en";

  // A client only ever sees their own attempts. The administrator sees one
  // examinee at a time, or every attempt listed side by side — never merged
  // into one person's statistics.
  let filter: string = "all";
  let where: { userId?: string | null; user?: typeof scope } = { userId: viewer.id };
  let options: ExamineeOption[] = [];

  if (isAdmin) {
    const users = await prisma.user.findMany({
      where: scope,
      orderBy: { createdAt: "asc" },
      select: { id: true, email: true, name: true, _count: { select: { examSessions: true } } },
    });
    const legacy = seesAll ? await prisma.examSession.count({ where: { userId: null } }) : 0;

    options = [
      { value: "all", label: "전체 응시자" },
      ...users.map((u) => ({
        value: u.id,
        label: `${u.name ? `${u.name} — ` : ""}${u.email} (${u._count.examSessions})`,
      })),
      ...(legacy > 0 ? [{ value: "none", label: `계정 없음 — 이전 응시 (${legacy})` }] : []),
    ];

    if (userParam === "none" && seesAll) {
      filter = "none";
      where = { userId: null };
    } else if (userParam && users.some((u) => u.id === userParam)) {
      filter = userParam;
      where = { userId: userParam };
    } else {
      filter = "all";
      where = seesAll ? {} : { user: scope };
    }
  }

  const showOwner = isAdmin && filter === "all";

  const modeWhere = (m: Mode) =>
    m === "practice"
      ? { practiceType: { not: null } }
      : { answerLanguage: m, practiceType: null };
  const [enCount, koCount, practiceCount] = await Promise.all(
    (["en", "ko", "practice"] as const).map((m) =>
      prisma.examSession.count({ where: { ...where, ...modeWhere(m) } }),
    ),
  );
  const countFor = (m: Mode) => (m === "en" ? enCount : m === "ko" ? koCount : practiceCount);
  const tabHref = (m: Mode) => {
    const q = new URLSearchParams();
    if (isAdmin && filter !== "all") q.set("user", filter);
    if (m !== "en") q.set("mode", m);
    const qs = q.toString();
    return qs ? `/history?${qs}` : "/history";
  };
  const examHref = mode === "ko" ? "/exam/korean" : mode === "practice" ? "/practice" : "/exam";
  const selectedLabel = isAdmin ? options.find((o) => o.value === filter)?.label : null;

  const sessions = await prisma.examSession.findMany({
    where: { ...where, ...modeWhere(mode) },
    orderBy: { createdAt: "desc" },
    select: {
      practiceType: true,
      userId: true,
      user: { select: { email: true, name: true } },
      id: true,
      createdAt: true,
      examinee: true,
      difficulty: true,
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
  // Practice mixes question types, so it gets a per-type summary instead.
  const showTrend = !showOwner && mode !== "practice";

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
  const toProgress = (s: (typeof scored)[number]): ProgressAttempt => ({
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
  });
  const progress = scored.map(toProgress);
  // Change against the previous scored attempt — of the same type, for practice.
  const changeById = new Map<string, number>();
  const lastByKind = new Map<string, number>();
  for (const s of scored) {
    const kind = s.practiceType ?? "exam";
    const prev = lastByKind.get(kind);
    if (prev !== undefined) changeById.set(s.id, (s.overallScore as number) - prev);
    lastByKind.set(kind, s.overallScore as number);
  }

  // Practice tab: one row per question type for the selected person.
  const practiceSummary =
    mode === "practice" && !showOwner
      ? PRACTICE_TYPES.map((p) => {
          const mine = scored.filter((s) => s.practiceType === p.slug);
          const latest = mine[mine.length - 1] ?? null;
          return {
            practice: p,
            count: sessions.filter((s) => s.practiceType === p.slug).length,
            latest,
            first: mine[0] ?? null,
            best: mine.reduce<number | null>((b, s) => Math.max(b ?? 0, s.overallScore as number), null),
          };
        })
      : [];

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
            {isAdmin ? "전체 결과" : "나의 결과"}
          </h1>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
            {sessions.length === 0
              ? isAdmin
                ? "이 조건에 맞는 응시가 없어요."
                : "아직 저장된 응시가 없어요."
              : `저장된 ${mode === "practice" ? "연습" : "응시"} ${sessions.length}회${
                  !showOwner && graded.length > 0 && best?.estimatedLevel
                    ? ` · 지금까지 최고 등급 ${best.estimatedLevel} (${LEVEL_NAMES[best.estimatedLevel as keyof typeof LEVEL_NAMES]})`
                    : ""
                }`}
          </p>
        </div>
        <Link href={examHref} className="btn btn-primary">
          {mode === "ko" ? "한국어 답변 시험 새로 보기" : mode === "practice" ? "유형별 연습하기" : "새로 응시하기"}
        </Link>
      </div>

      <nav className="mode-tabs" aria-label="Which exam">
        {(["en", "ko", "practice"] as const).map((m) => (
          <Link
            key={m}
            href={tabHref(m)}
            className="mode-tab"
            aria-current={mode === m ? "page" : undefined}
          >
            {m === "en" ? "영어 시험" : m === "ko" ? "한국어 답변 시험" : "유형별 연습"}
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
              응시자 한 명을 선택하면 성장 그래프를 볼 수 있어요. 각 응시를 누르면 전체 성적표가 열려요.
            </p>
          ) : (
            <p style={{ margin: "0.5rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
              {selectedLabel} 표시 중
            </p>
          )}
        </div>
      )}

      {showTrend && (
        <ProgressPanel
          attempts={progress}
          title={mode === "ko" ? "나의 성장 기록 · 한국어 답변 시험" : "나의 성장 기록"}
        />
      )}
      {showTrend && <LevelTrend points={trendPoints} />}

      {practiceSummary.some((r) => r.count > 0) && (
        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.875rem" }}>유형별 성적</h2>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>유형</th>
                    <th className="num">연습</th>
                    <th>최근 등급</th>
                    <th className="num">최근</th>
                    <th className="num">최고</th>
                    <th className="num">첫 연습 대비</th>
                  </tr>
                </thead>
                <tbody>
                  {practiceSummary.map((r) => (
                    <tr key={r.practice.slug}>
                      <td>
                        <Link href={`/practice/${r.practice.slug}`} style={{ color: "var(--text-primary)", fontWeight: 550, textDecoration: "none" }}>
                          {r.practice.labelKo}
                        </Link>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{r.practice.label}</div>
                      </td>
                      <td className="num mono">{r.count}</td>
                      <td className="mono">{r.latest?.estimatedLevel ?? "—"}</td>
                      <td className="num mono">{r.latest ? (r.latest.overallScore as number).toFixed(1) : "—"}</td>
                      <td className="num mono">{r.best !== null ? r.best.toFixed(1) : "—"}</td>
                      <td className="num mono">
                        {r.latest && r.first && r.latest !== r.first
                          ? signed((r.latest.overallScore as number) - (r.first.overallScore as number))
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {practiceSummary
        .filter((r) => r.latest)
        .map((r) => (
          <ProgressPanel
            key={r.practice.slug}
            attempts={scored.filter((s) => s.practiceType === r.practice.slug).map(toProgress)}
            title={`나의 성장 기록 · ${r.practice.labelKo}`}
          />
        ))}

      {sessions.length === 0 ? (
        <div className="card" style={{ padding: "3rem 2rem", textAlign: "center" }}>
          <p style={{ margin: "0 0 1.25rem", color: "var(--text-secondary)" }}>
            {mode === "ko"
              ? "한국어 답변 시험(영어 질문에 한국어로 답하기)을 보면 번역된 답변과 점수가 여기에 나타나요."
              : mode === "practice"
                ? "롤플레이, 묘사 같은 유형을 골라 다섯 문제를 연습하면 유형별 점수와 등급이 여기에 나타나요."
                : "시험을 한 번 보면 답변 기록, 점수, 예상 등급이 여기에 나타나요."}
          </p>
          <Link href={examHref} className="btn btn-primary">
            {mode === "ko" ? "한국어 답변 시험 시작하기" : mode === "practice" ? "유형별 연습 시작하기" : "시험 시작하기"}
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table className="attempts-table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["응시", "등급", "종합", "변화", "답변", "시간", ""].map((h, i) => (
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
                  const label = s.examinee || `${s.createdAt.toISOString().slice(0, 10)} 응시`;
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
                        {s.practiceType && (
                          <div style={{ fontSize: "0.75rem", color: "var(--seq-550)", fontWeight: 600 }}>
                            {getPracticeType(s.practiceType)?.labelKo ?? s.practiceType} 연습
                          </div>
                        )}
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                          {s.examinee ? (
                            <LocalTime iso={s.createdAt.toISOString()} />
                          ) : (
                            <span className="difficulty-note">난이도 {s.difficulty} / 6</span>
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
                            {s.user ? s.user.name || s.user.email : "계정 없음"}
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
                            {s.status === "grading_failed" ? "채점 안 됨" : "진행 중"}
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
                        {Math.round(s.timeUsedSec / 60)}분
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
                          열기
                        </Link>
                        {canDelete(viewer, s.userId) && <DeleteAttempt id={s.id} label={label} />}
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
          등급은 {OPIC_LEVELS[0]}부터 {OPIC_LEVELS[OPIC_LEVELS.length - 1]}까지예요. 모의고사로 추정한
          등급이며, 공식 OPIc 결과가 아니에요.
        </p>
      )}
    </Shell>
  );
}

type Mode = "en" | "ko" | "practice";

function signed(n: number): string {
  const r = Math.round(n * 10) / 10;
  if (r === 0) return "±0.0";
  return `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(1)}`;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main style={{ maxWidth: 940, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <ReviewReminder />
      {children}
    </main>
  );
}
