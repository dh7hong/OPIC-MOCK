import Link from "next/link";

import { LocalTime } from "@/components/LocalTime";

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
import { TYPE_LABEL, type QuestionType } from "@/lib/questions";
import type { Correction } from "@/lib/types";

export interface ResultsAnswer {
  index: number;
  questionType: string;
  questionText: string;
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
  /** Set only when the administrator is viewing someone else's attempt. */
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
  good: "Strong",
  warning: "Adequate",
  serious: "Developing",
  critical: "Limited",
};

const STATUS_VAR: Record<ReturnType<typeof scoreStatus>, string> = {
  good: "var(--good)",
  warning: "var(--warning)",
  serious: "var(--serious)",
  critical: "var(--critical)",
};

export function ResultsView({ session }: { session: ResultsSession }) {
  const level = session.estimatedLevel;
  const graded = session.status === "graded" && isOpicLevel(level);
  const m = session.metrics;

  return (
    <main style={{ maxWidth: 940, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <Header session={session} />

      {session.answerLanguage === "ko" && <KoreanNotice />}

      {session.graderError && <GraderNotice message={session.graderError} />}

      {graded && <LevelHero session={session} level={level} />}

      {graded && session.summary && (
        <section className="card" style={{ padding: "1.5rem", marginTop: "1rem" }}>
          <SectionLabel>Rater's summary</SectionLabel>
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
          <ListCard title="What held up" items={session.strengths} accent="var(--good)" />
          <ListCard title="What limited the score" items={session.weaknesses} accent="var(--serious)" />
        </section>
      )}

      {graded && session.nextLevelAdvice.length > 0 && (
        <AdviceCard items={session.nextLevelAdvice} level={level} />
      )}

      <AnswerBreakdown answers={session.answers} />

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
          Take it again
        </Link>
        <Link href="/history" className="btn btn-secondary">
          All attempts
        </Link>
        {session.graderModel && (
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: "auto" }}>
            Rated by {session.graderModel}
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
        Score report · Difficulty {session.difficulty} of 6
        {session.answerLanguage === "ko" ? " · Answered in Korean" : ""}
      </div>
      <h1
        style={{
          fontSize: "1.625rem",
          fontWeight: 650,
          letterSpacing: "-0.015em",
          margin: "0.25rem 0 0.4rem",
        }}
      >
        {session.examinee || "OPIc mock exam"}
      </h1>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        <LocalTime iso={session.createdAt} options={{ dateStyle: "long", timeStyle: "short" }} /> ·{" "}
        {session.answers.filter((a) => !a.skipped).length} of {session.answers.length} answered ·{" "}
        {used} min used of {Math.round(session.timeLimitSec / 60)}
      </p>
      {session.owner !== undefined && (
        <p style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
          Examinee account: {session.owner ?? "none (saved before accounts existed)"}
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
        ⚠ The rubric evaluation did not run
      </p>
      <p style={{ margin: "0 0 0.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        {message}
      </p>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        Your transcripts and the measured speech metrics below were saved and are complete.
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
          <SectionLabel>Estimated level</SectionLabel>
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
            {BAND_LABEL[band]} band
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
                Overall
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
                Confidence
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
      <div style={{ display: "flex", gap: 2 }} role="img" aria-label={`Level ${OPIC_LEVELS[rank]} of the nine-point scale`}>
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
      <SectionLabel>Rubric criteria · scored 0 to 5</SectionLabel>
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
          <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Not scored</span>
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
        aria-label={`${label}: ${value.toFixed(1)} out of 5 — ${SCORE_WORD[status]}`}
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
      <strong style={{ color: "var(--text-primary)" }}>Korean-answer exam.</strong> You answered in
      Korean; each answer was translated into English and graded on what you said — detail,
      organization, storytelling and argument. The level below estimates what these answers would
      earn if said in English as translated. It does not measure your English. Each answer shows
      your Korean and the English translation, which you can study as a model.
    </div>
  );
}

function MetricsPanel({ metrics, translated = false }: { metrics: SessionMetrics; translated?: boolean }) {
  const allTiles = [
    {
      label: METRIC_TARGETS.wpm.label,
      value: metrics.avgWpm.toFixed(0),
      unit: "wpm",
      band: METRIC_TARGETS.wpm.good,
      raw: metrics.avgWpm,
      target: "110–160",
    },
    {
      label: METRIC_TARGETS.ttr.label,
      value: metrics.avgTtr.toFixed(2),
      unit: "TTR",
      band: METRIC_TARGETS.ttr.good,
      raw: metrics.avgTtr,
      target: "0.42+",
    },
    {
      label: METRIC_TARGETS.fillerRate.label,
      value: `${(metrics.avgFillerRate * 100).toFixed(1)}%`,
      unit: "of words",
      band: METRIC_TARGETS.fillerRate.good,
      raw: metrics.avgFillerRate,
      target: "under 3%",
    },
    {
      label: METRIC_TARGETS.avgAnswerSec.label,
      value: `${metrics.avgAnswerSec}`,
      unit: "sec avg",
      band: METRIC_TARGETS.avgAnswerSec.good,
      raw: metrics.avgAnswerSec,
      target: "75–150s",
    },
    {
      label: METRIC_TARGETS.avgWordsPerSentence.label,
      value: metrics.avgWordsPerSentence.toFixed(0),
      unit: "words/sentence",
      band: METRIC_TARGETS.avgWordsPerSentence.good,
      raw: metrics.avgWordsPerSentence,
      target: "12–26",
    },
    {
      label: "Paragraph-length answers",
      value: `${Math.round(metrics.paragraphLengthRate * 100)}%`,
      unit: "of answers",
      band: [0.7, 1] as [number, number],
      raw: metrics.paragraphLengthRate,
      target: "70%+",
    },
  ];
  // Speed and filler figures taken from a translation say nothing about the
  // examinee's speech, so they are left out of a Korean-answer report.
  const tiles = translated
    ? allTiles.filter((t) => t.label !== METRIC_TARGETS.wpm.label && t.label !== METRIC_TARGETS.fillerRate.label)
    : allTiles;

  return (
    <section className="card" style={{ padding: "1.5rem", marginTop: "1rem" }}>
      <SectionLabel>
        {translated
          ? "Measured on the English translation of your answers"
          : "Measured speech · computed from your transcripts, not estimated"}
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
                {ok ? "In the Advanced range" : `Target ${t.target}`}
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
        {metrics.totalWords.toLocaleString()} {translated ? "translated " : ""}words across{" "}
        {Math.round(metrics.totalSpeakingSec / 60)} minutes of speech, using{" "}
        {metrics.distinctConnectives} distinct discourse connectives. These are rough indicators,
        not the score — a fast, varied answer that misses the question still scores low on task
        completion.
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
      <SectionLabel>How to move past {level} — in priority order</SectionLabel>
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

function AnswerBreakdown({ answers }: { answers: ResultsAnswer[] }) {
  return (
    <section style={{ marginTop: "2rem" }}>
      <h2
        style={{
          fontSize: "1.125rem",
          fontWeight: 650,
          margin: "0 0 0.4rem",
        }}
      >
        Question-by-question
      </h2>
      <p style={{ margin: "0 0 1.25rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        Every prompt, what you actually said, and what a rater took from it. Open one to read the
        transcript and corrections.
      </p>

      <div style={{ display: "grid", gap: "0.625rem" }}>
        {answers.map((a) => (
          <AnswerCard key={a.index} answer={a} />
        ))}
      </div>
    </section>
  );
}

function AnswerCard({ answer: a }: { answer: ResultsAnswer }) {
  const status = a.score !== null ? scoreStatus(a.score) : null;
  const empty = a.skipped || a.transcript.trim().length === 0;

  return (
    <details className="card" style={{ padding: 0, overflow: "hidden" }}>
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
            {TYPE_LABEL[a.questionType as QuestionType] ?? a.questionType} ·{" "}
            {empty ? "no answer" : `${a.wordCount} words in ${a.durationSec}s`} · {a.playCount}/2
            plays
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
        <SectionLabel>The prompt</SectionLabel>
        <p style={{ margin: "0 0 1.25rem", fontSize: "0.9375rem", lineHeight: 1.65 }}>
          {a.questionText}
        </p>

        {a.originalTranscript != null && (
          <>
            <SectionLabel>
              What you said in Korean{" "}
              {a.transcriptSource !== "none" && (
                <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                  (transcribed by {a.transcriptSource === "whisper" ? "Whisper" : "the browser"})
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
              {a.originalTranscript.trim() || "Nothing was transcribed for this question."}
            </blockquote>
          </>
        )}

        <SectionLabel>
          {a.originalTranscript != null ? "English translation (what was graded)" : "What you said"}{" "}
          {a.originalTranscript == null && a.transcriptSource !== "none" && (
            <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
              (transcribed by {a.transcriptSource === "whisper" ? "Whisper" : "the browser"})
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
              ? `About ${a.durationSec} seconds of audio were recorded, but they could not be turned into text, so this answer was not graded.`
              : "No speech was captured for this question."}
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
              wpm
            </span>
            <span>
              TTR{" "}
              <span className="mono" style={{ fontWeight: 650 }}>
                {a.ttr.toFixed(2)}
              </span>
            </span>
            <span>
              <span className="mono" style={{ fontWeight: 650 }}>
                {(a.fillerRate * 100).toFixed(1)}%
              </span>{" "}
              fillers and hedges
            </span>
          </div>
        )}

        {a.feedback && (
          <>
            <SectionLabel>Rater's note</SectionLabel>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.9375rem", lineHeight: 1.7 }}>
              {a.feedback}
            </p>
          </>
        )}

        {a.corrections.length > 0 && (
          <>
            <SectionLabel>Corrections</SectionLabel>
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
