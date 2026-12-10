"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type RecorderPhase = "idle" | "requesting" | "ready" | "recording" | "error";

export interface RecordingResult {
  blob: Blob | null;
  mimeType: string;
  /** Live transcript from the Web Speech API. May be empty. */
  transcript: string;
  durationSec: number;
}

function pickMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ];
  for (const c of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(c)) return c;
    } catch {
      /* isTypeSupported can throw on older engines */
    }
  }
  return "";
}

function getRecognitionCtor(): typeof SpeechRecognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: typeof SpeechRecognition;
    webkitSpeechRecognition?: typeof SpeechRecognition;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Microphone capture for one answer at a time.
 *
 * Two independent channels run together:
 *  - MediaRecorder keeps the audio, which gets posted to Whisper for the
 *    authoritative transcript;
 *  - the Web Speech API gives an instant on-screen transcript, and is the
 *    fallback when no Whisper key is configured.
 *
 * The microphone stream is opened once and reused for every question, so the
 * browser only prompts for permission a single time.
 */
export function useRecorder() {
  const [phase, setPhase] = useState<RecorderPhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [interim, setInterim] = useState("");
  const [finalText, setFinalText] = useState("");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [level, setLevel] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const mimeRef = useRef<string>("");

  const recogRef = useRef<SpeechRecognition | null>(null);
  const wantRecogRef = useRef(false);
  const finalRef = useRef("");

  const startedAtRef = useRef(0);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const speechSupported = typeof window !== "undefined" && getRecognitionCtor() !== null;

  // ---- permission / stream -------------------------------------------------
  const ensureStream = useCallback(async (): Promise<MediaStream> => {
    if (streamRef.current && streamRef.current.active) return streamRef.current;
    setPhase("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      streamRef.current = stream;
      setPhase("ready");
      setError(null);
      return stream;
    } catch (e) {
      const msg =
        e instanceof DOMException && e.name === "NotAllowedError"
          ? "Microphone access was denied. Enable it for this site in your browser settings, then reload."
          : e instanceof DOMException && e.name === "NotFoundError"
            ? "No microphone was found. Connect one and reload."
            : `Could not open the microphone: ${e instanceof Error ? e.message : String(e)}`;
      setError(msg);
      setPhase("error");
      throw new Error(msg);
    }
  }, []);

  // ---- input level meter ---------------------------------------------------
  const startMeter = useCallback((stream: MediaStream) => {
    try {
      type AudioCtor = typeof AudioContext;
      const Ctor: AudioCtor | undefined =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = audioCtxRef.current ?? new Ctor();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      analyserRef.current = analyser;

      const data = new Uint8Array(analyser.frequencyBinCount);
      const loop = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        setLevel(Math.min(1, Math.sqrt(sum / data.length) * 4));
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      /* the meter is cosmetic; never block recording on it */
    }
  }, []);

  const stopMeter = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    analyserRef.current = null;
    setLevel(0);
  }, []);

  // ---- recognition --------------------------------------------------------
  const startRecognition = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;

    const recog = new Ctor();
    recog.continuous = true;
    recog.interimResults = true;
    recog.lang = "en-US";
    recog.maxAlternatives = 1;

    recog.onresult = (event) => {
      let pending = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0]?.transcript ?? "";
        if (result.isFinal) {
          finalRef.current = `${finalRef.current} ${text}`.replace(/\s+/g, " ").trim();
        } else {
          pending += text;
        }
      }
      setFinalText(finalRef.current);
      setInterim(pending.trim());
    };

    recog.onerror = (event) => {
      // "no-speech" and "aborted" are routine during a long answer; only a
      // permission failure is worth surfacing.
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        wantRecogRef.current = false;
        setError("Live transcription was blocked by the browser. Audio is still being recorded.");
      }
    };

    recog.onend = () => {
      // Chrome ends the session after a pause; restart while still recording.
      if (wantRecogRef.current) {
        setTimeout(() => {
          if (!wantRecogRef.current) return;
          try {
            recog.start();
          } catch {
            /* already starting */
          }
        }, 220);
      }
    };

    recogRef.current = recog;
    try {
      recog.start();
    } catch {
      /* start() throws if called while already running */
    }
  }, []);

  const stopRecognition = useCallback(async () => {
    wantRecogRef.current = false;
    const recog = recogRef.current;
    if (!recog) return;

    // Let any buffered final result land before reading finalRef.
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      recog.onend = finish;
      try {
        recog.stop();
      } catch {
        finish();
      }
      setTimeout(finish, 900);
    });

    recogRef.current = null;
  }, []);

  // ---- public API ---------------------------------------------------------
  const start = useCallback(async () => {
    const stream = await ensureStream();

    chunksRef.current = [];
    finalRef.current = "";
    setFinalText("");
    setInterim("");
    setElapsedSec(0);

    const mime = pickMimeType();
    mimeRef.current = mime;
    const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorderRef.current = recorder;
    // Timeslice so a long answer is flushed incrementally rather than held
    // entirely in one buffer.
    recorder.start(1000);

    startedAtRef.current = Date.now();
    tickRef.current = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 250);

    wantRecogRef.current = true;
    startRecognition();
    startMeter(stream);

    setPhase("recording");
  }, [ensureStream, startRecognition, startMeter]);

  const stop = useCallback(async (): Promise<RecordingResult> => {
    const durationSec = startedAtRef.current
      ? (Date.now() - startedAtRef.current) / 1000
      : 0;

    if (tickRef.current) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }
    stopMeter();

    const recorder = recorderRef.current;
    let blob: Blob | null = null;

    if (recorder && recorder.state !== "inactive") {
      await new Promise<void>((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        recorder.onstop = finish;
        try {
          recorder.stop();
        } catch {
          finish();
        }
        setTimeout(finish, 1500);
      });
    }
    if (chunksRef.current.length > 0) {
      blob = new Blob(chunksRef.current, { type: mimeRef.current || "audio/webm" });
    }
    recorderRef.current = null;

    await stopRecognition();

    setPhase("ready");
    setInterim("");

    return {
      blob,
      mimeType: mimeRef.current || "audio/webm",
      transcript: finalRef.current.trim(),
      durationSec,
    };
  }, [stopMeter, stopRecognition]);

  const release = useCallback(() => {
    wantRecogRef.current = false;
    try {
      recogRef.current?.abort();
    } catch {
      /* noop */
    }
    recogRef.current = null;
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = null;
    stopMeter();
    void audioCtxRef.current?.close().catch(() => undefined);
    audioCtxRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setPhase("idle");
  }, [stopMeter]);

  useEffect(() => release, [release]);

  return {
    phase,
    error,
    /** Finalized words so far this answer. */
    finalText,
    /** Words the engine has not committed yet. */
    interim,
    elapsedSec,
    level,
    speechSupported,
    ensureStream,
    start,
    stop,
    release,
  };
}
