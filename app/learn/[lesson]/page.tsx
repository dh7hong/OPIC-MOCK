import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LessonGate } from "@/components/learn/LessonGate";
import { LessonRunner } from "@/components/learn/LessonRunner";
import { requireUser } from "@/lib/auth";
import { COURSE, getLesson, isAdvanced, publicItems } from "@/lib/learn/content";
import { LESSON_NOTES } from "@/lib/learn/notes";
import { lessonProgress } from "@/lib/learn/progress";

export const dynamic = "force-dynamic";

function parseLesson(raw: string): number | null {
  return /^\d{1,2}$/.test(raw) ? Number(raw) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }): Promise<Metadata> {
  const n = parseLesson((await params).lesson);
  const lesson = n ? getLesson(n) : null;
  return { title: lesson ? `Lesson ${lesson.number}: ${lesson.title} — OPIc Mock` : "Lesson — OPIc Mock" };
}

export default async function LessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const raw = (await params).lesson;
  // Signed-out visitors go to sign-in before anything about the lesson is read.
  const user = await requireUser(`/learn/${encodeURIComponent(raw)}`);

  const n = parseLesson(raw);
  const lesson = n ? getLesson(n) : null;
  if (!lesson) notFound();

  const progress = await lessonProgress(user.id, lesson.number).catch(() => []);
  const all = COURSE.flatMap((w) => w.lessons);
  const nextLesson = all.find((l) => l.number === lesson.number + 1);

  return (
    <main style={{ maxWidth: 880, margin: "0 auto", padding: "2rem 1.25rem 5rem" }}>
      <p style={{ margin: "0 0 1rem", fontSize: "0.875rem" }}>
        <Link href="/learn" className="nav-link" style={{ padding: 0 }}>
          ← Course map
        </Link>
      </p>
      <p className="learn-kicker">
        Week {lesson.week} · Lesson {lesson.number}
      </p>
      <h1 style={{ fontSize: "1.875rem", lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 0.25rem", fontWeight: 650 }}>
        {lesson.title}
      </h1>
      <p style={{ margin: "0 0 0.75rem", fontSize: "1.0625rem", color: "var(--text-secondary)" }}>{lesson.titleKo}</p>
      <p style={{ margin: "0 0 2rem", color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
        Goal: {lesson.objective}
        {lesson.objectiveKo && <span style={{ display: "block" }}>목표: {lesson.objectiveKo}</span>}
      </p>

      <LessonGate sessionId={user.sessionId}>
      <LessonRunner
        lesson={{
          number: lesson.number,
          grammarNote: lesson.grammarNote,
          board: lesson.board,
          homework: lesson.homework,
          advanced: isAdvanced(lesson),
          ...(lesson.mock ? { mockName: lesson.mock.name } : {}),
          ...(LESSON_NOTES[lesson.number] ? { notes: LESSON_NOTES[lesson.number] } : {}),
        }}
        items={publicItems(lesson)}
        initialProgress={progress}
        next={nextLesson && nextLesson.available ? { number: nextLesson.number, title: nextLesson.title } : null}
      />
      </LessonGate>
    </main>
  );
}
