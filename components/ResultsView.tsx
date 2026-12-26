import { Suspense } from "react";
import Link from "next/link";

import { LocalTime } from "@/components/LocalTime";
import { OpenLinkedAnswer } from "@/components/OpenLinkedAnswer";

import {
  BAND_LABEL,
  BAND_OF,
  CONFIDENCE_LABEL,
  LEVEL_DESCRIPTIONS,
  LEVEL_NAMES,
  OPIC_LEVELS,
  RUBRIC,
  bandVarForLevel,
  isOpicLevel,
  scoreStatus,
} from "@/lib/opic";
import { METRIC_TARGETS, inBand, type SessionMetrics } from "@/lib/metrics";
import { TYPE_LABEL_KO, type QuestionType } from "@/lib/questions";
import type { Correction } from "@/lib/types";

export interface ResultsAnswer {
  index: number;
  questionType: string;
  questionText: string;
  /** Korean translation of the question, when available. */
  questionTextKo?: string | null;
  topic: string | null;
  transcript: string;
  /** Korean-answer sittings: what was said, before translation. */
  originalTranscript?: string | null;
  transcriptSource: string;
  playCount: number;
  durationSec: number;
  skipped: boolean;
  wordCount: number;
  wpm: number;
  fillerRate: number;
  ttr: number;
  score: number | null;
  levelEstimate: string | null;
  feedback: string | null;
  corrections: Correction[];
}

export interface ResultsSession {
  id: string;
  createdAt: string;
  completedAt: string | null;
  examinee: string | null;
  /** "ko" for the Korean-answer exam. */
  answerLanguage?: string;
  /** Korean name of the question type, for a practice-by-type drill. */
  practiceLabel?: string | null;
  /** Set only when an instructor or the administrator is viewing someone else's attempt. */
  ownerId?: string | null;
  owner?: string | null;
  difficulty: number;
  status: string;
  timeUsedSec: number;
  timeLimitSec: number;
  estimatedLevel: string | null;
  confidence: string | null;
  overallScore: number | null;
  rubric: { fluency: number | null; grammar: number | null; vocabulary: number | null; task: number | null; coherence: number | null };
  summary: string | null;
  strengths: string[];
  weaknesses: string[];
  nextLevelAdvice: string[];
  graderModel: string | null;
  graderError: string | null;
  metrics: SessionMetrics | null;
  answers: ResultsAnswer[];
}

const SCORE_WORD: Record<ReturnType<typeof scoreStatus>, string> = {
  good: "우수",
  warning: "보통",
  serious: "향상 필요",
  critical: "부족",
};

const STATUS_VAR: Record<ReturnType<typeof scoreStatus>, string> = {
  good: "var(--good)",
  warning: "var(--warning)",
  serious: "var(--serious)",
  critical: "var(--critical)",
};

/** Korean questions still being translated, by answer index. */
type PendingKo = Promise<Map<number, string>> | undefined;

export function ResultsView({ session, pendingKo }: { session: ResultsSession; pendingKo?: PendingKo }) {
  const level = session.estimatedLevel;
  const graded = session.status === "graded" && isOpicLevel(level);
  const m = session.metrics;

  return (
    <main style={{ maxWidth: 940, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      {session.ownerId && (
        <p className="no-print" style={{ margin: "0 0 0.75rem", fontSize: "0.875rem" }}>
          <Link href={`/admin/students/${session.ownerId}`} style={{ color: "var(--seq-550)" }}>← Back to student</Link>
        </p>
      )}
      <Header session={session} />

      {session.answerLanguage === "ko" && <KoreanNotice />}

      {session.graderError && <GraderNotice message={session.graderError} />}

      {graded && <LevelHero session={session} level={level} />}

      {graded && session.summary && (
        <section className="card" style={{ padding: "1.5rem", marginTop: "1rem" }}>
          <SectionLabel>채점자 총평</SectionLabel>
          <p style={{ margin: 0, fontSize: "1rem", lineHeight: 1.7 }}>{session.summary}</p>
        </section>
      )}

      {graded && <RubricPanel session={session} />}

      {m && <MetricsPanel metrics={m} translated={session.answerLanguage === "ko"} />}

      {graded && (session.strengths.length > 0 || session.weaknesses.length > 0) && (
        <section
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            marginTop: "1rem",
          }}
        >
          <ListCard title="잘한 점" items={session.strengths} accent="var(--good)" />
          <ListCard title="점수를 낮춘 점" items={session.weaknesses} accent="var(--serious)" />
        </section>
      )}

      {graded && session.nextLevelAdvice.length > 0 && (
        <AdviceCard items={session.nextLevelAdvice} level={level} />
      )}

      <AnswerBreakdown answers={session.answers} pendingKo={pendingKo} />
      <OpenLinkedAnswer />

      <footer
        className="no-print"
        style={{
          marginTop: "2.5rem",
          display: "flex",
          gap: "0.75rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <Link href="/exam" className="btn btn-primary">
          다시 응시하기
        </Link>
        <Link href="/history" className="btn btn-secondary">
          전체 결과 보기
        </Link>
        {session.graderModel && (
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: "auto" }}>
            채점 모델: {session.graderModel}
          </span>
        )}
      </footer>
    </main>
  );
}

