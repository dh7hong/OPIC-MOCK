"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { useRecorder } from "@/components/useRecorder";
import { SpeakButton } from "@/components/learn/SpeakButton";
import { getDevice, type DeviceInfo } from "@/lib/device";
import type { LessonNotes } from "@/lib/learn/notes";
import type { CheckResult, ItemProgress, Mark, PublicItem, Reveal, Stage } from "@/lib/learn/types";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface LessonView {
  number: number;
  grammarNote: string;
  board: { pattern: string; ko: string; en: string }[];
  homework: string[];
  /** The course map, which lesson links hang off. */
  courseHref: string;
  /** Past "beginner": no hints, audio-only questions, stricter marking, challenge items. */
  stage: Stage;
  /** Lessons that open with a mock exam: its title. */
  mockName?: string;
  /** Hand-written notes tying the lesson goal to the board (lib/learn/notes.ts). */
  notes?: LessonNotes;
}

type SectionKey = "M" | "A" | "B" | "C" | "D" | "E";

const SECTIONS: { key: SectionKey; label: string; ko: string }[] = [
  { key: "M", label: "Mock test", ko: "모의시험" },
  { key: "A", label: "Patterns", ko: "문장 패턴" },
  { key: "B", label: "Translate", ko: "순간 영작" },
  { key: "C", label: "Listen & talk", ko: "듣기·회화" },
  { key: "D", label: "OPIc answer", ko: "오픽 답변" },
  { key: "E", label: "Fix mistakes", ko: "교정·숙제" },
];

function sectionOf(item: PublicItem): SectionKey {
  if (item.id.startsWith("R") || item.id.startsWith("S")) return "A";
  if (item.id.startsWith("M")) return "M";
  return item.id[0] as SectionKey;
}

const DONE: ReadonlySet<string> = new Set(["independent", "hint"]);

// ---------------------------------------------------------------------------
// One shared microphone for the whole lesson
// ---------------------------------------------------------------------------

type Lang = "en" | "ko";
const TRANSCRIBE_TIMEOUT_MS = 20_000;

interface Voice {
  /** The item currently recording or being transcribed. */
  activeId: string | null;
  recording: boolean;
  transcribing: boolean;
  elapsedSec: number;
  level: number;
  liveText: string;
  error: string | null;
  begin: (id: string, lang: Lang) => Promise<void>;
  finish: () => Promise<string>;
}

const VoiceContext = createContext<Voice | null>(null);

function useVoiceController(): Voice {
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisper, setWhisper] = useState<boolean | null>(null);
  useEffect(() => {
    setDevice(getDevice());
    fetch("/api/transcribe")
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((d: { available?: boolean }) => setWhisper(Boolean(d.available)))
      .catch(() => setWhisper(false));
  }, []);

  // The recorder reads its options when recognition starts, so a getter lets
  // one recorder switch between English answers and Korean meanings.
  const langRef = useRef<Lang>("en");
  const options = useMemo(
    () => ({
      liveTranscription: !device.mobile || whisper === false,
      holdStream: !device.ios,
      get lang() {
        return langRef.current === "ko" ? "ko-KR" : "en-US";
      },
    }),
    [device, whisper],
  );
  const recorder = useRecorder(options);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [transcribing, setTranscribing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const begin = useCallback(
    async (id: string, lang: Lang) => {
      setError(null);
      langRef.current = lang;
      setActiveId(id);
      try {
        await recorder.start();
      } catch (e) {
        setActiveId(null);
        setError(
          e instanceof Error && e.message
            ? e.message
            : "The microphone could not be opened. Allow microphone access, or type your answer.",
        );
      }
    },
    [recorder],
  );

  const finish = useCallback(async (): Promise<string> => {
    const result = await recorder.stop();
    let text = result.transcript;
    if (whisper && result.blob && result.blob.size > 0) {
      setTranscribing(true);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TRANSCRIBE_TIMEOUT_MS);
      try {
        const type = result.blob.type;
        const ext = type.includes("mp4") || type.includes("aac") ? "mp4" : type.includes("ogg") ? "ogg" : "webm";
        const fd = new FormData();
        fd.append("audio", result.blob, `answer.${ext}`);
        fd.append("language", langRef.current);
        const res = await fetch("/api/transcribe", { method: "POST", body: fd, signal: controller.signal });
        const data = (await res.json()) as { text?: string };
        if (data.text?.trim()) text = data.text.trim();
      } catch {
        /* keep the browser's own transcript */
      } finally {
        clearTimeout(timer);
        setTranscribing(false);
      }
    }
    setActiveId(null);
    return text.trim();
  }, [recorder, whisper]);

  return {
    activeId,
    recording: recorder.phase === "recording",
    transcribing,
    elapsedSec: recorder.elapsedSec,
    level: recorder.level,
    liveText: `${recorder.finalText} ${recorder.interim}`.trim(),
    error: error ?? recorder.error,
    begin,
    finish,
  };
}

// ---------------------------------------------------------------------------
// Talking to the server
// ---------------------------------------------------------------------------

async function post<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch("/api/learn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (res.status === 401) {
    window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
    throw new Error("Signed out.");
  }
  if (!res.ok) throw new Error(data.error ?? `Request failed (error ${res.status}).`);
  return data;
}

// ---------------------------------------------------------------------------
// The lesson
// ---------------------------------------------------------------------------

