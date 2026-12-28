import Link from "next/link";
import { notFound } from "next/navigation";

import { LessonRunner } from "@/components/learn/LessonRunner";
import { requireUser } from "@/lib/auth";
import { COURSES, getLesson, lessonLabel, publicItems, savedNumber, stageOf } from "@/lib/learn/content";
import { LESSON_NOTES } from "@/lib/learn/notes";
import { lessonProgress } from "@/lib/learn/progress";
import type { CourseId } from "@/lib/learn/types";

/** The lesson a course's URL names, e.g. ("advanced", "3"). */
function lessonFromUrl(course: CourseId, raw: string) {
  return /^\d{1,2}$/.test(raw) ? getLesson(savedNumber(course, Number(raw))) : null;
}

export function lessonTitle(course: CourseId, raw: string): string {
  const lesson = lessonFromUrl(course, raw);
  return lesson ? `Lesson ${lessonLabel(lesson.number)}: ${lesson.title} — OPIc Mock` : "Lesson — OPIc Mock";
}

/** One lesson of any course. */
export async function LessonScreen({ course, raw }: { course: CourseId; raw: string }) {
  const { href, weeks } = COURSES[course];
  // Signed-out visitors go to sign-in before anything about the lesson is read.
  const user = await requireUser(`${href}/${encodeURIComponent(raw)}`);

  const lesson = lessonFromUrl(course, raw);
  if (!lesson) notFound();

  const progress = await lessonProgress(user.id, lesson.number).catch(() => []);
  const all = weeks.flatMap((w) => w.lessons);
  const nextLesson = all.find((l) => l.number === lesson.number + 1);

  return (
    <main style={{ maxWidth: 880, margin: "0 auto", padding: "2rem 1.25rem 5rem" }}>
      <p style={{ margin: "0 0 1rem", fontSize: "0.875rem" }}>
        <Link href={href} className="nav-link" style={{ padding: 0 }}>
          ← Course map
        </Link>
      </p>
      <p className="learn-kicker">
        {course === "advanced" ? "Advanced · " : course === "intermediate" ? "Intermediate · " : ""}Week {lesson.week} · Lesson {lessonLabel(lesson.number)}
      </p>
      <h1 style={{ fontSize: "1.875rem", lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 0.25rem", fontWeight: 650 }}>
        {lesson.title}
      </h1>
      <p style={{ margin: "0 0 0.75rem", fontSize: "1.0625rem", color: "var(--text-secondary)" }}>{lesson.titleKo}</p>
      <p style={{ margin: "0 0 2rem", color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
        Goal: {lesson.objective}
        {lesson.objectiveKo && <span style={{ display: "block" }}>목표: {lesson.objectiveKo}</span>}
      </p>

      <LessonRunner
        lesson={{
          number: lesson.number,
          grammarNote: lesson.grammarNote,
          board: lesson.board,
          homework: lesson.homework,
          courseHref: href,
          stage: stageOf(lesson),
          ...(lesson.mock ? { mockName: lesson.mock.name } : {}),
          ...(LESSON_NOTES[lesson.number] ? { notes: LESSON_NOTES[lesson.number] } : {}),
        }}
        items={publicItems(lesson)}
        initialProgress={progress}
        next={nextLesson && nextLesson.available ? { label: lessonLabel(nextLesson.number), title: nextLesson.title } : null}
      />
    </main>
  );
}