// ---------------------------------------------------------------------------

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: "0.6875rem",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        color: "var(--text-muted)",
        margin: "0 0 0.875rem",
        fontWeight: 650,
      }}
    >
      {children}
    </h2>
  );
}

function Header({ session }: { session: ResultsSession }) {
  const used = Math.round(session.timeUsedSec / 60);
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <div
        style={{
          fontSize: "0.6875rem",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "var(--text-muted)",
          fontWeight: 650,
        }}
      >
        {session.practiceLabel ? `유형별 연습 · ${session.practiceLabel} · ` : "성적표 · "}난이도 {session.difficulty} / 6
        {session.answerLanguage === "ko" ? " · 한국어 답변" : ""}
      </div>
      <h1
        style={{
          fontSize: "1.625rem",
          fontWeight: 650,
          letterSpacing: "-0.015em",
          margin: "0.25rem 0 0.4rem",
        }}
      >
        {session.examinee || "OPIc 모의고사"}
      </h1>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        <LocalTime iso={session.createdAt} options={{ dateStyle: "long", timeStyle: "short" }} /> ·{" "}
        {session.answers.length}문항 중 {session.answers.filter((a) => !a.skipped).length}문항 답변 ·{" "}
        {Math.round(session.timeLimitSec / 60)}분 중 {used}분 사용
      </p>
      {session.owner !== undefined && (
        <p style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
          응시자 계정: {session.owner ?? "없음 (계정 기능 이전에 저장된 응시)"}
        </p>
      )}
    </div>
  );
}

