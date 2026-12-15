import "server-only";

import { prisma } from "@/lib/prisma";
import { betterMark } from "@/lib/learn/check";
import type { ItemProgress, Mark } from "@/lib/learn/types";

export async function recordAttempt(
  userId: string,
  lesson: number,
  itemId: string,
  result: { mark: Mark; answer: string; verdict?: string; feedback?: string },
): Promise<void> {
  const where = { userId_lesson_itemId: { userId, lesson, itemId } };
  const existing = await prisma.learnProgress.findUnique({ where, select: { bestMark: true } });
  const data = {
    mark: result.mark,
    bestMark: betterMark(existing?.bestMark, result.mark),
    lastAnswer: result.answer.slice(0, 2000),
    lastVerdict: result.verdict ?? null,
    lastFeedback: result.feedback ?? null,
  };
  await prisma.learnProgress.upsert({
    where,
    create: { userId, lesson, itemId, attempts: 1, ...data },
    update: { attempts: { increment: 1 }, ...data },
  });
}

export async function setHomework(userId: string, lesson: number, itemId: string, done: boolean): Promise<void> {
  if (done) {
    await prisma.learnProgress.upsert({
      where: { userId_lesson_itemId: { userId, lesson, itemId } },
      create: { userId, lesson, itemId, mark: "done", bestMark: "done", attempts: 1 },
      update: { mark: "done", bestMark: "done" },
    });
  } else {
    await prisma.learnProgress.deleteMany({ where: { userId, lesson, itemId } });
  }
}

export async function lessonProgress(userId: string, lesson: number): Promise<ItemProgress[]> {
  const rows = await prisma.learnProgress.findMany({
    where: { userId, lesson },
    select: { itemId: true, bestMark: true, attempts: true, lastAnswer: true },
  });
  return rows.map((r) => ({
    itemId: r.itemId,
    mark: r.bestMark as ItemProgress["mark"],
    attempts: r.attempts,
    lastAnswer: r.lastAnswer,
  }));
}

/** For the course map: each lesson's saved rows, keyed by lesson number. */
export async function courseProgress(userId: string): Promise<Map<number, { itemId: string; mark: string }[]>> {
  const rows = await prisma.learnProgress.findMany({
    where: { userId },
    select: { lesson: true, itemId: true, bestMark: true },
  });
  const out = new Map<number, { itemId: string; mark: string }[]>();
  for (const r of rows) {
    const list = out.get(r.lesson) ?? [];
    list.push({ itemId: r.itemId, mark: r.bestMark });
    out.set(r.lesson, list);
  }
  return out;
}
