"use client";

import { pickAmericanVoice } from "./voice";

/**
 * Plays an exam question aloud, loud enough to hear.
 *
 * The audio comes from /api/speak (an American text-to-speech voice) and is
 * played through Web Audio, so it can be amplified: volume 1 (100% on the
 * slider) plays at twice the source loudness, with a limiter so the boost
 * does not distort. If that audio cannot be fetched or played, the browser's
 * own speech synthesizer reads the question instead, which cannot go above
 * its normal maximum.
 */

/** Gain at 100% on the volume slider. */
export const MAX_GAIN = 2;

const audioCache = new Map<string, Promise<ArrayBuffer>>();

function fetchAudio(text: string): Promise<ArrayBuffer> {
  const cached = audioCache.get(text);
  if (cached) return cached;
  const p = (async () => {
    const res = await fetch("/api/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error(`speech ${res.status}`);
    return res.arrayBuffer();
  })();
  // A failure must not stick: the next attempt fetches again.
  p.catch(() => {
    if (audioCache.get(text) === p) audioCache.delete(text);
  });
  audioCache.set(text, p);
  return p;
}

/** Starts fetching a question's audio so the first play does not wait. */
export function preloadQuestionAudio(text: string): void {
  if (text.trim()) fetchAudio(text).catch(() => undefined);
}

let ctx: AudioContext | null = null;
function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx || ctx.state === "closed") ctx = new Ctor();
  return ctx;
}

export interface Playback {
  stop: () => void;
}

/**
 * Plays `text` at `volume` (0–1, where 1 = MAX_GAIN). Call from a click
 * handler: browsers only allow audio to start from a user gesture.
 * `onEnd` runs exactly once, when playback finishes, fails, or is stopped.
 */
export function playQuestion(
  text: string,
  volume: number,
  onEnd: () => void,
  opts: { rate?: number } = {},
): Playback {
  let ended = false;
  let stopped = false;
  let source: AudioBufferSourceNode | null = null;
  let fallback: { cancel: () => void } | null = null;

  const end = () => {
    if (ended) return;
    ended = true;
    onEnd();
  };

  // iOS: let the audio play even with the silent switch on (iOS 17+).
  try {
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
  } catch {
    /* not supported */
  }

  // Resume inside the click itself; later, after the fetch, it is too late.
  const ac = audioContext();
  void ac?.resume().catch(() => undefined);

  (async () => {
    try {
      if (!ac) throw new Error("no Web Audio");
      const data = await fetchAudio(text);
      if (stopped) return;
      // decodeAudioData detaches the buffer it is given, so decode a copy
      // and keep the cached original for the second play.
      const buffer = await ac.decodeAudioData(data.slice(0));
      if (stopped) return;
      if (ac.state !== "running") await ac.resume();

      source = ac.createBufferSource();
      source.buffer = buffer;
      const gain = ac.createGain();
      gain.gain.value = Math.max(0, Math.min(1, volume)) * MAX_GAIN;
      // A limiter, so peaks pushed past full scale are squashed rather than clipped.
      const limiter = ac.createDynamicsCompressor();
      limiter.threshold.value = -3;
      limiter.knee.value = 0;
      limiter.ratio.value = 20;
      limiter.attack.value = 0.002;
      limiter.release.value = 0.1;
      source.connect(gain).connect(limiter).connect(ac.destination);
      source.onended = end;
      source.start();
    } catch {
      if (stopped) return;
      fallback = speakWithBrowser(text, volume, end, opts.rate ?? 0.95);
    }
  })();

  return {
    stop: () => {
      stopped = true;
      try {
        source?.stop();
      } catch {
        /* already stopped */
      }
      fallback?.cancel();
      end();
    },
  };
}

/** Last resort: the browser's voice, in sentence-sized chunks (Chrome cuts long ones). */
function speakWithBrowser(text: string, volume: number, onEnd: () => void, rate: number): { cancel: () => void } {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd();
    return { cancel: () => undefined };
  }
  const synth = window.speechSynthesis;
  if (synth.speaking || synth.pending) synth.cancel();
  if (synth.paused) synth.resume();

  const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [text];
  const parts: string[] = [];
  let buf = "";
  for (const s of sentences) {
    if ((buf + s).length > 170 && buf) {
      parts.push(buf.trim());
      buf = s;
    } else buf += s;
  }
  if (buf.trim()) parts.push(buf.trim());

  const voice = pickAmericanVoice(synth.getVoices());
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    if (voice) u.voice = voice;
    u.lang = "en-US";
    u.rate = rate;
    u.volume = Math.max(0, Math.min(1, volume));
    if (i === parts.length - 1) {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    synth.speak(u);
  });

  // Android and iOS sometimes never fire onend; watch the queue as a backstop.
  const startedAt = Date.now();
  const watchdog = setInterval(() => {
    if (Date.now() - startedAt < 1500) return;
    if (!synth.speaking && !synth.pending) {
      clearInterval(watchdog);
      onEnd();
    }
  }, 500);

  return {
    cancel: () => {
      clearInterval(watchdog);
      synth.cancel();
    },
  };
}