function GraderNotice({ message }: { message: string }) {
  return (
    <div
      className="card"
      style={{
        padding: "1.125rem 1.25rem",
        borderColor: "var(--warning)",
        marginBottom: "1rem",
      }}
    >
      <p style={{ margin: "0 0 0.4rem", fontWeight: 650, fontSize: "0.9375rem" }}>
        ⚠ 채점이 진행되지 않았어요
      </p>
      <p style={{ margin: "0 0 0.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        {message}
      </p>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        답변 기록과 아래의 측정 지표는 모두 저장되어 있어요.
      </p>
    </div>
  );
}

/** The one hero figure on this view. */
function LevelHero({ session, level }: { session: ResultsSession; level: string }) {
  const rank = OPIC_LEVELS.indexOf(level as (typeof OPIC_LEVELS)[number]);
  const band = BAND_OF[level as keyof typeof BAND_OF];

  return (
    <section className="card" style={{ padding: "1.75rem 1.5rem" }}>
      <div
        style={{
          display: "flex",
          gap: "2rem",
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        <div style={{ minWidth: 180 }}>
          <SectionLabel>예상 등급</SectionLabel>
          <div
            style={{
              fontSize: "4rem",
              lineHeight: 1,
              fontWeight: 650,
              letterSpacing: "-0.03em",
            }}
          >
            {level}
          </div>
          <div style={{ fontSize: "1rem", fontWeight: 600, marginTop: "0.35rem" }}>
            {LEVEL_NAMES[level as keyof typeof LEVEL_NAMES]}
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              marginTop: "0.6rem",
              fontSize: "0.8125rem",
              color: "var(--text-secondary)",
            }}
          >
            <span
              aria-hidden
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: bandVarForLevel(level),
              }}
            />
            {BAND_LABEL[band]} 구간
          </div>
        </div>

        <div style={{ flex: 1, minWidth: "min(260px, 100%)" }}>
          <p style={{ margin: "0 0 1.25rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
            {LEVEL_DESCRIPTIONS[level as keyof typeof LEVEL_DESCRIPTIONS]}
          </p>

          <LevelScale rank={rank} />

          <dl
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
              margin: "1.5rem 0 0",
            }}
          >
            <div>
              <dt
                style={{
                  fontSize: "0.6875rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--text-muted)",
                }}
              >
                종합 점수
              </dt>
              <dd style={{ margin: "0.15rem 0 0", fontSize: "1.375rem", fontWeight: 600 }}>
                {session.overallScore?.toFixed(1) ?? "—"}
                <span style={{ fontSize: "0.875rem", color: "var(--text-muted)", fontWeight: 400 }}>
                  {" "}
                  / 5
                </span>
              </dd>
            </div>
            <div>
              <dt
                style={{
                  fontSize: "0.6875rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--text-muted)",
                }}
              >
                판정 신뢰도
              </dt>
              <dd style={{ margin: "0.15rem 0 0", fontSize: "0.9375rem", lineHeight: 1.45 }}>
                {session.confidence
                  ? (CONFIDENCE_LABEL[session.confidence] ?? session.confidence)
                  : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Ordinal scale strip. Steps come from the ordinal-safe end of the blue ramp. */
function LevelScale({ rank }: { rank: number }) {
  return (
    <div>
      <div style={{ display: "flex", gap: 2 }} role="img" aria-label={`9단계 중 ${OPIC_LEVELS[rank]} 등급`}>
        {OPIC_LEVELS.map((lv, i) => {
          const isCurrent = i === rank;
          const reached = i <= rank;
          return (
            <div key={lv} style={{ flex: 1, textAlign: "center" }}>
              <div
                style={{
                  height: isCurrent ? 14 : 8,
                  borderRadius: 3,
                  background: reached ? bandVarForLevel(lv) : "var(--grid)",
                  marginBottom: 5,
                  transition: "height 120ms ease",
                }}
              />
              <span
                className="mono"
                style={{
                  fontSize: "0.625rem",
                  color: isCurrent ? "var(--text-primary)" : "var(--text-muted)",
                  fontWeight: isCurrent ? 700 : 400,
                }}
              >
                {lv}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RubricPanel({ session }: { session: ResultsSession }) {
  const values: Record<string, number | null> = {
    fluency: session.rubric.fluency,
    grammar: session.rubric.grammar,
    vocabulary: session.rubric.vocabulary,
    task: session.rubric.task,
    coherence: session.rubric.coherence,
  };

  return (
    <section className="card" style={{ padding: "1.5rem", marginTop: "1rem" }}>
      <SectionLabel>평가 항목 · 0–5점</SectionLabel>
      <div style={{ display: "grid", gap: "1.125rem" }}>
        {RUBRIC.map((c) => (
          <Meter key={c.key} label={c.label} blurb={c.blurb} value={values[c.key]} />
        ))}
      </div>
    </section>
  );
}

/**
 * Meter: the fill carries severity, the track is a lighter step of the same
 * ramp. The severity word beside the value means colour never carries the
 * judgment alone.
 */
function Meter({
  label,
  blurb,
  value,
}: {
  label: string;
  blurb?: string;
  value: number | null;
}) {
  if (value === null) {
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
          <span style={{ fontWeight: 550, fontSize: "0.9375rem" }}>{label}</span>
          <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>채점 안 됨</span>
        </div>
      </div>
    );
  }

  const status = scoreStatus(value);
  const pct = Math.max(0, Math.min(1, value / 5));

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "1rem",
          marginBottom: "0.4rem",
        }}
      >
        <span style={{ fontWeight: 550, fontSize: "0.9375rem" }}>{label}</span>
        <span style={{ display: "inline-flex", alignItems: "baseline", gap: "0.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
            {SCORE_WORD[status]}
          </span>
          <span className="mono" style={{ fontWeight: 650, fontSize: "0.9375rem" }}>
            {value.toFixed(1)}
          </span>
        </span>
      </div>

      {/* Track is a lighter step of the fill's own ramp, so the severity reads
          across the whole bar rather than only the filled part. */}
      <div
        style={{
          height: 8,
          borderRadius: 4,
          background: `color-mix(in srgb, ${STATUS_VAR[status]} 18%, var(--surface-1))`,
          overflow: "hidden",
        }}
        role="img"
        aria-label={`${label}: 5점 중 ${value.toFixed(1)}점 — ${SCORE_WORD[status]}`}
      >
        <div
          style={{
            width: `${pct * 100}%`,
            height: "100%",
            borderRadius: 4,
            background: STATUS_VAR[status],
          }}
        />
      </div>

      {blurb && (
        <p style={{ margin: "0.4rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
          {blurb}
        </p>
      )}
    </div>
  );
}

function KoreanNotice() {
  return (
    <div
      className="card"
      style={{
        padding: "1rem 1.25rem",
        margin: "1rem 0",
        borderColor: "var(--seq-350)",
        background: "color-mix(in srgb, var(--seq-450) 7%, var(--surface-1))",
        fontSize: "0.875rem",
        color: "var(--text-secondary)",
        lineHeight: 1.6,
      }}
    >
      <strong style={{ color: "var(--text-primary)" }}>한국어 답변 시험이에요.</strong> 한국어로 답한
      내용을 영어로 번역한 뒤, 말한 내용(세부 묘사, 구성, 이야기 전개, 논리)을 기준으로 채점했어요.
      아래 등급은 이 답변을 번역된 영어 그대로 말했을 때 받을 수 있는 등급을 추정한 것으로, 영어
      실력을 측정한 것은 아니에요. 각 답변에서 한국어 원문과 영어 번역을 볼 수 있으니 모범 답안처럼
      공부해 보세요.
    </div>
  );
}

function MetricsPanel({ metrics, translated = false }: { metrics: SessionMetrics; translated?: boolean }) {
  const allTiles = [
    {
      label: METRIC_TARGETS.wpm.label,
      value: metrics.avgWpm.toFixed(0),
      unit: "단어/분",
      band: METRIC_TARGETS.wpm.good,
      raw: metrics.avgWpm,
      target: "110–160",
    },
    {
      label: METRIC_TARGETS.avgAnswerSec.label,
      value: `${metrics.avgAnswerSec}`,
      unit: "초 (평균)",
      band: METRIC_TARGETS.avgAnswerSec.good,
      raw: metrics.avgAnswerSec,
      target: "75–150초",
    },
    {
      label: METRIC_TARGETS.avgWordsPerSentence.label,
      value: metrics.avgWordsPerSentence.toFixed(0),
      unit: "단어/문장",
      band: METRIC_TARGETS.avgWordsPerSentence.good,
      raw: metrics.avgWordsPerSentence,
      target: "12–26",
    },
  ];
  // Speed figures taken from a translation say nothing about the examinee's
  // speech, so they are left out of a Korean-answer report.
  const tiles = translated ? allTiles.filter((t) => t.label !== METRIC_TARGETS.wpm.label) : allTiles;

  return (
    <section className="card" style={{ padding: "1.5rem", marginTop: "1rem" }}>
      <SectionLabel>
        {translated
          ? "영어 번역본을 기준으로 측정한 지표"
          : "말하기 측정 지표 · 추정이 아니라 답변 기록에서 계산한 값"}
      </SectionLabel>

      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        }}
      >
        {tiles.map((t) => {
          const ok = inBand(t.raw, t.band);
          return (
            <div key={t.label}>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.2rem",
                }}
              >
                {t.label}
              </div>
              <div style={{ fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.1 }}>
                {t.value}
                <span
                  style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 }}
                >
                  {" "}
                  {t.unit}
                </span>
              </div>
              <div
                style={{
                  fontSize: "0.6875rem",
                  marginTop: "0.25rem",
                  color: ok ? "var(--success-text)" : "var(--text-muted)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                }}
              >
                <span aria-hidden>{ok ? "✓" : "·"}</span>
                {ok ? "Advanced 수준 범위" : `목표 ${t.target}`}
              </div>
            </div>
          );
        })}
      </div>

      <p
        style={{
          margin: "1.25rem 0 0",
          paddingTop: "1rem",
          borderTop: "1px solid var(--grid)",
          fontSize: "0.8125rem",
          color: "var(--text-muted)",
        }}
      >
        {Math.round(metrics.totalSpeakingSec / 60)}분 동안 {translated ? "번역된 " : ""}단어{" "}
        {metrics.totalWords.toLocaleString()}개를 말했고, 서로 다른 연결어를 {metrics.distinctConnectives}개
        사용했어요. 이 값들은 참고 지표일 뿐 점수가 아니에요. 빠르고 다양한 단어를 써도 질문에 맞게 답하지
        않으면 과제 수행 점수는 낮아요.
      </p>
    </section>
  );
}

function ListCard({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent: string;
}) {
  if (items.length === 0) return null;
  return (
    <section className="card" style={{ padding: "1.375rem 1.5rem" }}>
      <SectionLabel>{title}</SectionLabel>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.7rem" }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: "flex", gap: "0.6rem", fontSize: "0.9375rem", lineHeight: 1.6 }}>
            <span
              aria-hidden
              style={{
                flexShrink: 0,
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: accent,
                marginTop: "0.5rem",
              }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AdviceCard({ items, level }: { items: string[]; level: string }) {
  return (
    <section
      className="card"
      style={{ padding: "1.5rem", marginTop: "1rem", borderColor: "var(--seq-250)" }}
    >
      <SectionLabel>{level} 다음 등급으로 가려면 — 중요한 순서대로</SectionLabel>
      <ol style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: "0.875rem" }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: "flex", gap: "0.75rem" }}>
            <span
              className="mono"
              aria-hidden
              style={{
                flexShrink: 0,
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: "var(--seq-450)",
                color: "#fff",
                fontSize: "0.75rem",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i + 1}
            </span>
            <span style={{ fontSize: "0.9375rem", lineHeight: 1.6 }}>{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function AnswerBreakdown({ answers, pendingKo }: { answers: ResultsAnswer[]; pendingKo: PendingKo }) {
  return (
    <section style={{ marginTop: "2rem" }}>
      <h2
        style={{
          fontSize: "1.125rem",
          fontWeight: 650,
          margin: "0 0 0.4rem",
        }}
      >
        문항별 결과
      </h2>
      <p style={{ margin: "0 0 1.25rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        각 질문, 실제로 말한 내용, 채점자의 평가를 볼 수 있어요. 문항을 눌러 답변 기록과 교정 내용을
        확인하세요.
      </p>

      <div style={{ display: "grid", gap: "0.625rem" }}>
        {answers.map((a) => (
          <AnswerCard key={a.index} answer={a} pendingKo={pendingKo} />
        ))}
      </div>
    </section>
  );
}

async function LateKoreanQuestion({ index, pendingKo }: { index: number; pendingKo: NonNullable<PendingKo> }) {
  const text = (await pendingKo).get(index);
  return text ? <KoreanQuestion>{text}</KoreanQuestion> : null;
}

function KoreanQuestion({ children }: { children: React.ReactNode }) {
  return (
    <p
      lang="ko"
      style={{
        margin: "0 0 1.25rem",
        padding: "0.625rem 0.875rem",
        background: "var(--surface-2)",
        borderRadius: 8,
        fontSize: "0.875rem",
        lineHeight: 1.65,
        color: "var(--text-secondary)",
      }}
    >
      <span style={{ fontWeight: 650, color: "var(--text-primary)", marginRight: "0.4rem" }}>한국어 해석</span>
      {children}
    </p>
  );
}

function AnswerCard({ answer: a, pendingKo }: { answer: ResultsAnswer; pendingKo: PendingKo }) {
  const status = a.score !== null ? scoreStatus(a.score) : null;
  const empty = a.skipped || a.transcript.trim().length === 0;

  return (
    <details id={`q${a.index + 1}`} className="card" style={{ padding: 0, overflow: "hidden", scrollMarginTop: "1rem" }}>
      <summary
        style={{
          padding: "1rem 1.25rem",
          cursor: "pointer",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
          listStyle: "none",
        }}
      >
        <span
          className="mono"
          style={{
            flexShrink: 0,
            width: 26,
            height: 26,
            borderRadius: 6,
            background: "var(--surface-2)",
            fontSize: "0.75rem",
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-secondary)",
          }}
        >
          {a.index + 1}
        </span>

        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: "block", fontWeight: 550, fontSize: "0.9375rem" }}>
            {a.topic ?? "—"}
          </span>
          <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {TYPE_LABEL_KO[a.questionType as QuestionType] ?? a.questionType} ·{" "}
            {empty ? "답변 없음" : `${a.durationSec}초 동안 ${a.wordCount}단어`} · 질문 {a.playCount}/2회
            재생
          </span>
        </span>

        {a.score !== null && status && (
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
            {a.levelEstimate && (
              <span
                className="mono"
                style={{
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  padding: "0.15rem 0.4rem",
                  borderRadius: 4,
                  background: "var(--surface-2)",
                  color: "var(--text-secondary)",
                }}
              >
                {a.levelEstimate}
              </span>
            )}
            <span
              aria-hidden
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: STATUS_VAR[status],
              }}
            />
            <span className="mono" style={{ fontWeight: 650, fontSize: "0.875rem" }}>
              {a.score.toFixed(1)}
            </span>
          </span>
        )}
      </summary>

      <div
        style={{
          padding: "0 1.25rem 1.25rem",
          borderTop: "1px solid var(--grid)",
          paddingTop: "1.125rem",
        }}
      >
        <SectionLabel>질문</SectionLabel>
        <p
          lang="en"
          style={{
            margin: a.questionTextKo || pendingKo ? "0 0 0.5rem" : "0 0 1.25rem",
            fontSize: "0.9375rem",
            lineHeight: 1.65,
          }}
        >
          {a.questionText}
        </p>
        {a.questionTextKo ? (
          <KoreanQuestion>{a.questionTextKo}</KoreanQuestion>
        ) : pendingKo ? (
          <Suspense fallback={<KoreanQuestion>번역하고 있어요…</KoreanQuestion>}>
            <LateKoreanQuestion index={a.index} pendingKo={pendingKo} />
          </Suspense>
        ) : null}

        {a.originalTranscript != null && (
          <>
            <SectionLabel>
              한국어로 말한 내용{" "}
              {a.transcriptSource !== "none" && (
                <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                  ({a.transcriptSource === "whisper" ? "Whisper" : "브라우저"} 음성 인식)
                </span>
              )}
            </SectionLabel>
            <blockquote
              lang="ko"
              style={{
                margin: "0 0 1.25rem",
                padding: "0.875rem 1rem",
                background: "var(--surface-2)",
                borderRadius: 8,
                borderLeft: "3px solid var(--baseline)",
                fontSize: "0.9375rem",
                lineHeight: 1.7,
                color: a.originalTranscript.trim() ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {a.originalTranscript.trim() || "이 문항에서는 인식된 내용이 없어요."}
            </blockquote>
          </>
        )}

        <SectionLabel>
          {a.originalTranscript != null ? "영어 번역 (채점 대상)" : "내가 말한 내용"}{" "}
          {a.originalTranscript == null && a.transcriptSource !== "none" && (
            <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
              ({a.transcriptSource === "whisper" ? "Whisper" : "브라우저"} 음성 인식)
            </span>
          )}
        </SectionLabel>
        <blockquote
          style={{
            margin: "0 0 1.25rem",
            padding: "0.875rem 1rem",
            background: "var(--surface-2)",
            borderRadius: 8,
            borderLeft: `3px solid ${empty ? "var(--serious)" : "var(--seq-250)"}`,
            fontSize: "0.9375rem",
            lineHeight: 1.7,
            color: empty ? "var(--text-muted)" : "var(--text-primary)",
          }}
        >
          {!empty
            ? a.transcript
            : a.durationSec >= 3
              ? `약 ${a.durationSec}초의 음성이 녹음됐지만 글로 변환되지 않아 이 답변은 채점되지 않았어요.`
              : "이 문항에서는 녹음된 말이 없어요."}
        </blockquote>

        {!empty && (
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
              marginBottom: "1.25rem",
              fontSize: "0.8125rem",
              color: "var(--text-secondary)",
            }}
          >
            <span>
              <span className="mono" style={{ fontWeight: 650 }}>
                {a.wpm.toFixed(0)}
              </span>{" "}
              단어/분
            </span>
          </div>
        )}

        {a.feedback && (
          <>
            <SectionLabel>채점자 코멘트</SectionLabel>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.9375rem", lineHeight: 1.7 }}>
              {a.feedback}
            </p>
          </>
        )}

        {a.corrections.length > 0 && (
          <>
            <SectionLabel>교정</SectionLabel>
            <div style={{ display: "grid", gap: "0.75rem" }}>
              {a.corrections.map((c, i) => (
                <div
                  key={i}
                  style={{
                    padding: "0.75rem 0.875rem",
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.875rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                      textDecoration: "line-through",
                      textDecorationColor: "var(--serious)",
                    }}
                  >
                    {c.original}
                  </div>
                  <div
                    style={{
                      fontSize: "0.9375rem",
                      lineHeight: 1.6,
                      fontWeight: 550,
                      marginTop: "0.3rem",
                    }}
                  >
                    {c.improved}
                  </div>
                  <div
                    style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.35rem" }}
                  >
                    {c.note}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </details>
  );
}
