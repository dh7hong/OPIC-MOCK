import "server-only";

import { prisma } from "@/lib/prisma";
import { studentScope, type CurrentUser } from "@/lib/auth";
import { COURSES, coreItemIds, courseOf, getLesson } from "@/lib/learn/content";
import type { CourseId } from "@/lib/learn/types";
import { OPIC_LEVELS, isOpicLevel, type OpicLevel } from "@/lib/opic";
import type { SessionMetrics } from "@/lib/metrics";

/**
 * Figures for the administrator dashboard. Everything is computed from the
 * stored attempts and course progress; nothing here is written back.
 */

export const INACTIVE_DAYS = 14;
const DAY = 24 * 3600 * 1000;

export type Kind = "en" | "ko" | "practice";

export interface AttemptRow {
  id: string;
  createdAt: Date;
  kind: Kind;
  practiceType: string | null;
  status: string;
  examinee: string | null;
  difficulty: number;
  estimatedLevel: string | null;
  levelRank: number | null;
  overallScore: number | null;
  fluencyScore: number | null;
  grammarScore: number | null;
  vocabularyScore: number | null;
  taskScore: number | null;
  coherenceScore: number | null;
  timeUsedSec: number;
  metrics: SessionMetrics | null;
}

export function kindOf(s: { answerLanguage: string; practiceType: string | null }): Kind {
  return s.practiceType ? "practice" : s.answerLanguage === "ko" ? "ko" : "en";
}

export const ATTEMPT_SELECT = {
  id: true,
  createdAt: true,
  answerLanguage: true,
  practiceType: true,
  status: true,
  examinee: true,
  difficulty: true,
  estimatedLevel: true,
  levelRank: true,
  overallScore: true,
  fluencyScore: true,
  grammarScore: true,
  vocabularyScore: true,
  taskScore: true,
  coherenceScore: true,
  timeUsedSec: true,
  metrics: true,
} as const;

export function toAttempt(s: {
  id: string;
  createdAt: Date;
  answerLanguage: string;
  practiceType: string | null;
  status: string;
  examinee: string | null;
  difficulty: number;
  estimatedLevel: string | null;
  levelRank: number | null;
  overallScore: number | null;
  fluencyScore: number | null;
  grammarScore: number | null;
  vocabularyScore: number | null;
  taskScore: number | null;
  coherenceScore: number | null;
  timeUsedSec: number;
  metrics: unknown;
}): AttemptRow {
  return { ...s, kind: kindOf(s), metrics: (s.metrics as SessionMetrics | null) ?? null };
}

// ---------------------------------------------------------------------------
// Courses (Novice, Intermediate and Advanced)
// ---------------------------------------------------------------------------

export interface CourseSummary {
  id: CourseId;
  /** Mean completion over every available lesson, 0–100. */
  overall: number;
  available: number;
  completed: number;
  started: number;
  perLesson: { number: number; title: string; percent: number }[];
  /** Answers marked on the student's best attempt at each exercise. */
  marks: { independent: number; hint: number; retry: number };
  homeworkDone: number;
  lastActivity: Date | null;
}

type ProgressRow = { lesson: number; itemId: string; bestMark: string; updatedAt: Date };

/** One course's figures, from a student's saved rows for all of them. */
export function summarizeCourse(all: ProgressRow[], id: CourseId): CourseSummary {
  const rows = all.filter((r) => courseOf(r.lesson).id === id);
  const byLesson = new Map<number, typeof rows>();
  for (const r of rows) byLesson.set(r.lesson, [...(byLesson.get(r.lesson) ?? []), r]);

  const perLesson: CourseSummary["perLesson"] = [];
  for (const week of COURSES[id].weeks) {
    for (const l of week.lessons) {
      const lesson = l.available ? getLesson(l.number) : null;
      if (!lesson) continue;
      const core = new Set(coreItemIds(lesson));
      const done = (byLesson.get(l.number) ?? []).filter(
        (r) => core.has(r.itemId) && (r.bestMark === "independent" || r.bestMark === "hint"),
      ).length;
      perLesson.push({ number: l.number, title: l.title, percent: core.size ? Math.round((done / core.size) * 100) : 0 });
    }
  }

  const marks = { independent: 0, hint: 0, retry: 0 };
  let homeworkDone = 0;
  let last: Date | null = null;
  for (const r of rows) {
    if (r.bestMark === "done") homeworkDone += 1;
    else if (r.bestMark in marks) marks[r.bestMark as keyof typeof marks] += 1;
    if (!last || r.updatedAt > last) last = r.updatedAt;
  }

  return {
    id,
    overall: perLesson.length ? Math.round(perLesson.reduce((s, l) => s + l.percent, 0) / perLesson.length) : 0,
    available: perLesson.length,
    completed: perLesson.filter((l) => l.percent >= 100).length,
    started: perLesson.filter((l) => l.percent > 0).length,
    perLesson,
    marks,
    homeworkDone,
    lastActivity: last,
  };
}