export function LessonRunner({
  lesson,
  items,
  initialProgress,
  next,
}: {
  lesson: LessonView;
  items: PublicItem[];
  initialProgress: ItemProgress[];
  /** The next lesson, by the number students see. */
  next: { label: number; title: string } | null;
}) {
  const voice = useVoiceController();
  const hasMock = items.some((i) => sectionOf(i) === "M");
  const sections = SECTIONS.filter((s) => s.key !== "M" || hasMock);
  // A mock-exam lesson starts with the test, as the curriculum plans.
  const [section, setSection] = useState<SectionKey>(hasMock ? "M" : "A");
  const [progress, setProgress] = useState<Record<string, ItemProgress>>(() =>
    Object.fromEntries(initialProgress.map((p) => [p.itemId, p])),
  );

  // Open the tab from the address bar (#B), and keep it there for reloads.
  useEffect(() => {
    const h = window.location.hash.slice(1).toUpperCase();
    if (sections.some((s) => s.key === h)) setSection(h as SectionKey);
  }, []);
  const go = (key: SectionKey) => {
    setSection(key);
    history.replaceState(null, "", `#${key}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const record = useCallback((itemId: string, mark: Mark | "done", answer: string) => {
    setProgress((prev) => {
      const old = prev[itemId];
      const rank = (m?: string) => (m === "independent" ? 2 : m === "hint" ? 1 : m === "retry" ? 0 : -1);
      const best = old && rank(old.mark) > rank(mark) ? old.mark : mark;
      return { ...prev, [itemId]: { itemId, mark: best, attempts: (old?.attempts ?? 0) + 1, lastAnswer: answer } };
    });
  }, []);

  const bySection = useMemo(() => {
    const map: Record<SectionKey, PublicItem[]> = { M: [], A: [], B: [], C: [], D: [], E: [] };
    for (const it of items) map[sectionOf(it)].push(it);
    return map;
  }, [items]);

  const counts = (key: SectionKey) => {
    const core = bySection[key].filter((i) => !i.extra);
    return { done: core.filter((i) => DONE.has(progress[i.id]?.mark ?? "")).length, total: core.length };
  };

  const advanced = lesson.stage !== "beginner";
  const { stage } = lesson;
  const intro = STAGE_INTRO[stage];
  const shared = { lesson: lesson.number, progress, onResult: record, advanced, stage };

  return (
    <VoiceContext.Provider value={voice}>
      <nav
        className="learn-tabs"
        aria-label="Lesson sections"
        style={{ gridTemplateColumns: `repeat(${sections.length}, minmax(0, 1fr))` }}
      >
        {sections.map((s) => {
          const c = counts(s.key);
          return (
            <button
              key={s.key}
              type="button"
              className={`learn-tab${section === s.key ? " learn-tab-active" : ""}`}
              aria-current={section === s.key ? "step" : undefined}
              onClick={() => go(s.key)}
            >
              <span className="learn-tab-key">{s.key}</span>
              <span className="learn-tab-label">
                {s.label}
                <small>{s.ko}</small>
              </span>
              <span className="learn-tab-count">
                {c.done}/{c.total}
              </span>
            </button>
          );
        })}
      </nav>

      {intro && (
        <p className="learn-advanced">
          <strong>{intro.title}</strong>
          힌트 없이 답하고, 질문은 소리로만 들어요(답한 뒤에 글로 볼 수 있어요).{" "}
          {intro.body}
        </p>
      )}

      {voice.error && (
        <p className="learn-alert" role="alert">
          {voice.error}
        </p>
      )}

      {section === "M" && (
        <div className="learn-stack">
          <Block
            title={lesson.mockName ?? "Mock examination"}
            ko="실제 시험처럼 질문을 소리로만 듣고 답하세요 (최대 40분). 답변은 저장되고, 피드백과 모범 답변은 원할 때 열어 볼 수 있어요. 모든 질문에 답한 뒤 확인하는 것을 추천해요."
          >
            <ItemList items={bySection.M} {...shared} deferFeedback />
          </Block>
          <p className="learn-instruction">
            The full-length mock exam with an estimated OPIc level is also available:{" "}
            <Link href="/exam">take the exam</Link>.
          </p>
          <SectionNext onNext={() => go("A")} label="A · Patterns" />
        </div>
      )}

      {section === "A" && (
        <div className="learn-stack">
          {bySection.A.some((i) => i.id.startsWith("R")) && (
            <Block title="Review" ko="복습 — 지난 시간 문장을 영어로 말해 보세요">
              <ItemList items={bySection.A.filter((i) => i.id.startsWith("R"))} {...shared} />
            </Block>
          )}

          <Block title="Patterns" ko="예문을 듣고 두 번 따라 말하세요">
            {lesson.notes ? (
              <>
                <p className="learn-note">{lesson.notes.intro}</p>
                {lesson.notes.groups.map((g) => (
                  <div key={g.title} className="learn-group">
                    <h3>{g.title}</h3>
                    <p className="learn-instruction">{g.note}</p>
                    <PatternTable rows={[...g.rows.map((i) => lesson.board[i]).filter(Boolean), ...(g.add ?? [])]} />
                    {g.avoid && (
                      <p className="learn-avoid">
                        <span className="learn-wrong" lang="en">✗ {g.avoid.wrong}</span>
                        <span aria-hidden="true">→</span>
                        <strong lang="en">✓ {g.avoid.right}</strong>
                      </p>
                    )}
                  </div>
                ))}
              </>
            ) : (
              <>
                {lesson.grammarNote && <p className="learn-note">{lesson.grammarNote}</p>}
                <PatternTable rows={lesson.board} />
              </>
            )}
          </Block>

          <Block title="Change the sentence" ko="문장 바꾸기 — 한국어를 보고 영어로 말하세요">
            <ItemList items={bySection.A.filter((i) => i.kind === "translate" && !i.id.startsWith("R"))} {...shared} />
          </Block>

          {bySection.A.some((i) => i.kind === "repeat") && (
            <Block
              title="Build a sentence"
              ko="문장 확장 — 두 단계로 연습해요: ① 세 문장을 그대로 따라 말하기 → ② 마지막 문장을 한 가지 바꿔 내 이야기로 말하기"
            >
              <div className="learn-group">
                <h3>1단계 · 그대로 따라 말하기</h3>
                <p className="learn-instruction">
                  문장을 듣고 바꾸지 말고 똑같이 따라 말하세요. 아래로 갈수록 문장에 단어가 조금씩 붙어서 길어져요.
                </p>
                <ol className="learn-items">
                  {bySection.A.filter((i) => i.kind === "repeat").map((it, i) => (
                    <ItemCard key={it.id} item={it} {...shared} label={`따라 말하기 ${i + 1}`} />
                  ))}
                </ol>
              </div>
              {bySection.A.filter((i) => i.kind === "extend").map((it) => (
                <div key={it.id} className="learn-group">
                  <h3>2단계 · 한 가지 바꿔 말하기</h3>
                  <p className="learn-instruction">
                    {advanced
                      ? "이제 마지막 문장을 내 이야기로 바꿔요. 장소, 시간, 음료, 사람, 활동 중 두 가지 이상을 바꿔서 말하세요."
                      : "이제 마지막 문장을 내 이야기로 바꿔요. 장소, 시간, 음료, 사람, 활동 중 하나 이상을 바꿔서 말하세요."}
                  </p>
                  <ol className="learn-items">
                    <ItemCard item={it} {...shared} label="바꿔 말하기" />
                  </ol>
                </div>
              ))}
            </Block>
          )}
          <SectionNext onNext={() => go("B")} label="B · Translate" />
        </div>
      )}

      {section === "B" && (
        <div className="learn-stack">
          <Block title="Oral translation" ko="순간 영작 — 쓰지 말고 먼저 말로 해 보세요. 5–15초 안에 답해 보세요">
            <Tally items={bySection.B.filter((i) => !i.id.startsWith("BX"))} progress={progress} />
            <ItemList items={bySection.B.filter((i) => !i.id.startsWith("BX"))} {...shared} extraLabel="추가 연습 B11–B30" />
          </Block>
          {bySection.B.some((i) => i.id.startsWith("BX")) && (
            <Block title="Challenge translation" ko="도전 영작 — 더 길고 어려운 문장이에요. 힌트 없이, 연결어(but, so, because, if)까지 정확하게 말해 보세요">
              <ItemList items={bySection.B.filter((i) => i.id.startsWith("BX"))} {...shared} />
            </Block>
          )}
          <SectionNext onNext={() => go("C")} label="C · Listen & talk" />
        </div>
      )}

      {section === "C" && (
        <div className="learn-stack">
          <Block title="Listening" ko="듣기 — 영어 문장을 듣고 한국어로 뜻을 말하세요. 그다음 영어로 두 번 따라 말하세요">
            <ItemList items={bySection.C.filter((i) => i.kind === "listen")} {...shared} />
          </Block>
          <Block
            title="Conversation"
            ko={
              stage === "al"
                ? "회화 — 질문을 듣고 본인 이야기로 세 문장 이상 이어서 답하세요. 바로 답하고, 이유나 구체적인 예를 붙여야 별 다섯 개예요. 질문은 답한 뒤에 글로 볼 수 있어요"
                : advanced
                ? "회화 — 질문을 듣고 본인 이야기로 두 문장 이상 답하세요. 이유나 구체적인 내용을 붙여야 별 다섯 개예요. 질문은 답한 뒤에 글로 볼 수 있어요"
                : "회화 — 질문을 듣고 본인 이야기로 완전한 문장을 말하세요. 잘 안 들리면 질문 보기를 누르세요"
            }
          >
            <ItemList
              items={bySection.C.filter((i) => i.kind === "converse" && !i.id.startsWith("CX"))}
              {...shared}
              extraLabel="추가 질문"
            />
          </Block>
          {bySection.C.some((i) => i.id.startsWith("CX")) && (
            <Block title="Challenge questions" ko={`도전 질문 — 질문 하나에 여러 가지를 물어요. 묻는 내용을 빠짐없이, ${stage === "al" ? "45초 이상, 한 문단으로" : stage === "ih" ? "30초 이상, 네 문장 이상으로" : "세 문장 이상으로"} 답해 보세요`}>
              <ItemList items={bySection.C.filter((i) => i.id.startsWith("CX"))} {...shared} />
            </Block>
          )}
          <SectionNext onNext={() => go("D")} label="D · OPIc answer" />
        </div>
      )}

      {section === "D" && (
        <div className="learn-stack">
          {groupSpeaking(bySection.D).map((group, i) => (
            <SpeakingQuestion key={group.id} id={group.id} steps={group.steps} optional={i > 0} {...shared} />
          ))}
          <SectionNext onNext={() => go("E")} label="E · Fix mistakes" />
        </div>
      )}

      {section === "E" && (
        <div className="learn-stack">
          <Block title="Fix mistakes" ko="틀린 문장 고치기 — 어디가 틀렸는지 생각하고 바른 문장을 말하세요">
            <ItemList items={bySection.E} {...shared} extraLabel="추가 연습 E04–E08" />
          </Block>
          <Homework lesson={lesson.number} lines={lesson.homework} progress={progress} onToggle={record} />
          <div className="learn-finish">
            <Link href={lesson.courseHref} className="btn btn-secondary">
              Course map
            </Link>
            {next && (
              <Link href={`${lesson.courseHref}/${next.label}`} className="btn btn-primary">
                Next: Lesson {next.label} — {next.title}
              </Link>
            )}
          </div>
        </div>
      )}
    </VoiceContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Layout pieces
// ---------------------------------------------------------------------------

function Block({ title, ko, children }: { title: string; ko: string; children: React.ReactNode }) {
  return (
    <section className="card learn-block">
      <h2>{title}</h2>
      <p className="learn-instruction">{ko}</p>
      {children}
    </section>
  );
}

function PatternTable({ rows }: { rows: LessonView["board"] }) {
  return (
    <div className="learn-table-wrap">
      <table className="learn-table">
        <thead>
          <tr>
            <th>뜻</th>
            <th>영어 문장</th>
            <th>패턴</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.en}>
              <td>{row.ko}</td>
              <td>
                <span className="learn-model">
                  <SpeakButton text={row.en} compact label={row.en} />
                  <strong lang="en">{row.en}</strong>
                </span>
              </td>
              <td className="learn-pattern" lang="en">
                {row.pattern}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionNext({ onNext, label }: { onNext: () => void; label: string }) {
  return (
    <div className="learn-finish">
      <button type="button" className="btn btn-primary" onClick={onNext}>
        Next: {label} →
      </button>
    </div>
  );
}

function Tally({ items, progress }: { items: PublicItem[]; progress: Record<string, ItemProgress> }) {
  const core = items.filter((i) => !i.extra);
  const n = (m: string) => core.filter((i) => progress[i.id]?.mark === m).length;
  return (
    <p className="learn-tally">
      <span>혼자 답함 {n("independent")}</span>
      <span>힌트 {n("hint")}</span>
      <span>다시 연습 {n("retry")}</span>
      <span style={{ color: "var(--text-muted)" }}>of {core.length} core</span>
    </p>
  );
}

interface Shared {
  lesson: number;
  advanced: boolean;
  /** How demanding the lesson is: longer answers are expected in the Intermediate and Advanced courses. */
  stage: Stage;
  progress: Record<string, ItemProgress>;
  onResult: (itemId: string, mark: Mark, answer: string) => void;
}

function ItemList({
  items,
  extraLabel,
  deferFeedback,
  ...shared
}: Shared & { items: PublicItem[]; extraLabel?: string; deferFeedback?: boolean }) {
  const long = shared.stage === "ih" || shared.stage === "al";
  const core = items.filter((i) => !i.extra);
  const extra = items.filter((i) => i.extra);
  const [showExtra, setShowExtra] = useState(() => extra.some((i) => shared.progress[i.id]));
  return (
    <>
      <ol className="learn-items">
        {core.map((it) => (
          <ItemCard
            key={it.id}
            item={it}
            {...shared}
            multiline={long && it.kind !== "listen"}
            {...(deferFeedback ? { deferFeedback, multiline: true } : {})}
          />
        ))}
      </ol>
      {extra.length > 0 &&
        (showExtra ? (
          <>
            <p className="learn-extra-label">{extraLabel ?? "추가 연습"}</p>
            <ol className="learn-items">
              {extra.map((it) => (
                <ItemCard key={it.id} item={it} {...shared} multiline={long && it.kind !== "listen"} />
              ))}
            </ol>
          </>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={() => setShowExtra(true)}>
            {extraLabel ?? "추가 연습"} ({extra.length})
          </button>
        ))}
    </>
  );
}

// ---------------------------------------------------------------------------
// One exercise
// ---------------------------------------------------------------------------

type Outcome = (CheckResult & { revealed?: false }) | { revealed: true; reveal: Reveal; mark: Mark };

const MARK_LABEL: Record<string, string> = {
  independent: "혼자 ✓",
  hint: "힌트 ✓",
  retry: "다시 연습",
};

function ItemCard({
  item,
  lesson,
  advanced,
  progress,
  onResult,
  label,
  hidePrompt,
  multiline,
  before,
  deferFeedback,
}: Shared & {
  item: PublicItem;
  /** Replaces the item id in the header (speaking steps). */
  label?: string;
  /** Speaking steps show the question once, above all three tries. */
  hidePrompt?: boolean;
  multiline?: boolean;
  /** Shown above the answer box, e.g. the student's keywords. */
  before?: React.ReactNode;
  /** Mock exam: save the answer, but keep the feedback closed until asked for. */
  deferFeedback?: boolean;
}) {
  const voice = useContext(VoiceContext)!;
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"text" | "voice">("text");
  const [usedHint, setUsedHint] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(!deferFeedback);

  const lang: Lang = item.kind === "listen" ? "ko" : "en";
  const mine = voice.activeId === item.id;
  const otherBusy = voice.activeId !== null && !mine;
  const saved = progress[item.id];

  const check = async (answer: string, how: "text" | "voice") => {
    if (!answer.trim()) {
      setError(how === "voice" ? "말한 내용이 인식되지 않았어요. 마이크 가까이에서 다시 말하거나 입력해 주세요." : "답을 입력해 주세요.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const r = await post<CheckResult>({
        action: "check",
        lesson,
        itemId: item.id,
        answer,
        mode: how,
        usedHint,
      });
      setOutcome(r);
      onResult(item.id, r.mark, answer);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not check the answer.");
    } finally {
      setBusy(false);
    }
  };

  const toggleVoice = async () => {
    if (mine && voice.recording) {
      const said = await voice.finish();
      setText(said);
      setMode("voice");
      await check(said, "voice");
    } else {
      setError(null);
      await voice.begin(item.id, lang);
    }
  };

  const askHint = async () => {
    try {
      const r = await post<{ hint: string }>({ action: "hint", lesson, itemId: item.id });
      setHint(r.hint);
      setUsedHint(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not get a hint.");
    }
  };

  const giveUp = async () => {
    try {
      const r = await post<{ reveal: Reveal; mark: Mark }>({ action: "reveal", lesson, itemId: item.id });
      setOutcome({ revealed: true, reveal: r.reveal, mark: r.mark });
      onResult(item.id, "retry", "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not show the answer.");
    }
  };

  const again = () => {
    setOutcome(null);
    setFeedbackOpen(!deferFeedback);
    setText("");
    setHint(null);
    setError(null);
    // Having seen the answer, a right answer now counts as helped.
    setUsedHint(true);
  };

  const answerLabel =
    item.kind === "speak"
      ? "모범 답변"
      : item.kind === "converse"
        ? "예시 답변"
        : item.kind === "listen"
          ? "뜻"
          : item.kind === "repeat"
            ? "문장"
            : item.kind === "extend"
              ? "원래 문장"
              : "정답";

  return (
    <li
      className={`learn-item${outcome && feedbackOpen ? ` learn-item-${outcome.revealed ? "revealed" : outcome.verdict}` : ""}`}
    >
      <div className="learn-item-head">
        <span className="learn-id">{label ?? item.id}</span>
        {!hidePrompt && (
          <Prompt
            item={item}
            showQuestion={showQuestion}
            setShowQuestion={setShowQuestion}
            audioOnly={advanced && !outcome}
          />
        )}
        {saved && saved.mark !== "done" && feedbackOpen && (
          <span className={`learn-mark learn-mark-${saved.mark}`}>{MARK_LABEL[saved.mark]}</span>
        )}
      </div>

      {before}

      {!outcome && (
        <div className="learn-answer">
          {multiline ? (
            <textarea
              value={text}
              rows={3}
              placeholder="Say your answer, or type it here"
              onChange={(e) => {
                setText(e.target.value);
                setMode("text");
              }}
              disabled={busy || mine}
            />
          ) : (
            <input
              type="text"
              value={text}
              lang={lang}
              autoComplete="off"
              placeholder={item.kind === "listen" ? "한국어 뜻을 말하거나 적어 보세요" : "Say it, or type it in English"}
              onChange={(e) => {
                setText(e.target.value);
                setMode("text");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) void check(text, mode);
              }}
              disabled={busy || mine}
            />
          )}
          <div className="learn-actions">
            <button
              type="button"
              className={`btn ${mine && voice.recording ? "btn-danger" : "btn-primary"}`}
              onClick={toggleVoice}
              disabled={busy || otherBusy || (mine && voice.transcribing)}
            >
              {mine && voice.transcribing
                ? "Listening back…"
                : mine && voice.recording
                  ? `■ Done (${voice.elapsedSec}s)`
                  : item.kind === "listen"
                    ? "🎤 뜻 말하기"
                    : "🎤 Speak"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => check(text, mode)} disabled={busy || mine || !text.trim()}>
              {busy ? "Checking…" : "Check"}
            </button>
            {!advanced && item.kind !== "speak" && item.kind !== "repeat" && item.kind !== "extend" && !hint && (
              <button type="button" className="btn btn-ghost" onClick={askHint} disabled={busy}>
                Hint
              </button>
            )}
            {item.kind !== "repeat" && item.kind !== "extend" && (
              <button type="button" className="btn btn-ghost" onClick={giveUp} disabled={busy || mine}>
                Show answer
              </button>
            )}
          </div>
          {mine && voice.recording && (
            <p className="learn-live" aria-live="polite">
              <span className="learn-level" style={{ transform: `scaleX(${Math.max(0.05, voice.level)})` }} />
              {voice.liveText || "Listening… 말해 보세요"}
            </p>
          )}
          {hint && <p className="learn-hint">Hint · 힌트: {hint}</p>}
        </div>
      )}

      {error && <p className="learn-alert" role="alert">{error}</p>}

      {outcome && !feedbackOpen && (
        <div className="learn-result">
          <p className="learn-verdict">답변이 저장되었어요 ✓{text && <span className="learn-said">“{text}”</span>}</p>
          <div className="learn-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setFeedbackOpen(true)}>
              피드백 보기
            </button>
          </div>
        </div>
      )}

      {outcome && feedbackOpen && (
        <div className="learn-result">
          {!outcome.revealed && (
            <>
              <p className="learn-verdict">
                <Stars value={outcome.stars} />
                {text && <span className="learn-said">“{text}”</span>}
              </p>
              {outcome.feedback && <p>{outcome.feedback}</p>}
              {outcome.corrected && (
                <p>
                  고친 문장: <strong lang={lang}>{outcome.corrected}</strong>
                </p>
              )}
            </>
          )}
          <p className="learn-key">
            <span>{answerLabel}</span>
            {item.kind === "listen" ? (
              <>
                <span className="learn-model">
                  <SpeakButton text={outcome.reveal.note ?? ""} compact label="Listen again" />
                  <strong>{outcome.reveal.note}</strong>
                </span>
                <span>{outcome.reveal.answer}</span>
              </>
            ) : (
              <span className="learn-model">
                <SpeakButton text={outcome.reveal.answer} compact label="Listen" />
                <strong>{outcome.reveal.answer}</strong>
              </span>
            )}
          </p>
          {item.kind === "fix" && outcome.reveal.note && <p className="learn-note">{outcome.reveal.note}</p>}
          {item.kind === "listen" ? (
            <RepeatTwice id={`${item.id}:repeat`} sentence={outcome.reveal.note ?? ""} lesson={lesson} />
          ) : item.kind === "speak" || item.kind === "converse" ? (
            <p className="learn-instruction">예문을 외우지 말고 본인 이야기로 바꿔 말해 보세요.</p>
          ) : item.kind === "extend" ? (
            <p className="learn-instruction">다른 부분도 바꿔서 한 번 더 말해 보세요.</p>
          ) : item.kind === "repeat" ? (
            outcome.revealed || outcome.stars < 5 ? (
              <p className="learn-instruction">문장을 다시 듣고 한 번 더 따라 말해 보세요.</p>
            ) : null
          ) : outcome.revealed || (!outcome.revealed && outcome.verdict !== "correct") ? (
            <p className="learn-instruction">정답을 듣고 두 번 따라 말한 뒤, 혼자 다시 말해 보세요.</p>
          ) : null}
          <div className="learn-actions">
            <button type="button" className="btn btn-secondary" onClick={again}>
              Try again
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

/** After a listening item: say the English sentence back twice, each try scored. */
function RepeatTwice({ id, sentence, lesson }: { id: string; sentence: string; lesson: number }) {
  const voice = useContext(VoiceContext)!;
  const [tries, setTries] = useState<{ said: string; stars: number; feedback: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mine = voice.activeId === id;
  const otherBusy = voice.activeId !== null && !mine;
  const done = tries.length >= 2;

  const toggle = async () => {
    if (!mine || !voice.recording) {
      setError(null);
      await voice.begin(id, "en");
      return;
    }
    const said = await voice.finish();
    if (!said) {
      setError("말한 내용이 인식되지 않았어요. 마이크 가까이에서 다시 말해 보세요.");
      return;
    }
    setBusy(true);
    try {
      const r = await post<CheckResult>({ action: "check", lesson, itemId: id, answer: said, mode: "voice", usedHint: false });
      setTries((t) => [...t, { said, stars: r.stars, feedback: r.stars < 5 ? r.feedback : "" }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not check the answer.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="learn-repeat">
      <p className="learn-instruction">
        이제 영어 문장을 두 번 따라 말해 보세요. ({Math.min(tries.length, 2)}/2)
      </p>
      {tries.length > 0 && (
        <ol className="learn-repeat-tries">
          {tries.map((t, i) => (
            <li key={i}>
              <Stars value={t.stars} />
              <span className="learn-said" lang="en">“{t.said}”</span>
              {t.feedback && <span className="learn-repeat-feedback">{t.feedback}</span>}
            </li>
          ))}
        </ol>
      )}
      <div className="learn-actions">
        <SpeakButton text={sentence} compact label="Listen again" />
        <button
          type="button"
          className={`btn ${mine && voice.recording ? "btn-danger" : done ? "btn-secondary" : "btn-primary"}`}
          onClick={toggle}
          disabled={busy || otherBusy || (mine && voice.transcribing)}
        >
          {busy || (mine && voice.transcribing)
            ? "Checking…"
            : mine && voice.recording
              ? `■ Done (${voice.elapsedSec}s)`
              : done
                ? "🎤 한 번 더"
                : `🎤 따라 말하기 ${tries.length + 1}회`}
        </button>
      </div>
      {mine && voice.recording && (
        <p className="learn-live" aria-live="polite">
          <span className="learn-level" style={{ transform: `scaleX(${Math.max(0.05, voice.level)})` }} />
          {voice.liveText || "Listening… 따라 말해 보세요"}
        </p>
      )}
      {error && <p className="learn-alert" role="alert">{error}</p>}
    </div>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="learn-stars" role="img" aria-label={`5점 만점에 ${value}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? "learn-star-on" : "learn-star-off"} aria-hidden="true">
          ★
        </span>
      ))}
      <span className="learn-stars-num" aria-hidden="true">
        {value}/5
      </span>
    </span>
  );
}

