"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  QUESTION_TEMPO,
  playQuestion,
  prepareQuestionAudio,
  type Playback,
} from "@/lib/question-speech";

export const MAX_PLAYS = 2;

interface Props {
  /** Changing this resets playback state. */
  questionId: string;
  text: string;
  playCount: number;
  onPlay: () => void;
  disabled?: boolean;
  /** Told whenever the prompt starts or stops being read aloud. */
  onSpeakingChange?: (speaking: boolean) => void;
  /** 0–1, set on the device-check page. Default full volume. */
  volume?: number;
}

/**
 * Reads the prompt aloud, capped at two plays per question exactly as the
 * real exam allows. Playback (an amplified American voice, with the browser's
 * voice as fallback) lives in lib/question-speech.
 */
export function QuestionAudio({
  questionId,
  text,
  playCount,
  onPlay,
  disabled,
  onSpeakingChange,
  volume = 1,
}: Props) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const playbackRef = useRef<Playback | null>(null);
  const activeIdRef = useRef(questionId);

  useEffect(() => {
    onSpeakingChange?.(speaking);
  }, [speaking, onSpeakingChange]);

  useEffect(() => {
    const webAudio = "AudioContext" in window || "webkitAudioContext" in window;
    if (!webAudio && !("speechSynthesis" in window)) setSupported(false);
  }, []);

  // Fetch and slow the audio as soon as the question appears, so Play starts at once.
  useEffect(() => {
    prepareQuestionAudio(text, QUESTION_TEMPO);
  }, [text]);

  // Stop any playback when the question changes or on unmount.
  useEffect(() => {
    activeIdRef.current = questionId;
    setSpeaking(false);
    return () => {
      playbackRef.current?.stop();
      playbackRef.current = null;
    };
  }, [questionId]);

  const play = useCallback(() => {
    if (!supported || disabled || speaking || playCount >= MAX_PLAYS) return;

    // Count the play on press, so stopping early does not buy an extra listen.
    onPlay();

    const idAtStart = activeIdRef.current;
    setSpeaking(true);
    playbackRef.current = playQuestion(
      text,
      volume,
      () => {
        if (activeIdRef.current === idAtStart) setSpeaking(false);
      },
      { tempo: QUESTION_TEMPO },
    );
  }, [supported, disabled, speaking, playCount, onPlay, text, volume]);

  const stop = useCallback(() => {
    playbackRef.current?.stop();
    playbackRef.current = null;
    setSpeaking(false);
  }, []);

  const remaining = MAX_PLAYS - playCount;
  const exhausted = remaining <= 0;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
      {speaking ? (
        <button type="button" className="btn btn-secondary" onClick={stop}>
          <SpeakerIcon /> Stop playback
        </button>
      ) : (
        <button
          type="button"
          className="btn btn-primary"
          onClick={play}
          disabled={disabled || exhausted || !supported}
        >
          <SpeakerIcon />
          {playCount === 0 ? "Play question" : "Replay question"}
        </button>
      )}

      <PlayCounter playCount={playCount} />

      {!supported && (
        <span style={{ fontSize: "0.8125rem", color: "var(--critical)" }}>
          This browser cannot read the prompt aloud — use the transcript below.
        </span>
      )}
    </div>
  );
}

function PlayCounter({ playCount }: { playCount: number }) {
  const remaining = MAX_PLAYS - playCount;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.4rem",
        fontSize: "0.8125rem",
        color: remaining === 0 ? "var(--critical)" : "var(--text-secondary)",
      }}
    >
      <span aria-hidden style={{ display: "inline-flex", gap: "0.25rem" }}>
        {Array.from({ length: MAX_PLAYS }).map((_, i) => (
          <span
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: i < remaining ? "var(--seq-450)" : "var(--baseline)",
            }}
          />
        ))}
      </span>
      {remaining === 0 ? "No plays remaining" : `${remaining} of ${MAX_PLAYS} plays left`}
    </span>
  );
}

function SpeakerIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M11 5 6 9H3v6h3l5 4V5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
