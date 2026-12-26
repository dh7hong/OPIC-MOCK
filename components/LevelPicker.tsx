"use client";

import { useEffect, useRef, useState } from "react";

import { QUESTION_TEMPO, playQuestion, type Playback } from "@/lib/question-speech";
import { DIFFICULTIES, DIFFICULTY_INFO, type Difficulty } from "@/lib/levels";

interface Props {
  heading: string;
  intro: React.ReactNode;
  value: Difficulty | null;
  onChange: (level: Difficulty) => void;
  onConfirm: () => void;
  confirmLabel: string;
  /** Shown on the confirm button and locks the picker while true. */
  busy?: string | null;
  /** Shown under the buttons while busy, e.g. a progress bar. */
  progress?: React.ReactNode;
  error?: string | null;
  onBack?: () => void;
  backLabel?: string;
  volume: number;
  /** A practice set's own samples and notes, all of its one question type. */
  samples?: Record<Difficulty, string>;
  blurbsKo?: Record<Difficulty, string>;
}

/**
 * The OPIc self-assessment: six difficulty levels, each with a sample
 * question the examinee can play (as often as they like) before choosing.
 */
export function LevelPicker({
  heading,
  intro,
  value,
  onChange,
  onConfirm,
  confirmLabel,
  busy,
  progress,
  error,
  onBack,
  backLabel = "Back",
  volume,
  samples,
  blurbsKo,
}: Props) {
  const [playing, setPlaying] = useState<Difficulty | null>(null);
  const [shownText, setShownText] = useState<Set<Difficulty>>(new Set());
  const playbackRef = useRef<Playback | null>(null);

  // Stop a sample still playing when the picker closes.
  useEffect(() => () => playbackRef.current?.stop(), []);

  const toggleSample = (level: Difficulty) => {
    const wasPlaying = playing === level;
    playbackRef.current?.stop();
    playbackRef.current = null;
    if (wasPlaying) return;
    setPlaying(level);
    const mine = playQuestion(
      samples?.[level] ?? DIFFICULTY_INFO[level].sample,
      volume,
      () => {
        if (playbackRef.current === mine) playbackRef.current = null;
        setPlaying((p) => (p === level ? null : p));
      },
      { tempo: QUESTION_TEMPO },
    );
    playbackRef.current = mine;
  };

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "0 0 0.5rem" }}>{heading}</h1>
      <div style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", maxWidth: "64ch", lineHeight: 1.6 }}>
        {intro}
      </div>

      <div role="radiogroup" aria-label="Difficulty" style={{ display: "grid", gap: "0.75rem" }}>
        {DIFFICULTIES.map((level) => {
          const info = DIFFICULTY_INFO[level];
          const selected = value === level;
          return (
            <div
              key={level}
              className="card"
              style={{
                padding: "1rem 1.25rem",
                borderColor: selected ? "var(--seq-450)" : undefined,
                boxShadow: selected ? "0 0 0 1px var(--seq-450)" : undefined,
                background: selected
                  ? "color-mix(in srgb, var(--seq-450) 6%, var(--surface-1))"
                  : undefined,
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={Boolean(busy)}
                  onClick={() => onChange(level)}
                  style={{
                    flex: "1 1 280px",
                    display: "flex",
                    gap: "0.875rem",
                    alignItems: "flex-start",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    padding: 0,
                    font: "inherit",
                    color: "inherit",
                    cursor: busy ? "default" : "pointer",
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      flex: "none",
                      width: 18,
                      height: 18,
                      marginTop: 3,
                      borderRadius: "50%",
                      border: `2px solid ${selected ? "var(--seq-450)" : "var(--border-strong)"}`,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {selected && (
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--seq-450)" }} />
                    )}
                  </span>
                  <span>
                    <span style={{ display: "block", fontWeight: 650 }}>
                      Level {level}
                      <span style={{ fontWeight: 500, color: "var(--text-secondary)" }}>
                        {" "}
                        · {info.range}
                      </span>
                    </span>
                    <span style={{ display: "block", fontSize: "0.8125rem", color: "var(--text-secondary)", marginTop: 2 }}>
                      예상 최고 등급 (highest attainable): <strong style={{ color: "var(--text-primary)" }}>{info.ceilingLabel}</strong>
                    </span>
                    <span style={{ display: "block", fontSize: "0.8125rem", color: "var(--text-muted)", marginTop: 4 }}>
                      {blurbsKo?.[level] ?? info.blurbKo}
                    </span>
                  </span>
                </button>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.35rem" }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => toggleSample(level)}
                    aria-label={`${playing === level ? "Stop" : "Play"} the level ${level} sample question`}
                  >
                    <SpeakerIcon /> {playing === level ? "Stop sample" : "Play sample"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ fontSize: "0.75rem", padding: "0.2rem 0.5rem" }}
                    onClick={() =>
                      setShownText((prev) => {
                        const next = new Set(prev);
                        if (next.has(level)) next.delete(level);
                        else next.add(level);
                        return next;
                      })
                    }
                  >
                    {shownText.has(level) ? "Hide text" : "Show text"}
                  </button>
                </div>
              </div>

              {shownText.has(level) && (
                <p
                  style={{
                    margin: "0.75rem 0 0",
                    padding: "0.625rem 0.875rem",
                    background: "var(--surface-2)",
                    borderRadius: 8,
                    fontSize: "0.875rem",
                    lineHeight: 1.55,
                  }}
                >
                  {samples?.[level] ?? info.sample}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <p
          role="alert"
          style={{
            padding: "0.875rem 1rem",
            borderRadius: 8,
            background: "color-mix(in srgb, var(--critical) 10%, transparent)",
            color: "var(--critical)",
            fontSize: "0.875rem",
            margin: "1.25rem 0 0",
          }}
        >
          {error}
        </p>
      )}

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            playbackRef.current?.stop();
            onConfirm();
          }}
          disabled={value === null || Boolean(busy)}
        >
          {busy || confirmLabel}
        </button>
        {onBack && (
          <button type="button" className="btn btn-secondary" onClick={onBack} disabled={Boolean(busy)}>
            {backLabel}
          </button>
        )}
      </div>
      {progress}
    </div>
  );
}

function SpeakerIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
