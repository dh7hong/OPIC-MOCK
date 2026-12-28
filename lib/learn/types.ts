/**
 * The courses' shared types. The Novice Course's lesson data is generated from
 * the curriculum's Word editions by scripts/import-curriculum.py into
 * lib/learn/data; the Intermediate Course and the Advanced Full Course are
 * hand-written in lib/learn/intermediate and lib/learn/advanced.
 */

/** Everything in one lesson, answers included. Server only: see content.ts. */
export interface Lesson {
  /** What progress is saved under: 1-36 in the Novice Course, 201-236 in the Intermediate Course, 101-136 in the Advanced Full Course. */
  number: number;
  week: number;
  title: string;
  titleKo: string;
  objective: string;
  objectiveKo: string;
  /** The teacher's Korean grammar explanation for the board. */
  grammarNote: string;
  /** Last lesson's sentences, said again at the start. */
  review: { ko: string; en: string }[];
  board: { pattern: string; ko: string; en: string }[];
  /** One sentence grown in three steps. */
  build: string[];
  a: { id: string; ko: string; en: string }[];
  b: { id: string; ko: string; en: string }[];
  listening: { id: string; en: string; ko: string }[];
  conversation: { id: string; question: string; example: string }[];
  speaking: { id: string; question: string; model: string }[];
  mistakes: { id: string; wrong: string; correct: string; explanation: string }[];
  homework: string[];
  /** Hand-written courses only; the Novice Course's are in challenge.ts. */
  challenge?: {
    translate: { ko: string; en: string }[];
    converse: { question: string; example: string }[];
  };
  /** Lessons 32 and 35 open with a 15-question mock exam. */
  mock?: { name: string; questions: { id: string; question: string; model: string }[] };
}

export interface CourseWeek {
  week: number;
  lessons: { number: number; title: string; available: boolean }[];
}

export type CourseId = "full" | "intermediate" | "advanced";

/**
 * How demanding a lesson is:
 *  beginner  Novice Course weeks 1-6: hints, the question can be read, lenient marking
 *  im        Novice Course weeks 7-12: no hints, audio-only questions, stricter marking
 *  ih        the whole Intermediate Course: as im, but answers are judged against IM3-IH
 *  al        the whole Advanced Full Course: as im, but answers are judged against AL
 */
export type Stage = "beginner" | "im" | "ih" | "al";

/**
 * The kinds of exercise, and what the student is asked to produce:
 *  translate   Korean prompt -> English sentence (A, B, and the review)
 *  listen      English heard  -> its Korean meaning (C01-C05)
 *  converse    English question -> a true English answer about themselves (C06-C15)
 *  speak       OPIc question  -> a short spoken answer (D)
 *  fix         wrong sentence -> the corrected sentence (E)
 *  repeat      English sentence, heard and shown -> said back aloud (A, build a sentence)
 *  extend      the last built sentence -> said again with one thing changed (A, build a sentence)
 */
export type ItemKind = "translate" | "listen" | "converse" | "speak" | "fix" | "repeat" | "extend";

/**
 * One exercise as the browser sees it: the prompt only. The answer, model and
 * explanation stay on the server until the student has tried the item.
 */
export interface PublicItem {
  /** Unique within the lesson, e.g. "A03", "B12", "C02", "D01:nonotes", "M07" for a mock-exam question, or "S2" for a build-a-sentence step. */
  id: string;
  kind: ItemKind;
  /** Korean prompt (translate), wrong sentence (fix), question (converse, speak), or the sentence to say (repeat, extend). */
  prompt: string;
  /** For listen: the English sentence, which the browser reads aloud. Shown only after answering. */
  audio?: string;
  /** Extension exercise rather than core. */
  extra?: boolean;
}

/** What the server reveals after an attempt. */
export interface Reveal {
  /** The expected answer, example response, or model answer. */
  answer: string;
  /** listen: the sentence heard. fix: the Korean explanation. */
  note?: string;
}

/** independent = right with no help; hint = right after a hint; retry = wrong or revealed. */
export type Mark = "independent" | "hint" | "retry";

export type Verdict = "correct" | "close" | "incorrect";

export interface CheckResult {
  verdict: Verdict;
  /** Score from 0 to 5 stars. */
  stars: number;
  /** Short Korean feedback for a beginner. Empty for an exact match. */
  feedback: string;
  /** The student's own sentence, corrected, when it had an error. */
  corrected?: string;
  reveal: Reveal;
  mark: Mark;
}

/** One saved row of progress, as sent to the lesson page. */
export interface ItemProgress {
  itemId: string;
  mark: Mark | "done";
  attempts: number;
  lastAnswer: string;
}
