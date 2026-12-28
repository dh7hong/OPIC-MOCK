import type { Lesson } from "../types";
import type { AdvancedSource, Pair } from "./source";

import lesson01 from "./lesson-01";
import lesson02 from "./lesson-02";
import lesson03 from "./lesson-03";
import lesson04 from "./lesson-04";
import lesson05 from "./lesson-05";
import lesson06 from "./lesson-06";
import lesson07 from "./lesson-07";
import lesson08 from "./lesson-08";
import lesson09 from "./lesson-09";
import lesson10 from "./lesson-10";
import lesson11 from "./lesson-11";
import lesson12 from "./lesson-12";
import lesson13 from "./lesson-13";
import lesson14 from "./lesson-14";
import lesson15 from "./lesson-15";
import lesson16 from "./lesson-16";
import lesson17 from "./lesson-17";
import lesson18 from "./lesson-18";
import lesson19 from "./lesson-19";
import lesson20 from "./lesson-20";
import lesson21 from "./lesson-21";
import lesson22 from "./lesson-22";
import lesson23 from "./lesson-23";
import lesson24 from "./lesson-24";
import lesson25 from "./lesson-25";
import lesson26 from "./lesson-26";
import lesson27 from "./lesson-27";
import lesson28 from "./lesson-28";
import lesson29 from "./lesson-29";
import lesson30 from "./lesson-30";
import lesson31 from "./lesson-31";
import lesson32 from "./lesson-32";
import lesson33 from "./lesson-33";
import lesson34 from "./lesson-34";
import lesson35 from "./lesson-35";
import lesson36 from "./lesson-36";

/**
 * The Advanced Full Course: 36 lessons (12 weeks of 3) aimed at AL, in the
 * Novice Course's format. Hand-written; the curriculum importer never touches it.
 */
const SOURCES: AdvancedSource[] = [
  lesson01, lesson02, lesson03, lesson04, lesson05, lesson06,
  lesson07, lesson08, lesson09, lesson10, lesson11, lesson12,
  lesson13, lesson14, lesson15, lesson16, lesson17, lesson18,
  lesson19, lesson20, lesson21, lesson22, lesson23, lesson24,
  lesson25, lesson26, lesson27, lesson28, lesson29, lesson30,
  lesson31, lesson32, lesson33, lesson34, lesson35, lesson36,
];

/**
 * Saved progress is keyed by lesson number alone, so this course's lessons are
 * stored as 101-136 and shown as 1-36.
 */
export const ADVANCED_OFFSET = 100;

const pad = (n: number) => String(n).padStart(2, "0");
const toItems = (prefix: string, pairs: Pair[], from = 1) =>
  pairs.map(([ko, en], i) => ({ id: `${prefix}${pad(from + i)}`, ko, en }));

/** Two sentences per pattern become one round through every pattern, then another. */
const interleave = (pairs: Pair[]): Pair[] => [
  ...pairs.filter((_, i) => i % 2 === 0),
  ...pairs.filter((_, i) => i % 2 === 1),
];

function build(source: AdvancedSource, index: number): Lesson {
  const n = index + 1;
  // Each lesson opens with last lesson's first three patterns; a mock exam opens with the exam.
  const previous = source.mock ? undefined : SOURCES[index - 1];
  const board = source.board.map((b): Pair => [b.ko, b.en]);
  return {
    number: ADVANCED_OFFSET + n,
    week: Math.floor(index / 3) + 1,
    title: source.title,
    titleKo: source.titleKo,
    objective: source.objective,
    objectiveKo: source.objectiveKo,
    grammarNote: source.grammarNote,
    review: (previous?.board ?? []).slice(0, 3).map(({ ko, en }) => ({ ko, en })),
    board: source.board,
    build: source.build,
    a: toItems("A", source.change),
    b: toItems("B", [
      ...board,
      ...source.translate.slice(0, 5),
      ...interleave(source.change),
      ...interleave(source.translate.slice(5)),
    ]),
    listening: source.listening.map(([ko, en], i) => ({ id: `C${pad(i + 1)}`, ko, en })),
    conversation: source.conversation.map(([question, example], i) => ({ id: `C${pad(i + 6)}`, question, example })),
    speaking: source.speaking.map(([question, model], i) => ({ id: `D${pad(i + 1)}`, question, model })),
    mistakes: source.mistakes.map(([wrong, correct, explanation], i) => ({
      id: `E${pad(i + 1)}`,
      wrong,
      correct,
      explanation,
    })),
    homework: source.homework,
    challenge: {
      translate: source.challenge.translate.map(([ko, en]) => ({ ko, en })),
      converse: source.challenge.converse.map(([question, example]) => ({ question, example })),
    },
    ...(source.mock
      ? {
          mock: {
            name: source.mock.name,
            questions: source.mock.questions.map(([question, model], i) => ({ id: `M${pad(i + 1)}`, question, model })),
          },
        }
      : {}),
  };
}

export const ADVANCED_LESSONS: Lesson[] = SOURCES.map(build);
