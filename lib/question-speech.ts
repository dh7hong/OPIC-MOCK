"use client";

import { timeStretch } from "./time-stretch";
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

/**
 * Pace of exam questions relative to the speech service's natural speed.
 * Examinees found full speed too fast; 70% then felt too slow, so questions
 * were sped up to 84% (70% plus a fifth), and then 5% more, to 88.2%.
 */
export const QUESTION_TEMPO = 0.882;

/** Gain at 100% on the volume slider. */
export const MAX_GAIN = 2;

export const VOLUME_KEY = "opic-mock:question-volume";

/** The saved speaker volume (0–1), chosen on the device check; full until set. */
export function loadQuestionVolume(): number {
  try {
    const raw = localStorage.getItem(VOLUME_KEY);
    const v = Number(raw);
    return raw !== null && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1;
  } catch {
    return 1;
  }
}

export function saveQuestionVolume(v: number): void {
  try {
    localStorage.setItem(VOLUME_KEY, String(v));
  } catch {
    // Private browsing: the volume still applies until the page is left.
  }
}

const audioCache = new Map<string, Promise<ArrayBuffer>>();

/** Slowed copies of decoded audio, so a replay does not stretch it again. */
const stretchedCache = new Map<string, AudioBuffer>();

function fetchAudio(text: string, slow = false): Promise<ArrayBuffer> {
  const key = `${slow ? "slow" : "normal"}:${text}`;
  const cached = audioCache.get(key);
  if (cached) return cached;
  const p = (async () => {
    const res = await fetch("/api/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, slow }),
    });
    if (!res.ok) throw new Error(`speech ${res.status}`);
    return res.arrayBuffer();
  })();
  // A failure must not stick: the next attempt fetches again.
  p.catch(() => {
    if (audioCache.get(key) === p) audioCache.delete(key);
  });
  audioCache.set(key, p);
  return p;
}

/** Starts fetching a question's audio so the first play does not wait. */
export function preloadQuestionAudio(text: string, slow = false): void {
  if (text.trim()) fetchAudio(text, slow).catch(() => undefined);
}

/**
 * Fetches, decodes and slows a question's audio ahead of its first play, so
 * Play starts at once. Call once per question as it appears.
 */
export function prepareQuestionAudio(text: string, tempo: number): void {
  if (!text.trim()) return;
  (async () => {
    const ac = audioContext();
    if (!ac) return;
    const key = stretchKey(text, tempo, false);
    if (stretchedCache.has(key)) return;
    const data = await fetchAudio(text);
    const decoded = await ac.decodeAudioData(data.slice(0));
    const buffer = timeStretch(ac, decoded, tempo);
    if (buffer !== decoded) stretchedCache.set(key, buffer);
  })().catch(() => undefined);
}

function stretchKey(text: string, tempo: number, slow: boolean | undefined): string {
  return `${tempo}:${slow ? "slow" : "normal"}:${text}`;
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

/** Set when the microphone has been opened since `ctx` was made (Safari only). */
let contextStale = false;

let micRecording = false;
/** While true, playing audio leaves the audio session usable by the microphone. */
export function setMicRecording(recording: boolean): void {
  micRecording = recording;
}

/** Sets the Safari audio session type; returns the previous one, or null if unsupported. */
function setAudioSessionType(type: "playback" | "auto"): string | null {
  try {
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (!session) return null;
    const previous = session.type;
    session.type = type;
    return previous;
  } catch {
    return null;
  }
}

/**
 * Call before getUserMedia. Safari refuses the microphone while the session is
 * "playback", which playQuestion sets; "auto" lets it switch to recording.
 * Returns true if the session was "playback", so an open stream may be dead.
 */
export function prepareSessionForMic(): boolean {
  const previous = setAudioSessionType("auto");
  if (previous !== null) contextStale = true;
  return previous === "playback";
}

export interface Playback {
  stop: () => void;
}

const active = new Set<Playback>();

/** Stops everything playing, e.g. before the microphone starts recording. */
export function stopAllSpeech(): void {
  for (const p of [...active]) p.stop();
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
  /**
   * slow: read at a beginner's pace. rate: the browser voice's rate, if it is used.
   * tempo: play at this fraction of normal speed (e.g. 0.7), keeping the pitch.
   */
  opts: { slow?: boolean; rate?: number; tempo?: number } = {},
): Playback {
  let ended = false;
  let stopped = false;
  let source: AudioBufferSourceNode | null = null;
  let fallback: { cancel: () => void } | null = null;

  const end = () => {
    if (ended) return;
    ended = true;
    active.delete(playback);
    onEnd();
  };

  // iOS: let the audio play even with the silent switch on (iOS 17+). Not while
  // recording, since "playback" does not allow the microphone.
  if (!micRecording) {
    setAudioSessionType("playback");
    // In Safari an AudioContext from before the microphone was used can go on
    // "running" without a sound, so make a new one, inside this click.
    if (contextStale) {
      contextStale = false;
      void ctx?.close().catch(() => undefined);
      ctx = null;
    }
  }

  // Resume inside the click itself; later, after the fetch, it is too late.
  const ac = audioContext();
  void ac?.resume().catch(() => undefined);


  const playback: Playback = {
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
  active.add(playback);

  (async () => {
    try {
      if (!ac) throw new Error("no Web Audio");
      const tempo = opts.tempo ?? 1;
      const cacheKey = stretchKey(text, tempo, opts.slow);
      const cached = stretchedCache.get(cacheKey);
      let buffer: AudioBuffer;
      if (cached) {
        buffer = cached;
      } else {
        const data = await fetchAudio(text, opts.slow);
        if (stopped) return;
        // decodeAudioData detaches the buffer it is given, so decode a copy
        // and keep the cached original for the second play.
        const decoded = await ac.decodeAudioData(data.slice(0));
        if (stopped) return;
        buffer = timeStretch(ac, decoded, tempo);
        if (buffer !== decoded) stretchedCache.set(cacheKey, buffer);
      }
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
      fallback = speakWithBrowser(text, volume, end, (opts.rate ?? 0.95) * (opts.tempo ?? 1));
    }
  })();
  return playback;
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
