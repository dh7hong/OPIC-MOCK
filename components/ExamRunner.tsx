"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { SurveyForm } from "./SurveyForm";
import { LevelPicker } from "./LevelPicker";
import { PrepProgress } from "./PrepProgress";
import { loadQuestionVolume, preloadQuestionAudio } from "@/lib/question-speech";
import { QuestionAudio, MAX_PLAYS } from "./QuestionAudio";
import { Timer, formatClock } from "./Timer";
import { useRecorder } from "./useRecorder";
import {
  EXAM_QUESTION_COUNT,
  EXAM_TIME_LIMIT_SEC,
  TYPE_LABEL,
  type ExamQuestion,
} from "@/lib/questions";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { DIFFICULTY_INFO, FIRST_PART_COUNT, type Difficulty } from "@/lib/levels";
import { EMPTY_SURVEY, buildSurveyForm, type Survey, type SurveyItem } from "@/lib/survey";
import { PRACTICE_BLURB_KO, PRACTICE_SAMPLES } from "@/lib/practice-levels";
import { PRACTICE_TIME_LIMIT_SEC, type PracticeType } from "@/lib/practice";
import { setExamActive } from "@/lib/nav-guard";
import type {
  AnswerLanguage,
  AnswerSubmission,
  EvaluateResponse,
  TranscriptSource,
} from "@/lib/types";

/**
 * survey → level (first difficulty choice) → briefing → exam (questions 1–6)
 * → level2 (second choice; the clock is paused) → exam (7–15) → submitting.
 */
type Stage = "survey" | "level" | "briefing" | "exam" | "level2" | "submitting";

/** Which survey questions the last sitting asked, so the next one differs. */
const LAST_SURVEY_KEY = "opic-mock:last-survey-questions";

/** Rough grading time, for the progress bar. Korean sittings are translated first. */
const EXPECTED_GRADING_SEC = { en: 100, ko: 160 } as const;
const EXPECTED_PRACTICE_GRADING_SEC = 50;

/** Longest the examinee waits on one answer's transcription before moving on is allowed. */
const TRANSCRIBE_TIMEOUT_MS = 90_000;

interface AnswerState {
  playCount: number;
  durationSec: number;
  webSpeech: string;
  /** Size of the recorded audio, for spotting a dead microphone. */
  audioBytes: number;
  recorded: boolean;
  skipped: boolean;
  /** Server transcription of this answer, shown as soon as it is ready. */
  transcriptStatus: "idle" | "pending" | "done" | "failed";
  transcript: string;
  transcriptError: string;
}

const BLANK: AnswerState = {
  playCount: 0,
  durationSec: 0,
  webSpeech: "",
  audioBytes: 0,
  recorded: false,
  skipped: false,
  transcriptStatus: "idle",
  transcript: "",
  transcriptError: "",
};

/**
 * Keeps the screen on while `active`. A phone that locks mid-answer cuts the
 * microphone off, and the user may not touch the screen for two minutes.
 */
function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    const acquire = async () => {
      try {
        const s = await navigator.wakeLock.request("screen");
        if (cancelled) void s.release();
        else sentinel = s;
      } catch {
        /* denied or unsupported (e.g. low battery mode); not fatal */
      }
    };
    // The lock is dropped whenever the page is hidden; take it back on return.
    const onVisible = () => {
      if (document.visibilityState === "visible") void acquire();
    };

    void acquire();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      void sentinel?.release().catch(() => undefined);
    };
  }, [active]);
}

function audioExtension(mime: string): string {
  if (mime.includes("mp4") || mime.includes("aac")) return "mp4";
  if (mime.includes("ogg")) return "ogg";
  return "webm";
}

/** "Student Name - Dec 23, 2026, 2:05 PM", the default label for an attempt. */
function attemptLabel(studentName: string, at: Date, practiceLabel?: string): string {
  const when = at.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return [studentName.trim(), practiceLabel ? `${practiceLabel} practice` : "", when]
    .filter(Boolean)
    .join(" - ");
}

