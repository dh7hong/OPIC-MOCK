"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useRecorder } from "./useRecorder";
import { pickAmericanVoice } from "@/lib/voice";

/**
 * The first step of a sitting: set the question volume on a sample question
 * and check that the microphone picks up speech, in English and in Korean.
 * Nothing here is part of the exam or graded.
 */

const SAMPLE_QUESTION =
  "This is a sample question to check your volume. Tell me about the weather where you live today, and what you usually do on a day like this.";

/** Longest a microphone test runs before it stops by itself. */
const TEST_SECONDS = 8;
const TRANSCRIBE_TIMEOUT_MS = 30_000;

export const VOLUME_KEY = "opic-mock:question-volume";

/** The saved question volume (0–1); full volume until one is chosen. */
export function loadQuestionVolume(): number {
  try {
    const v = Number(localStorage.getItem(VOLUME_KEY));
    return localStorage.getItem(VOLUME_KEY) !== null && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1;
  } catch {
    return 1;
  }
}

function saveQuestionVolume(v: number) {
  try {
    localStorage.setItem(VOLUME_KEY, String(v));
  } catch {
    // Private browsing: the volume still applies for this sitting.
  }
}

interface Props {
  volume: number;
  onVolumeChange: (v: number) => void;
  whisperAvailable: boolean | null;
  mobile: boolean;
  ios: boolean;
  onContinue: () => void;
}

