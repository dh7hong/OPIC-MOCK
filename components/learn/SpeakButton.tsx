"use client";

import { useEffect, useRef, useState } from "react";

import { loadQuestionVolume, playQuestion, type Playback } from "@/lib/question-speech";

/**
 * Reads English aloud in the same amplified American voice as the exam, at
 * the volume chosen on the speaker check. Unlike the exam's QuestionAudio
 * there is no play limit: beginners replay as often as they need, and can
 * slow it down.
 */

/** Only one sentence plays at a time across the whole lesson. */
let current: Playback | null = null;

export function SpeakButton({
  text,
  label = "Listen",
  slow = false,
  compact = false,
}: {
  text: string;
  label?: string;
  /** Read at a beginner's pace. */
  slow?: boolean;
  compact?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);
  const mineRef = useRef<Playback | null>(null);

  useEffect(() => {
    const webAudio = "AudioContext" in window || "webkitAudioContext" in window;
    if (!webAudio && !("speechSynthesis" in window)) setSupported(false);
    return () => {
      if (mineRef.current) {
        mineRef.current.stop();
        if (current === mineRef.current) current = null;
      }
    };
  }, []);

  if (!supported) return null;

  return (
    <button
      type="button"
      className={`btn btn-ghost learn-speak${compact ? " learn-speak-compact" : ""}`}
      aria-label={`${label}: ${playing ? "stop audio" : "play audio"}`}
      onClick={() => {
        if (playing && mineRef.current) {
          mineRef.current.stop();
          return;
        }
        current?.stop();
        setPlaying(true);
        const mine = playQuestion(
          text,
          loadQuestionVolume(),
          () => {
            if (mineRef.current === mine) setPlaying(false);
            if (current === mine) current = null;
          },
          { slow, rate: slow ? 0.65 : 0.9 },
        );
        mineRef.current = mine;
        current = mine;
      }}
    >
      <span aria-hidden="true">{playing ? "◼" : "▶"}</span>
      {!compact && <span>{label}</span>}
    </button>
  );
}