export function ExamRunner({
  answerLanguage = "en",
  studentName = "",
  practice,
}: {
  answerLanguage?: AnswerLanguage;
  /** From the profile page; starts the attempt's label. */
  studentName?: string;
  /**
   * A practice-by-type drill: no survey and no second level choice, five
   * questions of one type, a 15-minute clock. Always answered in English.
   */
  practice?: PracticeType;
}) {
  const korean = answerLanguage === "ko" && !practice;
  const timeLimitSec = practice ? PRACTICE_TIME_LIMIT_SEC : EXAM_TIME_LIMIT_SEC;
  const router = useRouter();

  // Detected after mount so server and client render the same markup.
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisperAvailable, setWhisperAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    setDevice(getDevice());
    fetch("/api/transcribe")
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((d: { available?: boolean }) => setWhisperAvailable(Boolean(d.available)))
      .catch(() => setWhisperAvailable(false));
  }, []);

  const recorder = useRecorder({
    // On phones the live recognizer fights MediaRecorder for the microphone;
    // drop it whenever the server can transcribe the audio instead.
    liveTranscription: !device.mobile || whisperAvailable === false,
    holdStream: !device.ios,
    lang: korean ? "ko-KR" : "en-US",
  });

  const [stage, setStage] = useState<Stage>(practice ? "level" : "survey");
  // Question volume, chosen on the check after signing in and remembered.
  const [volume, setVolume] = useState(1);
  useEffect(() => setVolume(loadQuestionVolume()), []);
  const [survey, setSurvey] = useState<Survey>(EMPTY_SURVEY);
  // A new survey form for every sitting. Built after mount: it is random, so
  // building it during server rendering would not match the browser.
  const [surveyForm, setSurveyForm] = useState<SurveyItem[] | null>(null);
  useEffect(() => {
    let avoid: string[] = [];
    try {
      avoid = JSON.parse(localStorage.getItem(LAST_SURVEY_KEY) ?? "[]");
      if (!Array.isArray(avoid)) avoid = [];
    } catch {
      avoid = [];
    }
    const form = buildSurveyForm(Math.random, avoid);
    setSurveyForm(form);
    try {
      localStorage.setItem(LAST_SURVEY_KEY, JSON.stringify(form.map((f) => f.key)));
    } catch {
      // Private browsing: the next form just may repeat some questions.
    }
  }, []);
  const [examinee, setExaminee] = useState("");
  // The label is filled in on the "Before you begin" page as the student's
  // name and the date and time; it can still be edited there.
  const labelledRef = useRef(false);
  useEffect(() => {
    if (stage !== "briefing" || labelledRef.current) return;
    labelledRef.current = true;
    setExaminee((cur) => cur || attemptLabel(studentName, new Date(), practice?.label));
  }, [stage, studentName, practice]);
  const [revealText, setRevealText] = useState(false);
  // Answering stays locked while the prompt is being read aloud.
  const [promptSpeaking, setPromptSpeaking] = useState(false);

  // Difficulty chosen before question 1, and again before question 7.
  const [level1, setLevel1] = useState<Difficulty | null>(null);
  const [level2, setLevel2] = useState<Difficulty | null>(null);
  // Draws the topic form, so questions 7–15 continue the form 1–6 began.
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  // When the clock was paused for the second level choice.
  const pausedAtRef = useRef(0);

  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  // Fetch every question's audio as soon as the set is ready, so no Play
  // press waits on the speech service.
  useEffect(() => {
    questions.forEach((q) => preloadQuestionAudio(q.text));
  }, [questions]);
  const [answers, setAnswers] = useState<AnswerState[]>([]);
  const [idx, setIdx] = useState(0);
  const [deadline, setDeadline] = useState(0);

  // Fresh, never-seen-before questions are prepared on the server ahead of
  // need: questions 1–6 while the examinee reads the briefing, and 7–15 (at
  // the first level, the likeliest second choice) while they answer 5 and 6.
  const prepRef = useRef(new Map<string, Promise<ExamQuestion[]>>());
  const [preparing, setPreparing] = useState(false);
  const [prepError, setPrepError] = useState<string | null>(null);
  /** When the request now being waited on started (it may have begun in the background). */
  const prepStartedRef = useRef(new WeakMap<Promise<ExamQuestion[]>, number>());
  const [prepStartedAt, setPrepStartedAt] = useState<number | null>(null);
  const [prepDone, setPrepDone] = useState(false);

  /** Waits for a set of questions while the progress bar runs, ending at 100%. */
  const awaitQuestions = useCallback(async (promise: Promise<ExamQuestion[]>) => {
    setPrepError(null);
    setPrepDone(false);
    setPrepStartedAt(prepStartedRef.current.get(promise) ?? Date.now());
    setPreparing(true);
    try {
      const built = await promise;
      setPrepDone(true);
      await new Promise((r) => setTimeout(r, 400)); // let 100% show
      return built;
    } finally {
      setPreparing(false);
    }
  }, []);

  const requestQuestions = useCallback(
    (s: Survey, part: 1 | 2, level: Difficulty): Promise<ExamQuestion[]> => {
    const key = JSON.stringify({ s, part, level, seed });
    const existing = prepRef.current.get(key);
    if (existing) return existing;
    const promise = (async () => {
      const res = await fetch(practice ? "/api/practice/questions" : "/api/exam/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          practice ? { type: practice.slug, level, seed } : { survey: s, part, level, seed },
        ),
      });
      const data = (await res.json().catch(() => ({}))) as {
        questions?: ExamQuestion[];
        error?: string;
      };
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error(data.error || `Could not prepare your questions (${res.status}).`);
      }
      return data.questions;
    })();
    prepStartedRef.current.set(promise, Date.now());
    // A failed attempt must not be reused; the next request starts over.
    promise.catch(() => {
      if (prepRef.current.get(key) === promise) prepRef.current.delete(key);
    });
    prepRef.current.set(key, promise);
    return promise;
    },
    [seed, practice],
  );

  useEffect(() => {
    if (stage === "briefing" && level1) requestQuestions(survey, 1, level1).catch(() => undefined);
  }, [stage, survey, level1, requestQuestions]);

  const [submitNote, setSubmitNote] = useState("");
  // For the progress bar: when grading began, and whether the report is ready.
  const [gradingStartedAt, setGradingStartedAt] = useState<number | null>(null);
  const [submitDone, setSubmitDone] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const transcriptionsRef = useRef(
    new Map<number, Promise<{ text: string; source: TranscriptSource }>>(),
  );
  const [pendingTranscriptions, setPendingTranscriptions] = useState(0);
  const submittingRef = useRef(false);

  const current = questions[idx];
  const currentAnswer = answers[idx] ?? BLANK;

  useWakeLock(stage === "exam" || stage === "level2" || stage === "submitting");

  // ---- warn before leaving mid-exam ---------------------------------------
  useEffect(() => {
    if (stage !== "exam" && stage !== "level2") return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    setExamActive(true);
    return () => {
      window.removeEventListener("beforeunload", handler);
      setExamActive(false);
    };
  }, [stage]);

  const patchAnswer = useCallback(
    (index: number, patch: Partial<AnswerState>) =>
      setAnswers((prev) => prev.map((a, i) => (i === index ? { ...a, ...patch } : a))),
    [],
  );

  // ---- transcription ------------------------------------------------------
  // Each answer is sent for transcription the moment it is recorded, and the
  // text (or the reason it failed) is shown under the answer straight away.
  const blobsRef = useRef(new Map<number, Blob>());
  /** Bumped per question on every new attempt, so a stale reply is ignored. */
  const attemptRef = useRef(new Map<number, number>());

  const queueTranscription = useCallback(
    (index: number, blob: Blob | null, fallback: string) => {
      const attempt = (attemptRef.current.get(index) ?? 0) + 1;
      attemptRef.current.set(index, attempt);
      const isCurrent = () => attemptRef.current.get(index) === attempt;

      const fallbackResult = {
        text: fallback,
        source: (fallback ? "webspeech" : "none") as TranscriptSource,
      };
      const settleWithoutServer = (error: string) => {
        if (!isCurrent()) return;
        patchAnswer(
          index,
          fallback
            ? { transcriptStatus: "done", transcript: fallback, transcriptError: "" }
            : { transcriptStatus: "failed", transcript: "", transcriptError: error },
        );
      };

      // Under ~2 KB there is effectively no speech in the buffer.
      if (!blob || blob.size < 2048) {
        blobsRef.current.delete(index);
        transcriptionsRef.current.set(index, Promise.resolve(fallbackResult));
        settleWithoutServer(
          "No audio reached the app. Check that the microphone is allowed and record the answer again.",
        );
        return;
      }

      blobsRef.current.set(index, blob);
      patchAnswer(index, { transcriptStatus: "pending", transcriptError: "" });
      setPendingTranscriptions((n) => n + 1);

      const promise = (async () => {
        // The examinee cannot move on while this is pending, so a request
        // that stalls must give up rather than hold them while the clock runs.
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TRANSCRIBE_TIMEOUT_MS);
        try {
          const fd = new FormData();
          fd.append("audio", blob, `answer-${index + 1}.${audioExtension(blob.type)}`);
          fd.append("language", answerLanguage);
          const res = await fetch("/api/transcribe", {
            method: "POST",
            body: fd,
            signal: controller.signal,
          });
          if (!res.ok) throw new Error(`The transcription request failed (error ${res.status}).`);
          const data = (await res.json()) as { text?: string; reason?: string };
          const text = (data.text ?? "").trim();
          if (!text) {
            throw new Error(
              data.reason ??
                "No words were recognized in the recording. Speak closer to the microphone and record again.",
            );
          }
          if (isCurrent()) {
            patchAnswer(index, { transcriptStatus: "done", transcript: text, transcriptError: "" });
          }
          return { text, source: "whisper" as TranscriptSource };
        } catch (e) {
          settleWithoutServer(
            controller.signal.aborted
              ? "Transcription took too long. Try again, or carry on — it is retried when the exam is submitted."
              : e instanceof Error && e.message
                ? e.message
                : "The transcription service could not be reached.",
          );
          return fallbackResult;
        } finally {
          clearTimeout(timer);
          setPendingTranscriptions((n) => Math.max(0, n - 1));
        }
      })();

      transcriptionsRef.current.set(index, promise);
    },
    [patchAnswer, answerLanguage],
  );

  const retryTranscription = useCallback(
    (index: number, fallback: string) => {
      const blob = blobsRef.current.get(index);
      if (blob) queueTranscription(index, blob, fallback);
    },
    [queueTranscription],
  );

  // ---- submission ---------------------------------------------------------
  const submit = useCallback(
    async (reason: "finished" | "expired") => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setStage("submitting");
      setSubmitError(null);
      setGradingStartedAt(null);
      setSubmitDone(false);

      let liveAnswers = answers;

      // If the clock ran out mid-answer, capture what was said before leaving.
      if (recorder.phase === "recording") {
        setSubmitNote("Stopping the recording…");
        try {
          const result = await recorder.stop();
          liveAnswers = answers.map((a, i) =>
            i === idx
              ? {
                  ...a,
                  recorded: true,
                  durationSec: result.durationSec,
                  webSpeech: result.transcript,
                  audioBytes: result.blob?.size ?? 0,
                }
              : a,
          );
          setAnswers(liveAnswers);
          queueTranscription(idx, result.blob, result.transcript);
        } catch {
          /* fall through with whatever was already stored */
        }
      }

      recorder.release();

      // One more attempt for any answer whose transcription failed earlier.
      liveAnswers.forEach((a, i) => {
        if (a.transcriptStatus === "failed") retryTranscription(i, a.webSpeech);
      });

      setSubmitNote("Transcribing your answers…");
      const submissions: AnswerSubmission[] = await Promise.all(
        questions.map(async (q, i) => {
          const state = liveAnswers[i] ?? BLANK;
          const resolved = await (transcriptionsRef.current.get(i) ??
            Promise.resolve({ text: "", source: "none" as TranscriptSource }));
          return {
            index: i,
            questionId: q.id,
            questionType: q.type,
            questionText: q.text,
            topic: q.topic,
            topicLabel: q.topicLabel,
            transcript: resolved.text,
            transcriptSource: resolved.source,
            playCount: state.playCount,
            durationSec: Math.round(state.durationSec),
            skipped: !state.recorded || resolved.text.trim().length === 0,
          };
        }),
      );

      setSubmitNote(
        korean
          ? "Translating your Korean answers into English, then grading — this takes a minute or two…"
          : `Grading — a certified-rater pass over all ${submissions.length} answers takes a minute or two…`,
      );
      setGradingStartedAt(Date.now());

      try {
        const res = await fetch("/api/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            examinee: examinee.trim() || undefined,
            answerLanguage: korean ? "ko" : "en",
            practiceType: practice?.slug,
            difficulty: level1 ? { start: level1, final: level2 ?? level1 } : undefined,
            survey,
            timeUsedSec:
              reason === "expired"
                ? timeLimitSec
                : Math.min(
                    timeLimitSec,
                    timeLimitSec - Math.max(0, Math.round((deadline - Date.now()) / 1000)),
                  ),
            answers: submissions,
          }),
        });

        if (!res.ok) {
          const body = await res.text();
          throw new Error(body || `Request failed with ${res.status}`);
        }

        const data = (await res.json()) as EvaluateResponse;
        setSubmitDone(true);
        setSubmitNote("Your report is ready — opening it…");
        // Let the bar be seen reaching 100% before the page changes.
        await new Promise((r) => setTimeout(r, 600));
        router.push(`/results/${data.sessionId}`);
      } catch (e) {
        submittingRef.current = false;
        setSubmitError(
          e instanceof Error ? e.message : "Something went wrong while saving your results.",
        );
      }
    },
    [
      answers,
      recorder,
      idx,
      questions,
      examinee,
      survey,
      level1,
      level2,
      deadline,
      router,
      queueTranscription,
      retryTranscription,
      korean,
      practice,
      timeLimitSec,
    ],
  );

  const submitRef = useRef(submit);
  submitRef.current = submit;
  const handleExpire = useCallback(() => {
    void submitRef.current("expired");
  }, []);

  // ---- exam actions -------------------------------------------------------
  const beginExam = useCallback(async () => {
    if (!level1) return;
    try {
      await recorder.ensureStream();
    } catch {
      return; // the hook surfaces the error
    }
    // This only asks for permission on iOS: an open microphone would silence
    // the first question. Each answer reopens it.
    if (device.ios) recorder.release();
    let built: ExamQuestion[];
    try {
      built = await awaitQuestions(requestQuestions(survey, 1, level1));
    } catch (e) {
      setPrepError(e instanceof Error ? e.message : "Could not prepare your questions.");
      return;
    }
    setLevel2(null);
    setQuestions(built);
    setAnswers(built.map(() => ({ ...BLANK })));
    setIdx(0);
    transcriptionsRef.current = new Map();
    blobsRef.current = new Map();
    attemptRef.current = new Map();
    setDeadline(Date.now() + timeLimitSec * 1000);
    setStage("exam");
  }, [recorder, device.ios, survey, level1, requestQuestions, awaitQuestions, timeLimitSec]);

  // Questions 7–15 at the first level are prepared during questions 5–6, so
  // keeping the same level needs no wait.
  useEffect(() => {
    if (practice) return;
    if (stage === "exam" && level1 && questions.length === FIRST_PART_COUNT && idx >= FIRST_PART_COUNT - 2) {
      requestQuestions(survey, 2, level1).catch(() => undefined);
    }
  }, [stage, idx, questions.length, survey, level1, requestQuestions, practice]);

  /** Second level chosen: fetch questions 7–15 and restart the clock. */
  const continueExam = useCallback(async () => {
    if (!level2) return;
    let built: ExamQuestion[];
    try {
      built = await awaitQuestions(requestQuestions(survey, 2, level2));
    } catch (e) {
      setPrepError(e instanceof Error ? e.message : "Could not prepare your questions.");
      return;
    }
    // The choice and the wait for questions do not count against the clock.
    const pausedFor = Date.now() - pausedAtRef.current;
    setDeadline((d) => d + pausedFor);
    setQuestions((prev) => [...prev.slice(0, FIRST_PART_COUNT), ...built]);
    setAnswers((prev) => [...prev.slice(0, FIRST_PART_COUNT), ...built.map(() => ({ ...BLANK }))]);
    setIdx(FIRST_PART_COUNT);
    setStage("exam");
  }, [level2, survey, requestQuestions]);

  const handlePlay = useCallback(() => {
    patchAnswer(idx, { playCount: Math.min(MAX_PLAYS, currentAnswer.playCount + 1) });
  }, [idx, currentAnswer.playCount]);

  const startAnswer = useCallback(async () => {
    try {
      await recorder.start();
    } catch {
      /* the hook surfaces the error */
    }
  }, [recorder]);

  const stopAnswer = useCallback(async () => {
    const result = await recorder.stop();
    patchAnswer(idx, {
      recorded: true,
      durationSec: result.durationSec,
      webSpeech: result.transcript,
      audioBytes: result.blob?.size ?? 0,
    });
    queueTranscription(idx, result.blob, result.transcript);
  }, [recorder, idx, queueTranscription]);

  const retryAnswer = useCallback(() => {
    transcriptionsRef.current.delete(idx);
    blobsRef.current.delete(idx);
    // Invalidate any transcription still in flight for the discarded take.
    attemptRef.current.set(idx, (attemptRef.current.get(idx) ?? 0) + 1);
    patchAnswer(idx, {
      recorded: false,
      durationSec: 0,
      webSpeech: "",
      audioBytes: 0,
      transcriptStatus: "idle",
      transcript: "",
      transcriptError: "",
    });
  }, [idx, patchAnswer]);

  const advance = useCallback(() => {
    // After question 6, choose the difficulty again before question 7.
    if (!practice && idx + 1 === FIRST_PART_COUNT && questions.length <= FIRST_PART_COUNT) {
      pausedAtRef.current = Date.now();
      setPrepError(null);
      setLevel2((l) => l ?? level1);
      setStage("level2");
      return;
    }
    if (idx + 1 >= questions.length) {
      void submit("finished");
      return;
    }
    setIdx(idx + 1);
  }, [idx, questions.length, submit, level1, practice]);

  const skipQuestion = useCallback(() => {
    patchAnswer(idx, { skipped: true, recorded: false });
    transcriptionsRef.current.set(idx, Promise.resolve({ text: "", source: "none" }));
    advance();
  }, [idx, advance]);

  // =========================================================================
  if (stage === "survey") {
    return (
      <Shell>
        <ModeBanner korean={korean} />
        {surveyForm ? (
          <SurveyForm
            form={surveyForm}
            value={survey}
            onChange={setSurvey}
            onContinue={() => setStage("level")}
          />
        ) : (
          <p style={{ color: "var(--text-muted)" }}>Preparing your survey… · 설문을 준비하고 있어요…</p>
        )}
      </Shell>
    );
  }

  if (stage === "level") {
    return (
      <Shell>
        {practice && <PracticeBanner practice={practice} />}
        <LevelPicker
          heading="Choose your difficulty"
          intro={
            practice ? (
              <>
                <p style={{ margin: "0 0 0.5rem" }}>
                  As in the real OPIc, pick one of six levels. Play each sample question to hear how
                  hard that level is. The samples and all five questions are {practice.label} questions;
                  the level changes only how hard they are, and it sets the highest grade this practice can award.
                </p>
                <p style={{ margin: 0 }}>
                  실제 OPIc처럼 1~6단계 중 하나를 고르세요. 다섯 문제 모두 이 난이도로 나오고,
                  받을 수 있는 최고 등급도 이 선택으로 정해져요.
                </p>
              </>
            ) : (
            <>
              <p style={{ margin: "0 0 0.5rem" }}>
                As in the real OPIc, pick one of six levels. Play each sample question to hear how
                hard that level is, then choose the one that fits you. This level sets questions
                1–6; you will choose again before question 7.
              </p>
              <p style={{ margin: 0 }}>
                실제 OPIc처럼 1~6단계 중 하나를 고르세요. 샘플 질문을 들어 보고 자신에게 맞는
                난이도를 선택하면 돼요. 7번 문제 전에 한 번 더 고를 수 있어요.
              </p>
            </>
            )
          }
          value={level1}
          onChange={setLevel1}
          onConfirm={() => setStage("briefing")}
          confirmLabel="Continue"
          onBack={practice ? () => router.push("/practice") : () => setStage("survey")}
          backLabel={practice ? "Choose another type" : "Back to survey"}
          samples={practice ? PRACTICE_SAMPLES[practice.slug] : undefined}
          blurbsKo={practice ? PRACTICE_BLURB_KO : undefined}
          volume={volume}
        />
      </Shell>
    );
  }

  if (stage === "level2") {
    return (
      <Shell>
        <LevelPicker
          heading="Choose your difficulty again"
          intro={
            <>
              <p style={{ margin: "0 0 0.5rem" }}>
                You have finished question {FIRST_PART_COUNT}. Choose the difficulty for questions{" "}
                {FIRST_PART_COUNT + 1}–{EXAM_QUESTION_COUNT}. This choice also sets the highest
                grade this sitting can award. The clock is paused while you choose.
              </p>
              <p style={{ margin: 0 }}>
                {FIRST_PART_COUNT}번까지 끝났어요. {FIRST_PART_COUNT + 1}~{EXAM_QUESTION_COUNT}번의
                난이도를 다시 고르세요. 이 선택이 받을 수 있는 최고 등급을 정해요. 고르는 동안
                시계는 멈춰 있어요.
              </p>
            </>
          }
          value={level2}
          onChange={setLevel2}
          onConfirm={continueExam}
          confirmLabel={`Continue to question ${FIRST_PART_COUNT + 1}`}
          busy={preparing ? "Preparing your next questions…" : null}
          progress={
            preparing && prepStartedAt !== null ? (
              <PrepProgress startedAt={prepStartedAt} done={prepDone} label="Preparing your next questions" />
            ) : null
          }
          error={prepError}
          volume={volume}
        />
      </Shell>
    );
  }

  if (stage === "briefing") {
    return (
      <Shell>
        {practice ? <PracticeBanner practice={practice} /> : <ModeBanner korean={korean} />}
        <Briefing
          practice={practice}
          level={level1 ?? 6}
          examinee={examinee}
          setExaminee={setExaminee}
          revealText={revealText}
          setRevealText={setRevealText}
          onBack={() => setStage("level")}
          onStart={beginExam}
          preparing={preparing}
          prepProgress={
            preparing && prepStartedAt !== null ? (
              <PrepProgress startedAt={prepStartedAt} done={prepDone} />
            ) : null
          }
          prepError={prepError}
          recorderPhase={recorder.phase}
          recorderError={recorder.error}
          liveTranscription={recorder.liveTranscription}
          whisperAvailable={whisperAvailable}
          mobile={device.mobile}
        />
      </Shell>
    );
  }

  if (stage === "submitting") {
    return (
      <Shell>
        <Submitting
          note={submitNote}
          error={submitError}
          pending={pendingTranscriptions}
          gradingStartedAt={gradingStartedAt}
          expectedGradingSec={practice ? EXPECTED_PRACTICE_GRADING_SEC : EXPECTED_GRADING_SEC[korean ? "ko" : "en"]}
          done={submitDone}
          onRetry={() => {
            submittingRef.current = false;
            void submit("finished");
          }}
        />
      </Shell>
    );
  }

  // ---- exam ---------------------------------------------------------------
  const recording = recorder.phase === "recording";
  const answered = currentAnswer.recorded;
  // Moving on is blocked until this answer's transcript has come back (or failed).
  const transcribingCurrent = currentAnswer.transcriptStatus === "pending";
  const canRecord = currentAnswer.playCount > 0 && !answered && !promptSpeaking;
  const liveText = [recorder.finalText, recorder.interim].filter(Boolean).join(" ");
  // With no live transcript (the norm on phones) an empty one says nothing
  // about the microphone, so judge by length and audio size instead.
  const weakCapture =
    answered &&
    currentAnswer.transcriptStatus !== "pending" &&
    !(currentAnswer.transcriptStatus === "done" && currentAnswer.transcript.split(/\s+/).length >= (korean ? 5 : 8)) &&
    (currentAnswer.durationSec < 5 ||
      currentAnswer.audioBytes < 2048 ||
      (recorder.liveTranscription && currentAnswer.webSpeech.trim().length === 0));

  return (
    <Shell wide>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1.5rem",
          marginBottom: "1.25rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "0.6875rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: "var(--text-muted)",
            }}
          >
            {practice ? `${practice.label} practice · ` : ""}Question {idx + 1} of{" "}
            {practice ? questions.length : EXAM_QUESTION_COUNT} · Difficulty{" "}
            {(practice || idx < FIRST_PART_COUNT ? level1 : level2) ?? 6} of 6
          </div>
          <div style={{ fontSize: "1.0625rem", fontWeight: 600, marginTop: 2 }}>
            {current?.topicLabel}
          </div>
          <div style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
            {current ? TYPE_LABEL[current.type] : ""} · aim for about{" "}
            {current ? Math.round(current.targetSec) : 0} seconds
          </div>
        </div>

        <Timer deadline={deadline} totalSec={timeLimitSec} onExpire={handleExpire} />
      </div>

      <ProgressDots count={practice ? questions.length : EXAM_QUESTION_COUNT} current={idx} answers={answers} />

      <section className="card" style={{ padding: "1.5rem", marginTop: "1.25rem" }}>
        <h2
          style={{
            fontSize: "0.6875rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--text-muted)",
            margin: "0 0 0.875rem",
            fontWeight: 600,
          }}
        >
          Listen to the question
        </h2>

        {current && (
          <QuestionAudio
            questionId={current.id}
            text={current.text}
            playCount={currentAnswer.playCount}
            onPlay={handlePlay}
            disabled={recording}
            onSpeakingChange={setPromptSpeaking}
            volume={volume}
          />
        )}

        {revealText ? (
          <p
            style={{
              marginTop: "1.125rem",
              marginBottom: 0,
              padding: "0.875rem 1rem",
              background: "var(--surface-2)",
              borderRadius: 8,
              fontSize: "0.9375rem",
              lineHeight: 1.6,
            }}
          >
            {current?.text}
          </p>
        ) : (
          <p
            style={{
              marginTop: "1.125rem",
              marginBottom: 0,
              fontSize: "0.8125rem",
              color: "var(--text-muted)",
            }}
          >
            The prompt text is hidden, as it is in the real exam. You get{" "}
            {MAX_PLAYS} plays and no more.
          </p>
        )}
      </section>

      <section className="card" style={{ padding: "1.5rem", marginTop: "1rem" }}>
        <h2
          style={{
            fontSize: "0.6875rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--text-muted)",
            margin: "0 0 0.875rem",
            fontWeight: 600,
          }}
        >
          Your answer
        </h2>

        {recorder.error && (
          <p
            style={{
              margin: "0 0 1rem",
              padding: "0.75rem 0.875rem",
              borderRadius: 8,
              background: "color-mix(in srgb, var(--critical) 10%, transparent)",
              color: "var(--critical)",
              fontSize: "0.875rem",
            }}
          >
            {recorder.error}
          </p>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          {!recording && !answered && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={startAnswer}
              disabled={!canRecord}
            >
              <MicIcon /> Start answering
            </button>
          )}

          {recording && (
            <>
              <button type="button" className="btn btn-danger" onClick={stopAnswer}>
                <StopIcon /> Done answering
              </button>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <span className="rec-dot" aria-hidden />
                <span className="mono" style={{ fontWeight: 600 }}>
                  {formatClock(recorder.elapsedSec)}
                </span>
              </span>
              <LevelMeter level={recorder.level} />
            </>
          )}

          {answered && (
            <>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  color: "var(--success-text)",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                }}
              >
                <CheckIcon /> Answer captured ·{" "}
                <span className="mono">{formatClock(currentAnswer.durationSec)}</span>
              </span>
              {weakCapture && (
                <button type="button" className="btn btn-secondary" onClick={retryAnswer}>
                  Retry this answer
                </button>
              )}
            </>
          )}

          {!canRecord && !recording && !answered && (
            <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
              {promptSpeaking
                ? "You can answer when the question finishes playing."
                : "Play the question first."}
            </span>
          )}
        </div>

        {(recording || answered) && (
          <div
            style={{
              marginTop: "1.125rem",
              padding: "0.875rem 1rem",
              background: "var(--surface-2)",
              borderRadius: 8,
              minHeight: 76,
              fontSize: "0.9375rem",
              lineHeight: 1.6,
              color: "var(--text-primary)",
            }}
            aria-live="polite"
          >
            {recording ? (
              liveText ? (
                <>
                  {recorder.finalText}
                  {recorder.interim && (
                    <span style={{ color: "var(--text-muted)" }}> {recorder.interim}</span>
                  )}
                </>
              ) : (
                <span style={{ color: "var(--text-muted)" }}>
                  {recorder.liveTranscription
                    ? korean
                      ? "Listening — answer in Korean and your words will appear here."
                      : "Listening — start speaking and your words will appear here."
                    : korean
                      ? "Recording — answer in Korean now. Your words will appear here a few seconds after you tap Done."
                      : "Recording — speak now. Your words will appear here a few seconds after you tap Done."}
                </span>
              )
            ) : (
              <AnswerTranscript
                answer={currentAnswer}
                onRetry={() => retryTranscription(idx, currentAnswer.webSpeech)}
              />
            )}
          </div>
        )}

        {weakCapture && (
          <p style={{ margin: "0.75rem 0 0", fontSize: "0.8125rem", color: "var(--warning)" }}>
            That answer came out very short. If the microphone failed, retry it now — otherwise
            carry on.
          </p>
        )}
      </section>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          marginTop: "1.25rem",
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          className="btn btn-ghost"
          onClick={skipQuestion}
          disabled={recording || transcribingCurrent}
        >
          Skip this question
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
          {transcribingCurrent ? (
            <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
              You can continue once your answer is transcribed.
            </span>
          ) : pendingTranscriptions > 0 && (
            <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
              Transcribing {pendingTranscriptions} answer{pendingTranscriptions > 1 ? "s" : ""} in
              the background
            </span>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={advance}
            disabled={recording || !answered || transcribingCurrent}
          >
            {idx + 1 >= (practice ? questions.length : EXAM_QUESTION_COUNT)
              ? practice
                ? "Finish and grade practice"
                : "Finish and grade exam"
              : "Next question"}
          </button>
        </div>
      </div>

      <p
        style={{
          marginTop: "1rem",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
          textAlign: "center",
        }}
      >
        Questions move forward only, as in the real exam. The sitting ends automatically when the
        clock reaches zero.
      </p>
    </Shell>
  );
}

