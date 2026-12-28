import type { LessonSource, Pair } from "./source";
import type { Lesson } from "./types";

const pad = (n: number) => String(n).padStart(2, "0");
const toItems = (prefix: string, pairs: Pair[], from = 1) =>
  pairs.map(([ko, en], i) => ({ id: `${prefix}${pad(from + i)}`, ko, en }));

/** Two sentences per pattern become one round through every pattern, then another. */
const interleave = (pairs: Pair[]): Pair[] => [
  ...pairs.filter((_, i) => i % 2 === 0),
  ...pairs.filter((_, i) => i % 2 === 1),
];

function build(source: LessonSource, index: number, sources: LessonSource[], offset: number): Lesson {
  const n = index + 1;
  // Each lesson opens with last lesson's first three patterns; a mock exam opens with the exam.
  const previous = source.mock ? undefined : sources[index - 1];
  const board = source.board.map((b): Pair => [b.ko, b.en]);
  return {
    number: offset + n,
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

/** A hand-written course's lessons, saved as `offset` + 1, + 2 and so on. */
export function buildCourse(sources: LessonSource[], offset: number): Lesson[] {
  return sources.map((source, i) => build(source, i, sources, offset));
}
