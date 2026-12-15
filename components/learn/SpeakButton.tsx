"use client";

import { useEffect, useState } from "react";

/**
 * Reads English aloud with the browser's speech synthesizer. Unlike the
 * exam's QuestionAudio there is no play limit: beginners replay as often as
 * they need, and can slow it down.
 */

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function englishVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined) return cachedVoice;
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en"));
  if (voices.length === 0) return null; // not loaded yet; try again next time
  cachedVoice =
    voices.find((v) => /natural|neural|google us english|samantha|aria/i.test(v.name)) ??
    voices.find((v) => v.lang === "en-US") ??
    voices[0];
  return cachedVoice;
}

export function speak(text: string, rate = 0.9, onEnd?: () => void): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voice = englishVoice();
  if (voice) u.voice = voice;
  u.lang = voice?.lang ?? "en-US";
  u.rate = rate;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  synth.speak(u);
  return true;
}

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

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }
    // Voices load asynchronously in Chrome.
    const warm = () => englishVoice();
    warm();
    window.speechSynthesis.addEventListener?.("voiceschanged", warm);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", warm);
  }, []);

  if (!supported) return null;

  return (
    <button
      type="button"
      className={`btn btn-ghost learn-speak${compact ? " learn-speak-compact" : ""}`}
      aria-label={`${label}: play audio`}
      onClick={() => {
        setPlaying(true);
        if (!speak(text, slow ? 0.65 : 0.9, () => setPlaying(false))) setPlaying(false);
      }}
    >
      <span aria-hidden="true">{playing ? "◼" : "▶"}</span>
      {!compact && <span>{label}</span>}
    </button>
  );
}