function Prompt({
  item,
  showQuestion,
  setShowQuestion,
  audioOnly,
}: {
  item: PublicItem;
  showQuestion: boolean;
  setShowQuestion: (v: boolean) => void;
  /** Advanced weeks: the question text appears only after answering. */
  audioOnly?: boolean;
}) {
  if (item.kind === "listen") {
    return (
      <span className="learn-prompt learn-prompt-row">
        <SpeakButton text={item.audio ?? ""} label="Listen" />
        <SpeakButton text={item.audio ?? ""} label="Slowly" slow />
      </span>
    );
  }
  if (item.kind === "converse" || item.kind === "speak") {
    return (
      <span className="learn-prompt learn-prompt-row">
        <SpeakButton text={item.prompt} label="Question" />
        {audioOnly ? (
          <span className="learn-audio-only">듣고 답하기 · 질문은 답한 뒤에 보여요</span>
        ) : showQuestion ? (
          <span lang="en">{item.prompt}</span>
        ) : (
          <button type="button" className="btn btn-ghost learn-show" onClick={() => setShowQuestion(true)}>
            질문 보기
          </button>
        )}
      </span>
    );
  }
  if (item.kind === "repeat") {
    return (
      <span className="learn-prompt learn-prompt-row">
        <SpeakButton text={item.prompt} label="Listen" />
        <SpeakButton text={item.prompt} label="Slowly" slow />
        <strong lang="en">{item.prompt}</strong>
      </span>
    );
  }
  if (item.kind === "extend") {
    return (
      <span className="learn-prompt">
        <span className="learn-model">
          <SpeakButton text={item.prompt} compact label={item.prompt} />
          <strong lang="en">{item.prompt}</strong>
        </span>
      </span>
    );
  }
  if (item.kind === "fix") {
    return (
      <span className="learn-prompt learn-prompt-row">
        <SpeakButton text={item.prompt} compact label={item.prompt} />
        <span lang="en" className="learn-wrong">
          {item.prompt}
        </span>
      </span>
    );
  }
  return (
    <span className="learn-prompt" lang="ko">
      {item.prompt}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Section D: first try, with keywords, without notes
// ---------------------------------------------------------------------------

function groupSpeaking(items: PublicItem[]) {
  const groups: { id: string; steps: PublicItem[] }[] = [];
  for (const it of items) {
    const id = it.id.split(":")[0];
    const g = groups.find((x) => x.id === id) ?? (groups.push({ id, steps: [] }), groups[groups.length - 1]);
    g.steps.push(it);
  }
  return groups;
}

/** What the box above the exercises says, from the Novice Course's week 7 up. */
const STAGE_INTRO: Partial<Record<Stage, { title: string; body: string }>> = {
  im: { title: "심화 단계 · Weeks 7–12", body: "채점이 더 엄격하고, 도전 문제가 추가돼요." },
  ih: {
    title: "중급 과정 · IM3–IH 목표",
    body: "모든 답변은 IM3–IH 기준으로 채점해요. 짧은 문장을 because, so, when 같은 말로 이어서, 이유와 구체적인 내용까지 말해 보세요.",
  },
  al: {
    title: "심화 과정 · AL 목표",
    body: "모든 답변은 AL 기준으로 채점해요. 짧은 문장을 나열하지 말고, 구체적인 내용과 연결어를 넣어 문단으로 말해 보세요.",
  },
};

/** The Intermediate Course asks for an IM3-IH answer: about a minute, in connected sentences. */
const STEP_INFO_IH: Record<string, string> = {
  first: "위 질문에 영어로 답하세요. 질문은 소리로만 들어요. 도입 → 구체적인 내용 → 이유나 있었던 일 순서로, 40초 이상 말해 보세요. 답한 뒤에 모범 답변을 볼 수 있어요.",
  keywords:
    "같은 질문에 다시 답해요. 모범 답변에서 쓰고 싶은 표현 세 개를 골라 아래 칸에 적고, 내 이야기에 넣어 말하세요.",
  nonotes:
    "같은 질문에 마지막으로 한 번 더 답해요. 모범 답변과 메모를 보지 말고 말하세요. 목표: 60초 이상 (7문장 이상) because, so, when 같은 연결어로 문장을 이어서 말하기.",
};

/** The Advanced Full Course asks for a full AL-length answer. */
const STEP_INFO_AL: Record<string, string> = {
  first: "위 질문에 영어로 답하세요. 질문은 소리로만 들어요. 도입 → 구체적인 내용 → 예나 사건 → 마무리 순서로, 최소 60초 이상 말해 보세요. 답한 뒤에 모범 답변을 볼 수 있어요.",
  keywords:
    "같은 질문에 다시 답해요. 모범 답변에서 쓰고 싶은 표현 세 개(연결어, 연어, 시제 표현)를 골라 아래 칸에 적고, 내 이야기에 넣어 말하세요.",
  nonotes:
    "같은 질문에 마지막으로 한 번 더 답해요. 모범 답변과 메모를 보지 말고 말하세요. 목표: 90–120초 동안 (10문장 이상) 시제를 정확하게 지키면서 문단으로 말하기.",
};

/** The Novice Course's weeks 7-12 ask for a longer answer on the last try. */
const STEP_INFO_ADVANCED: Record<string, string> = {
  first: "위 질문에 영어로 답하세요. 질문은 소리로만 들어요. 아는 만큼 최대한 길게 말해 보세요. 답한 뒤에 모범 답변을 볼 수 있어요.",
  nonotes:
    "같은 질문에 마지막으로 한 번 더 답해요. 모범 답변과 키워드를 보지 말고 혼자 말하세요. 목표: 45–60초 동안 (5문장 이상) because, so, then 같은 연결어와 구체적인 예를 넣어 멈추지 않고 말하기.",
};

const STAGE_STEPS: Record<Stage, Record<string, string>> = {
  beginner: {},
  im: STEP_INFO_ADVANCED,
  ih: STEP_INFO_IH,
  al: STEP_INFO_AL,
};

const STEP_INFO: Record<string, { label: string; ko: string }> = {
  first: {
    label: "1 · 처음 답하기",
    ko: "위 질문에 영어로 답하세요. 완벽하지 않아도 괜찮아요. 아는 단어로 최대한 말해 보세요. 답한 뒤에 모범 답변을 볼 수 있어요.",
  },
  keywords: {
    label: "2 · 키워드 보며 다시 답하기",
    ko: "같은 질문에 다시 답해요. 모범 답변에서 쓰고 싶은 단어 세 개를 골라 아래 칸에 적고, 그 단어를 보면서 다시 말하세요.",
  },
  nonotes: {
    label: "3 · 혼자 다시 답하기",
    ko: "같은 질문에 마지막으로 한 번 더 답해요. 이번에는 모범 답변과 키워드를 보지 말고 혼자 말하세요. 목표: 20–30초 동안 (3–4문장) 멈추지 않고 말하기.",
  },
};

function SpeakingQuestion({
  id,
  steps,
  optional,
  ...shared
}: Shared & { id: string; steps: PublicItem[]; optional: boolean }) {
  const question = steps[0]?.prompt ?? "";
  const storageKey = `opic-learn-keywords-${shared.lesson}-${id}`;
  const [keywords, setKeywords] = useState<string[]>(["", "", ""]);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (Array.isArray(saved)) setKeywords([0, 1, 2].map((i) => String(saved[i] ?? "")));
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  const setKeyword = (i: number, v: string) => {
    const next = keywords.map((k, j) => (j === i ? v : k));
    setKeywords(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  // Each try opens once the one before it has been attempted.
  const tried = (step: PublicItem) => Boolean(shared.progress[step.id]);
  const visible = steps.filter((_, i) => i === 0 || tried(steps[i - 1]));

  return (
    <section className="card learn-block">
      <h2>
        {id} · Speaking question{optional ? " (extra)" : ""}
      </h2>
      <p className="learn-instruction">같은 질문에 세 번 답해요: ① 처음 답하기 → ② 키워드 보며 다시 답하기 → ③ 혼자 다시 답하기. 예문을 외우지 말고 본인 이야기로 답하세요.</p>
      <p className="learn-prompt-row" style={{ margin: "0 0 1rem" }}>
        <SpeakButton text={question} label="Play question" />
        {shared.advanced && !tried(steps[0]) ? (
          <span className="learn-audio-only">듣고 답하기 · 질문은 처음 답한 뒤에 보여요</span>
        ) : showText ? (
          <strong lang="en">{question}</strong>
        ) : (
          <button type="button" className="btn btn-ghost learn-show" onClick={() => setShowText(true)}>
            질문 보기
          </button>
        )}
      </p>
      <ol className="learn-items">
        {visible.map((step) => {
          const key = step.id.split(":")[1];
          const info = STEP_INFO[key];
          return (
            <ItemCard
              key={step.id}
              item={step}
              label={info.label}
              hidePrompt
              multiline
              {...shared}
              before={
                <>
                  <p className="learn-instruction" style={{ margin: "0.25rem 0 0.5rem" }}>
                    {STAGE_STEPS[shared.stage][key] || info.ko}
                  </p>
                  {key === "keywords" && (
                    <div className="learn-keywords">
                      {keywords.map((k, i) => (
                        <input
                          key={i}
                          type="text"
                          value={k}
                          placeholder={`Keyword ${i + 1}`}
                          aria-label={`Keyword ${i + 1}`}
                          onChange={(e) => setKeyword(i, e.target.value)}
                        />
                      ))}
                    </div>
                  )}
                </>
              }
            />
          );
        })}
      </ol>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Homework
// ---------------------------------------------------------------------------

function Homework({
  lesson,
  lines,
  progress,
  onToggle,
}: {
  lesson: number;
  lines: string[];
  progress: Record<string, ItemProgress>;
  onToggle: (itemId: string, mark: Mark | "done", answer: string) => void;
}) {
  const [done, setDone] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(lines.map((_, i) => [`HW${i + 1}`, progress[`HW${i + 1}`]?.mark === "done"])),
  );
  const [error, setError] = useState<string | null>(null);

  const toggle = async (id: string, value: boolean) => {
    setDone((d) => ({ ...d, [id]: value }));
    try {
      await post({ action: "homework", lesson, itemId: id, done: value });
      if (value) onToggle(id, "done", "");
    } catch (e) {
      setDone((d) => ({ ...d, [id]: !value }));
      setError(e instanceof Error ? e.message : "Could not save.");
    }
  };

  if (lines.length === 0) return null;
  return (
    <Block title="Homework" ko="숙제 — 다음 수업 전에 해 보세요">
      <ul className="learn-homework">
        {lines.map((line, i) => {
          const id = `HW${i + 1}`;
          return (
            <li key={id}>
              <label>
                <input type="checkbox" checked={done[id] ?? false} onChange={(e) => toggle(id, e.target.checked)} />
                <span>{line}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {error && <p className="learn-alert">{error}</p>}
    </Block>
  );
}
