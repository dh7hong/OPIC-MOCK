import "server-only";

import { COURSE_DATA, LESSON_DATA } from "@/lib/learn/data";
import type { CourseWeek, ItemKind, Lesson, PublicItem, Reveal } from "@/lib/learn/types";

/**
 * The lesson data holds every answer, so it is only ever read on the server.
 * The browser gets prompts (publicItems) and asks the check API for an answer
 * after the student has tried the item.
 */

export const COURSE: CourseWeek[] = COURSE_DATA;

export function getLesson(number: number): Lesson | null {
  return (LESSON_DATA as Record<number, Lesson>)[number] ?? null;
}

export function lessonCount(): number {
  return COURSE.reduce((n, w) => n + w.lessons.length, 0);
}

/** An exercise with its answer: what the server checks against. */
export interface Item extends PublicItem {
  reveal: Reveal;
  /** Korean prompt for a translate item, or the question for the others: context for the checker. */
  context?: string;
}

/** The three tries the workbook asks for on each speaking question. */
export const SPEAKING_STEPS = ["first", "keywords", "nonotes"] as const;
export type SpeakingStep = (typeof SPEAKING_STEPS)[number];

/**
 * Every gradable exercise in a lesson, in the workbook's order. Core items
 * follow the teacher's pace note: 10 translations, 5 conversation questions,
 * 3 corrections, and D01; the rest are marked extra.
 */
export function lessonItems(lesson: Lesson): Item[] {
  const items: Item[] = [];
  const add = (id: string, kind: ItemKind, prompt: string, reveal: Reveal, extra = false, audio?: string) =>
    items.push({ id, kind, prompt, reveal, ...(extra ? { extra } : {}), ...(audio ? { audio } : {}) });

  // The workbook's mock-exam ids (A01, B01...) would clash with the sections', so they become M01-M15.
  lesson.mock?.questions.forEach((q, i) =>
    add(`M${String(i + 1).padStart(2, "0")}`, "speak", q.question, { answer: q.model }),
  );

  lesson.review.forEach((r, i) => add(`R${i + 1}`, "translate", r.ko, { answer: r.en }));
  lesson.a.forEach((a) => add(a.id, "translate", a.ko, { answer: a.en }));
  // Build a sentence: say each step back, then change one thing in the last.
  // Practice only, so it does not count toward the lesson's completion.
  lesson.build.forEach((s, i) => add(`S${i + 1}`, "repeat", s, { answer: s }, true));
  const last = lesson.build[lesson.build.length - 1];
  if (last) add(`S${lesson.build.length + 1}`, "extend", last, { answer: last }, true);

  lesson.b.forEach((b, i) => add(b.id, "translate", b.ko, { answer: b.en }, i >= 10));
  lesson.listening.forEach((c) => {
    add(c.id, "listen", "", { answer: c.ko, note: c.en }, false, c.en);
    // Then say the English back twice. No prompt: the sentence stays hidden until the meaning is answered.
    add(`${c.id}:repeat`, "repeat", "", { answer: c.en }, true);
  });
  lesson.conversation.forEach((c, i) => add(c.id, "converse", c.question, { answer: c.example }, i >= 5));
  lesson.speaking.forEach((d, i) => {
    for (const step of SPEAKING_STEPS) add(`${d.id}:${step}`, "speak", d.question, { answer: d.model }, i > 0);
  });
  lesson.mistakes.forEach((e, i) =>
    add(e.id, "fix", e.wrong, { answer: e.correct, note: e.explanation }, i >= 3),
  );
  return items;
}

export function findItem(lesson: Lesson, id: string): Item | null {
  return lessonItems(lesson).find((i) => i.id === id) ?? null;
}

/** The prompt side only, safe to send to the browser. */
export function publicItems(lesson: Lesson): PublicItem[] {
  return lessonItems(lesson).map(({ id, kind, prompt, extra, audio }) => ({
    id,
    kind,
    prompt,
    ...(extra ? { extra } : {}),
    ...(audio ? { audio } : {}),
  }));
}

/** Ids that count toward a lesson's completion: the core items. */
export function coreItemIds(lesson: Lesson): string[] {
  return lessonItems(lesson)
    .filter((i) => !i.extra)
    .map((i) => i.id);
}

export function homeworkId(index: number): string {
  return `HW${index + 1}`;
}
