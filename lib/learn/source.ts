/**
 * How one hand-written lesson (Intermediate or Advanced Course) is written down.
 * Each lesson-NN.ts holds only what is new in it; lib/learn/build.ts expands it
 * into the same Lesson shape the Novice Course uses (ids, the B01-B30 order,
 * the review).
 *
 * Pairs are always [Korean, English]. scripts/check-course.mjs checks the
 * counts and lengths.
 */

export type Pair = [ko: string, en: string];

export interface LessonSource {
  title: string;
  titleKo: string;
  objective: string;
  objectiveKo: string;
  /** Korean explanation of the patterns and why they matter for the course's target level. */
  grammarNote: string;
  /** 5 patterns. They are also B01-B05, and the first 3 open the next lesson as its review. */
  board: { pattern: string; ko: string; en: string }[];
  /** One sentence grown in three steps. */
  build: [string, string, string];
  /** 10 sentences on the board's patterns, two per pattern in order: A01-A10, again as B11-B20. */
  change: Pair[];
  /** 15 more: B06-B10, then B21-B30. */
  translate: Pair[];
  /** 5 sentences heard, not seen: C01-C05. */
  listening: Pair[];
  /** 10 [question, example answer]: C06-C15. */
  conversation: [question: string, example: string][];
  /** 2 [question, model answer]: D01-D02. */
  speaking: [question: string, model: string][];
  /** 8 [wrong, correct, Korean explanation]: E01-E08. */
  mistakes: [wrong: string, correct: string, explanation: string][];
  challenge: {
    /** 5 long translations: BX1-BX5. */
    translate: Pair[];
    /** 2 multi-part questions: CX1-CX2. */
    converse: [question: string, example: string][];
  };
  /** 4 lines, in Korean. */
  homework: string[];
  /** Lessons 32 and 35: 15 [question, model answer]. */
  mock?: { name: string; questions: [question: string, model: string][] };
}
