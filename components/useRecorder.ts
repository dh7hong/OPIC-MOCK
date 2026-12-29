"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { getDevice } from "@/lib/device";
import { prepareSessionForMic, setMicRecording, stopAllSpeech } from "@/lib/question-speech";

export interface RecorderOptions {
  /**
   * Run the Web Speech API alongside the recording for an on-screen
   * transcript. Default true. On phones and tablets the recognizer competes
   * with MediaRecorder for the microphone, so callers turn it off there when
   * the server can transcribe the audio instead.
   */
  liveTranscription?: boolean;
  /**
   * Keep the microphone open between answers. Default true. On iOS an open
   * microphone routes all audio to the quiet earpiece, so the question would
   * be barely audible; there the stream is closed after each answer.
   */
  holdStream?: boolean;
  /** BCP-47 language for the live transcript. Default "en-US". */
  lang?: string;
}

/** Keeps a two-minute answer around 1 MB, well under the upload limit. */
const AUDIO_BITS_PER_SECOND = 64_000;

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
export function useRecorder(options: RecorderOptions = {}) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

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
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const speechSupported = typeof window !== "undefined" && getRecognitionCtor() !== null;
  const liveTranscription = speechSupported && options.liveTranscription !== false;

  // ---- permission / stream -------------------------------------------------
  const ensureStream = useCallback(async (): Promise<MediaStream> => {
    const wasPlayback = prepareSessionForMic();
    const existing = streamRef.current;
    // Phones end the track when the app is backgrounded or a call comes in;
    // an ended track records silence, so reopen rather than reuse it. Safari
    // can also cut off a stream that was open while a question played.
    if (
      existing &&
      !wasPlayback &&
      existing.active &&
      existing.getAudioTracks().every((t) => t.readyState === "live")
    ) {
      return existing;
    }
    existing?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;

    if (!navigator.mediaDevices?.getUserMedia) {
      const msg =
        "This browser cannot use the microphone. Open the page over https in Safari, Chrome, or Samsung Internet.";
      setError(msg);
      setPhase("error");
      throw new Error(msg);
    }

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
      sourceRef.current = source;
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
    try {
      sourceRef.current?.disconnect();
    } catch {
      /* already disconnected */
    }
    sourceRef.current = null;
    analyserRef.current = null;
    // A running context keeps the audio session in record mode on iOS.
    if (audioCtxRef.current?.state === "running") {
      void audioCtxRef.current.suspend().catch(() => undefined);
    }
    setLevel(0);
  }, []);

  // ---- recognition --------------------------------------------------------
  const startRecognition = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;

    const recog = new Ctor();
    // Chrome on Android repeats earlier phrases in continuous mode, so there
    // each session takes one phrase and onend starts the next.
    recog.continuous = !getDevice().android;
    recog.interimResults = true;
    recog.lang = optionsRef.current.lang ?? "en-US";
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
    // Anything still being read aloud would end up in the recording.
    stopAllSpeech();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    const stream = await ensureStream();

    if (typeof MediaRecorder === "undefined") {
      const msg =
        "This browser cannot record audio. Update iOS / Android, or use Safari, Chrome, or Samsung Internet.";
      setError(msg);
      setPhase("error");
      throw new Error(msg);
    }

    chunksRef.current = [];
    finalRef.current = "";
    setFinalText("");
    setInterim("");
    setElapsedSec(0);

    const mime = pickMimeType();
    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream, {
        ...(mime ? { mimeType: mime } : {}),
        audioBitsPerSecond: AUDIO_BITS_PER_SECOND,
      });
    } catch {
      // Some engines reject the options object outright; take their defaults.
      recorder = new MediaRecorder(stream);
    }
    // The engine reports what it actually chose, which matters when no
    // preferred type was supported (Safari falls back to audio/mp4).
    mimeRef.current = recorder.mimeType || mime;
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorderRef.current = recorder;
    setMicRecording(true);
    if (getDevice().ios) {
      // Safari's timesliced MP4 fragments do not always concatenate into a
      // valid file, so iOS records in one piece.
      recorder.start();
    } else {
      // Timeslice so a long answer is flushed incrementally rather than held
      // entirely in one buffer.
      recorder.start(1000);
    }

    startedAtRef.current = Date.now();
    tickRef.current = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 250);

    const wantLive = optionsRef.current.liveTranscription !== false;
    wantRecogRef.current = wantLive;
    if (wantLive) startRecognition();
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
        // Phones can take a moment to finalize the file.
        setTimeout(finish, 3000);
      });
    }
    if (chunksRef.current.length > 0) {
      blob = new Blob(chunksRef.current, { type: mimeRef.current || "audio/webm" });
    }
    recorderRef.current = null;

    await stopRecognition();
    setMicRecording(false);

    if (optionsRef.current.holdStream === false) {
      // Closing the microphone hands iOS audio back to the loudspeaker.
      // Safari normally keeps the grant for the life of the page, so the
      // next answer reopens it without a prompt.
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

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
    setMicRecording(false);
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
    /** Whether an on-screen transcript will appear while recording. */
    liveTranscription,
    ensureStream,
    start,
    stop,
    release,
  };
}