export function DeviceCheck({ volume, onVolumeChange, whisperAvailable, mobile, ios, onContinue }: Props) {
  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "0 0 0.35rem" }}>
        Check your speaker and microphone
      </h1>
      <p style={{ margin: "0 0 0.25rem", color: "var(--text-secondary)" }} lang="ko">
        스피커와 마이크 확인
      </p>
      <p style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", maxWidth: "62ch" }}>
        Set the question volume and make sure your microphone works before the exam. Nothing on
        this page is part of the exam or graded. ·{" "}
        <span lang="ko">이 페이지는 시험에 포함되지 않으며 채점되지 않아요.</span>
      </p>

      <SpeakerCheck volume={volume} onVolumeChange={onVolumeChange} ios={ios} />

      <section className="card" style={{ padding: "1.25rem 1.5rem", marginTop: "1rem" }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 650, margin: "0 0 0.25rem" }}>
          2 · Microphone <span style={{ fontWeight: 500, color: "var(--text-secondary)" }} lang="ko">· 마이크</span>
        </h2>
        <p style={{ margin: "0 0 1rem", fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          Press a button, say the sentence shown, and check that the words come back correctly. Test
          the language you will answer in, or both. ·{" "}
          <span lang="ko">버튼을 누르고 문장을 말한 뒤, 제대로 인식되는지 확인하세요.</span>
        </p>
        <div style={{ display: "grid", gap: "0.875rem" }}>
          <MicTest
            language="en"
            buttonLabel="Test in English"
            sayThis="Hello, I'm testing my microphone for the OPIc exam."
            whisperAvailable={whisperAvailable}
            mobile={mobile}
            ios={ios}
          />
          <MicTest
            language="ko"
            buttonLabel="한국어로 테스트"
            sayThis="안녕하세요, 오픽 시험을 위해 마이크를 테스트하고 있어요."
            whisperAvailable={whisperAvailable}
            mobile={mobile}
            ios={ios}
          />
        </div>
      </section>

      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginTop: "1.5rem", flexWrap: "wrap" }}>
        <button type="button" className="btn btn-primary" onClick={onContinue}>
          Continue to the survey · <span lang="ko">설문으로 이동</span>
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function SpeakerCheck({
  volume,
  onVolumeChange,
  ios,
}: {
  volume: number;
  onVolumeChange: (v: number) => void;
  ios: boolean;
}) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (!("speechSynthesis" in window)) setSupported(false);
    // Loads the voice list early so the first play uses the American voice.
    else window.speechSynthesis.getVoices();
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const play = useCallback(
    (vol: number) => {
      if (!("speechSynthesis" in window)) return;
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) synth.cancel();
      if (synth.paused) synth.resume();
      const u = new SpeechSynthesisUtterance(SAMPLE_QUESTION);
      const voice = pickAmericanVoice(synth.getVoices());
      if (voice) u.voice = voice;
      u.lang = "en-US";
      u.rate = 0.95;
      u.volume = vol;
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      setSpeaking(true);
      synth.speak(u);
    },
    [],
  );

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const setVolume = (v: number) => {
    onVolumeChange(v);
    saveQuestionVolume(v);
  };

  return (
    <section className="card" style={{ padding: "1.25rem 1.5rem" }}>
      <h2 style={{ fontSize: "1rem", fontWeight: 650, margin: "0 0 0.25rem" }}>
        1 · Question volume <span style={{ fontWeight: 500, color: "var(--text-secondary)" }} lang="ko">· 질문 음량</span>
      </h2>
      <p style={{ margin: "0 0 1rem", fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
        Play the sample question and adjust the volume until it is clear. You can play it as many
        times as you like; this volume is used for every question in the exam. ·{" "}
        <span lang="ko">예시 질문을 들으며 음량을 맞추세요. 여기서 정한 음량이 시험 질문에 그대로 적용돼요.</span>
      </p>

      <div
        style={{
          padding: "0.75rem 0.875rem",
          borderRadius: 8,
          background: "var(--surface-2)",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          marginBottom: "1rem",
        }}
      >
        <span
          style={{
            display: "block",
            fontSize: "0.6875rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--text-muted)",
            fontWeight: 650,
            marginBottom: "0.2rem",
          }}
        >
          Sample question — not part of the exam · <span lang="ko">예시 질문 (시험 문항 아님)</span>
        </span>
        {SAMPLE_QUESTION}
      </div>

      {!supported ? (
        <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--critical)" }}>
          This browser cannot read questions aloud. Use Chrome, Edge or Safari.
        </p>
      ) : (
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => (speaking ? stop() : play(volume))}
          >
            {speaking ? "Stop" : "▶ Play sample question"}
          </button>
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", fontSize: "0.875rem" }}>
            <span>Volume · <span lang="ko">음량</span></span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={Math.round(volume * 100)}
              onChange={(e) => setVolume(Number(e.target.value) / 100)}
              // Replays at the new level, since a sentence already being
              // spoken cannot change volume part-way.
              onPointerUp={() => speaking && play(volume)}
              onKeyUp={() => speaking && play(volume)}
              style={{ width: 180 }}
              aria-label="Question volume"
            />
            <span className="mono" style={{ minWidth: "3.2em", fontWeight: 650 }}>
              {Math.round(volume * 100)}%
            </span>
          </label>
        </div>
      )}

      {ios && (
        <p style={{ margin: "0.875rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
          On iPhone and iPad the slider has no effect: use the side volume buttons, and turn the
          silent switch off. · <span lang="ko">아이폰과 아이패드에서는 측면 음량 버튼으로 조절하세요.</span>
        </p>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------

type TestState =
  | { kind: "idle" }
  | { kind: "recording" }
  | { kind: "checking" }
  | { kind: "heard"; text: string }
  | { kind: "silent" }
  | { kind: "error"; message: string };

function MicTest({
  language,
  buttonLabel,
  sayThis,
  whisperAvailable,
  mobile,
  ios,
}: {
  language: "en" | "ko";
  buttonLabel: string;
  sayThis: string;
  whisperAvailable: boolean | null;
  mobile: boolean;
  ios: boolean;
}) {
  const recorder = useRecorder({
    // Same rule as the exam: phones rely on the server transcript when there is one.
    liveTranscription: !mobile || whisperAvailable === false,
    holdStream: !ios,
    lang: language === "ko" ? "ko-KR" : "en-US",
  });
  const [state, setState] = useState<TestState>({ kind: "idle" });
  const autoStopRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stoppingRef = useRef(false);

  const finish = useCallback(async () => {
    if (stoppingRef.current) return;
    stoppingRef.current = true;
    if (autoStopRef.current) clearTimeout(autoStopRef.current);
    autoStopRef.current = null;
    setState({ kind: "checking" });

    try {
      const result = await recorder.stop();
      // Free the microphone; the exam opens it again when it starts.
      recorder.release();

      let text = "";
      if (whisperAvailable && result.blob && result.blob.size > 0) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TRANSCRIBE_TIMEOUT_MS);
        try {
          const fd = new FormData();
          const ext = result.blob.type.includes("mp4") ? "mp4" : result.blob.type.includes("ogg") ? "ogg" : "webm";
          fd.append("audio", result.blob, `mic-test.${ext}`);
          fd.append("language", language);
          const res = await fetch("/api/transcribe", { method: "POST", body: fd, signal: controller.signal });
          if (res.ok) text = (((await res.json()) as { text?: string }).text ?? "").trim();
        } catch {
          // Fall back to the browser's live transcript below.
        } finally {
          clearTimeout(timer);
        }
      }
      if (!text) text = result.transcript.trim();

      setState(text ? { kind: "heard", text } : { kind: "silent" });
    } catch (e) {
      setState({ kind: "error", message: e instanceof Error ? e.message : "The microphone test failed." });
    } finally {
      stoppingRef.current = false;
    }
  }, [recorder, whisperAvailable, language]);

  const begin = useCallback(async () => {
    try {
      await recorder.start();
      setState({ kind: "recording" });
      autoStopRef.current = setTimeout(() => void finish(), TEST_SECONDS * 1000);
    } catch (e) {
      setState({
        kind: "error",
        message:
          recorder.error ??
          (e instanceof Error && e.message ? e.message : "Could not open the microphone. Allow microphone access and try again."),
      });
    }
  }, [recorder, finish]);

  useEffect(
    () => () => {
      if (autoStopRef.current) clearTimeout(autoStopRef.current);
    },
    [],
  );

  const ko = language === "ko";
  const recording = state.kind === "recording";
  const secondsLeft = Math.max(0, TEST_SECONDS - recorder.elapsedSec);

  return (
    <div
      lang={ko ? "ko" : "en"}
      style={{ padding: "0.875rem 1rem", borderRadius: 8, border: "1px solid var(--border)" }}
    >
      <div style={{ display: "flex", gap: "0.875rem", alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="button"
          className={recording ? "btn btn-primary" : "btn btn-secondary"}
          disabled={state.kind === "checking" || recorder.phase === "requesting"}
          onClick={() => (recording ? void finish() : void begin())}
        >
          {recording
            ? ko
              ? `■ 멈추기 (${secondsLeft}초)`
              : `■ Stop (${secondsLeft}s)`
            : state.kind === "checking"
              ? ko
                ? "확인하는 중…"
                : "Checking…"
              : state.kind === "idle"
                ? `🎤 ${buttonLabel}`
                : ko
                  ? "🎤 다시 테스트"
                  : "🎤 Test again"}
        </button>
        {recording && <InputLevel level={recorder.level} />}
      </div>

      <p style={{ margin: "0.6rem 0 0", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        {ko ? "이렇게 말해 보세요: " : "Say: "}
        <span style={{ color: "var(--text-primary)", fontWeight: 550 }}>“{sayThis}”</span>
      </p>

      {recording && recorder.liveTranscription && (recorder.finalText || recorder.interim) && (
        <p style={{ margin: "0.5rem 0 0", fontSize: "0.875rem", color: "var(--text-muted)" }}>
          {recorder.finalText} {recorder.interim}
        </p>
      )}

      {state.kind === "heard" && (
        <p style={{ margin: "0.6rem 0 0", fontSize: "0.875rem", color: "var(--success-text)" }}>
          ✓ {ko ? "마이크가 잘 작동해요. 인식된 내용: " : "Your microphone works. We heard: "}
          <span style={{ color: "var(--text-primary)" }}>“{state.text}”</span>
        </p>
      )}
      {state.kind === "silent" && (
        <p style={{ margin: "0.6rem 0 0", fontSize: "0.875rem", color: "var(--warning)" }}>
          {ko
            ? "말소리가 인식되지 않았어요. 마이크에 더 가까이 대고 또렷하게 말한 뒤 다시 테스트하세요. 다른 마이크가 선택되어 있지 않은지도 확인하세요."
            : "No speech was recognized. Move closer to the microphone, speak clearly and test again. Also check that the right microphone is selected."}
        </p>
      )}
      {state.kind === "error" && (
        <p style={{ margin: "0.6rem 0 0", fontSize: "0.875rem", color: "var(--critical)" }}>{state.message}</p>
      )}
    </div>
  );
}

function InputLevel({ level }: { level: number }) {
  const bars = 16;
  const lit = Math.round(level * bars);
  return (
    <span
      style={{ display: "inline-flex", gap: 2, alignItems: "flex-end", height: 22 }}
      role="img"
      aria-label="Microphone input level"
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          style={{
            width: 4,
            height: 6 + (i / bars) * 16,
            borderRadius: 2,
            background: i < lit ? "var(--seq-450)" : "var(--grid)",
          }}
        />
      ))}
    </span>
  );
}