// ---------------------------------------------------------------------------
// Sub-views
// ---------------------------------------------------------------------------

/** Says which exam this is, and links to the other one. */
function ModeBanner({ korean }: { korean: boolean }) {
  if (!korean) {
    return (
      <p style={{ margin: "0 0 1.25rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        Prefer to answer in Korean?{" "}
        <a href="/exam/korean" style={{ color: "var(--seq-550)", fontWeight: 600 }}>
          Take the Korean-answer exam
        </a>{" "}
        — a separate practice test.
      </p>
    );
  }
  return (
    <div
      className="card"
      style={{
        padding: "1rem 1.25rem",
        marginBottom: "1.5rem",
        borderColor: "var(--seq-350)",
        background: "color-mix(in srgb, var(--seq-450) 7%, var(--surface-1))",
      }}
    >
      <p style={{ margin: "0 0 0.35rem", fontWeight: 650 }}>
        Korean-answer exam <span style={{ fontWeight: 500, color: "var(--text-secondary)" }}>· 한국어 답변 모의고사</span>
      </p>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
        The questions are asked in English, exactly as in the standard exam, but you answer each one
        aloud in Korean. When you finish, your answers are translated into English and graded on
        what you said — detail, organization, storytelling and argument. The result estimates the
        level your answers would earn if said in English; it does not measure your English.
        Results are kept separate from your English exam results.{" "}
        <a href="/exam" style={{ color: "var(--seq-550)", fontWeight: 600 }}>
          Take the English exam instead
        </a>
      </p>
    </div>
  );
}

/** Names the question type being practised. */
function PracticeBanner({ practice }: { practice: PracticeType }) {
  return (
    <div
      className="card"
      style={{
        padding: "1rem 1.25rem",
        marginBottom: "1.5rem",
        borderColor: "var(--seq-350)",
        background: "color-mix(in srgb, var(--seq-450) 7%, var(--surface-1))",
      }}
    >
      <p style={{ margin: "0 0 0.35rem", fontWeight: 650 }}>
        Practice by question type: {practice.label}{" "}
        <span style={{ fontWeight: 500, color: "var(--text-secondary)" }}>· {practice.labelKo}</span>
      </p>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
        {practice.blurbKo}
      </p>
    </div>
  );
}

function Shell({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <main
      style={{
        maxWidth: wide ? 860 : 760,
        margin: "0 auto",
        padding: "2.5rem 1.25rem 4rem",
      }}
    >
      {children}
    </main>
  );
}

function Briefing({
  practice,
  level,
  examinee,
  setExaminee,
  revealText,
  setRevealText,
  onBack,
  onStart,
  preparing,
  prepProgress,
  prepError,
  recorderPhase,
  recorderError,
  liveTranscription,
  whisperAvailable,
  mobile,
}: {
  practice?: PracticeType;
  level: Difficulty;
  examinee: string;
  setExaminee: (v: string) => void;
  revealText: boolean;
  setRevealText: (v: boolean) => void;
  onBack: () => void;
  onStart: () => void;
  preparing: boolean;
  prepProgress: React.ReactNode;
  prepError: string | null;
  recorderPhase: string;
  recorderError: string | null;
  liveTranscription: boolean;
  whisperAvailable: boolean | null;
  mobile: boolean;
}) {
  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "0 0 0.5rem" }}>
        Before you begin
      </h1>
      <p style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", maxWidth: "62ch" }}>
        {practice
          ? `This is a ${practice.label} practice set at difficulty ${level} of 6 (${DIFFICULTY_INFO[level].range}). Set aside 15 minutes and find somewhere quiet.`
          : `This is a full-length sitting starting at difficulty ${level} of 6 (${DIFFICULTY_INFO[level].range}). Set aside the full 40 minutes and find somewhere quiet.`}
      </p>

      <ul className="card" style={{ listStyle: "none", padding: "1.25rem 1.5rem", margin: "0 0 1.25rem", display: "grid", gap: "0.75rem" }}>
        {(practice
          ? [
              ["15:00 on the clock", "One countdown for all five questions, at the real exam's pace. It auto-submits at zero."],
              [`5 ${practice.label} questions`, practice.slug === "role-play" ? "Two role-play situations: ask questions, explain a problem and make a request, then propose alternatives." : "Five different topics, all of this one question type."],
              ["Two plays per question", "You may hear each prompt twice. There is no third play."],
              ["No going back", "Once you move on, the question is closed — same as the real exam."],
              ["Graded like the OPIc", "A certified-rater evaluation of these five answers: a level for this question type, rubric scores, and corrections."],
              ["Speak in paragraphs", "Answer as fully as you can. One- or two-sentence answers cannot score above Intermediate."],
            ]
          : [
          ["40:00 on the clock", "One global countdown for all 15 questions. It auto-submits at zero."],
          ["15 questions", "Self-introduction, three topic combos, a three-part role play, and a closing abstract pair."],
          ["Two plays per question", "You may hear each prompt twice. There is no third play."],
          ["No going back", "Once you move on, the question is closed — same as the real exam."],
          ["Choose again before question 7", "After question 6 you pick the difficulty for the rest of the exam. That choice sets the highest grade you can get. The clock pauses while you choose."],
          ["Speak in paragraphs", "Answer as fully as you can. One- or two-sentence answers cannot score above Intermediate."],
        ]).map(([title, body]) => (
          <li key={title} style={{ display: "flex", gap: "0.75rem" }}>
            <span aria-hidden style={{ color: "var(--seq-450)", fontWeight: 700 }}>
              ·
            </span>
            <span>
              <strong style={{ fontWeight: 600 }}>{title}</strong>
              <span style={{ color: "var(--text-secondary)" }}> — {body}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="card" style={{ padding: "1.25rem 1.5rem", marginBottom: "1.25rem" }}>
        <label htmlFor="examinee" style={{ display: "block", fontWeight: 500, marginBottom: "0.5rem" }}>
          Label for this attempt
        </label>
        <input
          id="examinee"
          value={examinee}
          onChange={(e) => setExaminee(e.target.value)}
          placeholder="Student name - date and time"
          style={{
            width: "100%",
            maxWidth: 380,
            font: "inherit",
            padding: "0.55rem 0.75rem",
            borderRadius: 8,
            border: "1px solid var(--border-strong)",
            background: "var(--surface-1)",
            color: "var(--text-primary)",
          }}
        />

        <label style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", marginTop: "1.125rem", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={revealText}
            onChange={(e) => setRevealText(e.target.checked)}
            style={{ marginTop: 4 }}
          />
          <span>
            <strong style={{ fontWeight: 600 }}>Show the prompt text on screen</strong>
            <span style={{ display: "block", fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
              Off by default to match the real exam, which is audio only. Turn it on if you need it
              for accessibility.
            </span>
          </span>
        </label>
      </div>

      {mobile && (
        <p
          style={{
            padding: "0.875rem 1rem",
            borderRadius: 8,
            background: "var(--surface-2)",
            fontSize: "0.875rem",
            marginBottom: "1.25rem",
          }}
        >
          <strong>On a phone or tablet:</strong> turn the volume up and the silent switch off so
          you can hear the questions, keep this page in front for the whole sitting, and use
          headphones with a mic if you are somewhere noisy. The screen stays on during the exam.
        </p>
      )}

      {!liveTranscription && whisperAvailable === false && (
        <p
          style={{
            padding: "0.875rem 1rem",
            borderRadius: 8,
            background: "color-mix(in srgb, var(--warning) 14%, transparent)",
            fontSize: "0.875rem",
            marginBottom: "1.25rem",
          }}
        >
          <strong>Your answers cannot be transcribed in this browser.</strong> It has no built-in
          speech recognition and the server has no transcription key, so there will be nothing to
          grade. Use Chrome on a computer or Android, or Safari on iPhone and iPad.
        </p>
      )}

      {recorderError && (
        <p
          style={{
            padding: "0.875rem 1rem",
            borderRadius: 8,
            background: "color-mix(in srgb, var(--critical) 10%, transparent)",
            color: "var(--critical)",
            fontSize: "0.875rem",
            marginBottom: "1.25rem",
          }}
        >
          {recorderError}
        </p>
      )}

      {prepError && (
        <p
          role="alert"
          style={{
            padding: "0.875rem 1rem",
            borderRadius: 8,
            background: "color-mix(in srgb, var(--critical) 10%, transparent)",
            color: "var(--critical)",
            fontSize: "0.875rem",
            marginBottom: "1.25rem",
          }}
        >
          {prepError}
        </p>
      )}

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <button type="button" className="btn btn-primary" onClick={onStart} disabled={preparing}>
          {recorderPhase === "requesting"
            ? "Waiting for microphone…"
            : preparing
              ? "Preparing your new questions…"
              : prepError
                ? "Try again"
                : practice
                  ? "Start the 15-minute practice"
                  : "Start the 40-minute exam"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back to difficulty
        </button>
      </div>
      {prepProgress}
      <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.875rem" }}>
        Your browser will ask for microphone access once. The clock starts once your questions are
        ready. Every sitting uses questions you have never been asked before.
      </p>
    </div>
  );
}

/**
 * The grade arrives in one response, so the bar is paced by time: up to 15%
 * while answers finish transcribing, then toward 95% over the usual grading
 * time, slowing as it nears the end, and to 100% when the report is ready.
 */
function useGradingProgress({
  pending,
  gradingStartedAt,
  expectedGradingSec,
  done,
}: {
  pending: number;
  gradingStartedAt: number | null;
  expectedGradingSec: number;
  done: boolean;
}): number {
  const maxPendingRef = useRef(0);
  maxPendingRef.current = Math.max(maxPendingRef.current, pending);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [done]);

  if (done) return 100;
  if (gradingStartedAt === null) {
    const total = maxPendingRef.current;
    const transcribed = total > 0 ? (total - pending) / total : 0;
    return 2 + 13 * transcribed;
  }
  const t = Math.max(0, (now - gradingStartedAt) / 1000);
  // Reaches about 85% at the expected time and keeps creeping, never past 95.
  return 15 + 80 * (1 - Math.exp((-2.3 * t) / expectedGradingSec));
}

function Submitting({
  note,
  error,
  pending,
  gradingStartedAt,
  expectedGradingSec,
  done,
  onRetry,
}: {
  note: string;
  error: string | null;
  pending: number;
  gradingStartedAt: number | null;
  expectedGradingSec: number;
  done: boolean;
  onRetry: () => void;
}) {
  const progress = useGradingProgress({ pending, gradingStartedAt, expectedGradingSec, done });
  const percent = Math.floor(progress);

  if (error) {
    return (
      <div className="card" style={{ padding: "2rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.25rem", margin: "0 0 0.75rem" }}>Could not save your results</h1>
        <p
          style={{
            color: "var(--critical)",
            fontSize: "0.875rem",
            margin: "0 0 1.25rem",
            wordBreak: "break-word",
          }}
        >
          {error}
        </p>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", margin: "0 0 1.5rem" }}>
          Your answers are still in memory — retrying will not lose them. If this keeps failing,
          check that <code>DATABASE_URL</code> and <code>ANTHROPIC_API_KEY</code> are set.
        </p>
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: "3rem 2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "1.25rem", margin: "0 0 1.25rem" }}>Exam complete</h1>
      <div
        role="progressbar"
        aria-label="Grading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        style={{ maxWidth: 420, margin: "0 auto" }}
      >
        <div
          style={{
            height: 10,
            borderRadius: 5,
            background: "var(--grid)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              borderRadius: 5,
              background: "var(--seq-450)",
              transition: "width 250ms linear",
            }}
          />
        </div>
        <div
          className="mono"
          style={{ marginTop: "0.5rem", fontSize: "1.125rem", fontWeight: 650 }}
        >
          {percent}%
        </div>
      </div>
      <p style={{ color: "var(--text-secondary)", margin: "1rem 0 0" }}>{note || "Working…"}</p>
      {pending > 0 && (
        <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: "0.5rem" }}>
          {pending} answer{pending > 1 ? "s" : ""} still transcribing
        </p>
      )}
      <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: "1.5rem" }}>
        Please keep this tab open.
      </p>
    </div>
  );
}

function AnswerTranscript({ answer, onRetry }: { answer: AnswerState; onRetry: () => void }) {
  const muted = { color: "var(--text-muted)" } as const;

  if (answer.transcriptStatus === "pending") {
    return (
      <span style={{ ...muted, display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <span
          aria-hidden
          style={{
            width: 14,
            height: 14,
            border: "2px solid var(--seq-100)",
            borderTopColor: "var(--seq-450)",
            borderRadius: "50%",
            animation: "spin 900ms linear infinite",
          }}
        />
        <style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style>
        Transcribing your answer…
        {answer.webSpeech && (
          <span style={{ display: "block", marginTop: "0.5rem" }}>{answer.webSpeech}</span>
        )}
      </span>
    );
  }

  if (answer.transcriptStatus === "done") {
    return <>{answer.transcript}</>;
  }

  if (answer.transcriptStatus === "failed") {
    return (
      <div>
        <p style={{ margin: "0 0 0.75rem", color: "var(--critical)", fontSize: "0.875rem" }}>
          <strong>Your answer was recorded, but it could not be transcribed.</strong>{" "}
          {answer.transcriptError}
        </p>
        {answer.audioBytes >= 2048 && (
          <>
            <button type="button" className="btn btn-secondary" onClick={onRetry}>
              Try transcribing again
            </button>
            <p style={{ margin: "0.75rem 0 0", fontSize: "0.8125rem", ...muted }}>
              You can also carry on — failed answers are tried once more when the exam is
              submitted.
            </p>
          </>
        )}
      </div>
    );
  }

  // Idle: no server transcription was attempted (nothing recorded).
  return answer.webSpeech ? <>{answer.webSpeech}</> : <span style={muted}>Nothing was recorded.</span>;
}

function ProgressDots({
  count,
  current,
  answers,
}: {
  count: number;
  current: number;
  answers: AnswerState[];
}) {
  return (
    <div
      style={{ display: "flex", gap: 4, alignItems: "center" }}
      role="img"
      aria-label={`Question ${current + 1} of ${count}`}
    >
      {Array.from({ length: count }).map((_, i) => {
        const a = answers[i];
        const done = a?.recorded;
        const skipped = a?.skipped;
        const isCurrent = i === current;
        return (
          <span
            key={i}
            style={{
              flex: 1,
              height: isCurrent ? 6 : 4,
              borderRadius: 3,
              background: isCurrent
                ? "var(--seq-450)"
                : done
                  ? "var(--seq-250)"
                  : skipped
                    ? "var(--serious)"
                    : "var(--grid)",
              transition: "height 120ms ease",
            }}
          />
        );
      })}
    </div>
  );
}

function LevelMeter({ level }: { level: number }) {
  const bars = 12;
  const lit = Math.round(level * bars);
  return (
    <span style={{ display: "inline-flex", gap: 2, alignItems: "flex-end", height: 20 }} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          style={{
            width: 3,
            height: 6 + (i / bars) * 14,
            borderRadius: 2,
            background: i < lit ? "var(--seq-450)" : "var(--grid)",
          }}
        />
      ))}
    </span>
  );
}

function MicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="2" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
