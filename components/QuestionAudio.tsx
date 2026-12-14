"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
}

/**
 * Reads the prompt aloud with the browser's speech synthesizer, capped at two
 * plays per question exactly as the real exam allows.
 *
 * Chrome truncates long single utterances, so the prompt is split into
 * sentence-sized chunks and queued.
 */
export function QuestionAudio({
  questionId,
  text,
  playCount,
  onPlay,
  disabled,
  onSpeakingChange,
}: Props) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    onSpeakingChange?.(speaking);
  }, [speaking, onSpeakingChange]);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [supported, setSupported] = useState(true);
  const activeIdRef = useRef(questionId);
  const watchdogRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }

    const choose = () => {
      const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en"));
      if (voices.length === 0) return;
      // Prefer a natural en-US voice; fall back to any English voice.
      const preferred =
        voices.find((v) => /natural|neural|google us english|samantha|aria/i.test(v.name)) ??
        voices.find((v) => v.lang === "en-US" && v.localService) ??
        voices.find((v) => v.lang === "en-US") ??
        voices[0];
      setVoice(preferred ?? null);
    };

    choose();
    window.speechSynthesis.addEventListener("voiceschanged", choose);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", choose);
  }, []);

  // Cancel any in-flight speech when the question changes or on unmount.
  useEffect(() => {
    activeIdRef.current = questionId;
    setSpeaking(false);
    if (watchdogRef.current) clearInterval(watchdogRef.current);
    watchdogRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [questionId]);

  const chunk = useCallback((input: string): string[] => {
    const sentences = input.match(/[^.!?]+[.!?]*/g) ?? [input];
    const out: string[] = [];
    let buf = "";
    for (const s of sentences) {
      if ((buf + s).length > 170 && buf.length > 0) {
        out.push(buf.trim());
        buf = s;
      } else {
        buf += s;
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }, []);

  const play = useCallback(() => {
    if (!supported || disabled || speaking || playCount >= MAX_PLAYS) return;

    // Count the play on press, so stopping early does not buy an extra listen.
    onPlay();

    const synth = window.speechSynthesis;
    // Mobile Chrome drops the next utterance when cancel() runs on an idle
    // queue, so only clear it if something is actually queued.
    if (synth.speaking || synth.pending) synth.cancel();
    // iOS can leave the synthesizer paused after the page was backgrounded.
    if (synth.paused) synth.resume();

    const idAtStart = activeIdRef.current;
    const parts = chunk(text);
    setSpeaking(true);

    const finish = () => {
      if (watchdogRef.current) clearInterval(watchdogRef.current);
      watchdogRef.current = null;
      if (activeIdRef.current === idAtStart) setSpeaking(false);
    };

    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? "en-US";
      u.rate = 0.95;
      u.pitch = 1;
      if (i === parts.length - 1) {
        u.onend = finish;
        u.onerror = finish;
      }
      synth.speak(u);
    });

    // Android and iOS sometimes never fire onend, which would leave the
    // button stuck on "Stop playback". Watch the queue directly as a backstop.
    if (watchdogRef.current) clearInterval(watchdogRef.current);
    const startedAt = Date.now();
    watchdogRef.current = setInterval(() => {
      if (Date.now() - startedAt < 1500) return;
      if (!synth.speaking && !synth.pending) finish();
    }, 500);
  }, [supported, disabled, speaking, playCount, onPlay, chunk, text, voice]);

  useEffect(
    () => () => {
      if (watchdogRef.current) clearInterval(watchdogRef.current);
    },
    [],
  );

  const stop = useCallback(() => {
    if (watchdogRef.current) clearInterval(watchdogRef.current);
    watchdogRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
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