// ---------------------------------------------------------------------------
// Exams
// ---------------------------------------------------------------------------

export interface KindSummary {
  count: number;
  graded: AttemptRow[];
  first: AttemptRow | null;
  latest: AttemptRow | null;
  best: AttemptRow | null;
  /** Latest overall score minus the first. */
  change: number | null;
}

export function summarizeKind(attempts: AttemptRow[], kind: Kind, practiceType?: string): KindSummary {
  const mine = attempts
    .filter((a) => a.kind === kind && (practiceType === undefined || a.practiceType === practiceType))
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const graded = mine.filter((a) => a.overallScore !== null);
  const first = graded[0] ?? null;
  const latest = graded[graded.length - 1] ?? null;
  const best = graded.reduce<AttemptRow | null>(
    (b, a) => (b === null || (a.levelRank ?? -1) > (b.levelRank ?? -1) || ((a.levelRank ?? -1) === (b.levelRank ?? -1) && (a.overallScore ?? 0) > (b.overallScore ?? 0)) ? a : b),
    null,
  );
  return {
    count: mine.length,
    graded,
    first,
    latest,
    best,
    change: first && latest && first !== latest ? (latest.overallScore as number) - (first.overallScore as number) : null,
  };
}

export const RUBRIC_KEYS = [
  ["fluencyScore", "Fluency"],
  ["grammarScore", "Grammar"],
  ["vocabularyScore", "Vocabulary"],
  ["taskScore", "Task completion"],
  ["coherenceScore", "Coherence"],
] as const;

/** The rubric criterion with the lowest mean over the latest few graded attempts. */
export function weakestCriterion(graded: AttemptRow[], recent = 3): { label: string; mean: number } | null {
  const pick = graded.slice(-recent);
  if (pick.length === 0) return null;
  let worst: { label: string; mean: number } | null = null;
  for (const [key, label] of RUBRIC_KEYS) {
    const vals = pick.map((a) => a[key]).filter((v): v is number => typeof v === "number");
    if (!vals.length) continue;
    const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
    if (!worst || mean < worst.mean) worst = { label, mean };
  }
  return worst;
}

export function lastActive(attempts: AttemptRow[], courses: CourseSummary[], joined: Date): Date {
  let last = joined;
  for (const a of attempts) if (a.createdAt > last) last = a.createdAt;
  for (const c of courses) if (c.lastActivity && c.lastActivity > last) last = c.lastActivity;
  return last;
}

export function daysSince(d: Date): number {
  return Math.floor((Date.now() - d.getTime()) / DAY);
}

export function withinDays(d: Date, days: number): boolean {
  return Date.now() - d.getTime() <= days * DAY;
}

export function levelIndex(level: string | null | undefined): number | null {
  return isOpicLevel(level) ? OPIC_LEVELS.indexOf(level as OpicLevel) : null;
}

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------

/** The students this member of staff may see: their own, or everyone for the administrator. */
export async function loadStudents(viewer: CurrentUser) {
  const users = await prisma.user.findMany({
    where: studentScope(viewer),
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      instructor: { select: { id: true, name: true, flag: true } },
      examSessions: { select: ATTEMPT_SELECT, orderBy: { createdAt: "asc" } },
      learnProgress: { select: { lesson: true, itemId: true, bestMark: true, updatedAt: true } },
    },
  });
  return users.map((u) => {
    const attempts = u.examSessions.map(toAttempt);
    const course = summarizeCourse(u.learnProgress, "full");
    const intermediate = summarizeCourse(u.learnProgress, "intermediate");
    const advanced = summarizeCourse(u.learnProgress, "advanced");
    return {
      id: u.id,
      email: u.email,
      name: u.name,
      createdAt: u.createdAt,
      instructor: u.instructor,
      attempts,
      course,
      intermediate,
      advanced,
      en: summarizeKind(attempts, "en"),
      ko: summarizeKind(attempts, "ko"),
      practice: summarizeKind(attempts, "practice"),
      lastActive: lastActive(attempts, [course, intermediate, advanced], u.createdAt),
    };
  });
}

export type StudentOverview = Awaited<ReturnType<typeof loadStudents>>[number];
