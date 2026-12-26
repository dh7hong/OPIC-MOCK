import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { canView, isStaff, requireUser } from "@/lib/auth";
import { ResultsView, type ResultsSession } from "@/components/ResultsView";
import { ensureKoreanQuestions } from "@/lib/translate";
import type { SessionMetrics } from "@/lib/metrics";
import type { Correction } from "@/lib/types";
import { getPracticeType } from "@/lib/practice";

export const dynamic = "force-dynamic";

function asStringArray(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

function asCorrections(v: unknown): Correction[] {
  if (!Array.isArray(v)) return [];
  return v.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const o = item as Record<string, unknown>;
    if (typeof o.original !== "string" || typeof o.improved !== "string") return [];
    return [
      {
        original: o.original,
        improved: o.improved,
        note: typeof o.note === "string" ? o.note : "",
      },
    ];
  });
}

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!process.env.DATABASE_URL) {
    return (
      <main style={{ maxWidth: 640, margin: "0 auto", padding: "4rem 1.25rem" }}>
        <h1 style={{ fontSize: "1.25rem" }}>No database configured</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Set <code>DATABASE_URL</code> and run <code>npm run db:push</code> to store and view
          results.
        </p>
        <Link href="/" className="btn btn-secondary">
          Back home
        </Link>
      </main>
    );
  }

  const user = await requireUser(`/results/${id}`);

  const row = await prisma.examSession.findUnique({
    where: { id },
    include: {
      answers: { orderBy: { index: "asc" } },
      user: { select: { id: true, instructorId: true, email: true, name: true } },
    },
  });

  // Someone else's attempt looks exactly like a missing one.
  if (!row || !canView(user, row.user)) notFound();

  // Sittings saved before questions were translated get their Korean
  // questions on first view; later views read them from the database. That
  // takes many seconds, so it is not awaited: the report shows straight away
  // and the translations are streamed in when they are ready.
  const pendingKo = row.answers.some((a) => !a.questionTextKo) ? ensureKoreanQuestions(row.id, row.answers) : undefined;

  const session: ResultsSession = {
    id: row.id,
    createdAt: row.createdAt.toISOString(),
    completedAt: row.completedAt?.toISOString() ?? null,
    examinee: row.examinee,
    answerLanguage: row.answerLanguage,
    practiceLabel: row.practiceType ? (getPracticeType(row.practiceType)?.labelKo ?? row.practiceType) : null,
    ...(isStaff(user) && row.userId !== user.id
      ? { ownerId: row.userId, owner: row.user ? `${row.user.name ? `${row.user.name} · ` : ""}${row.user.email}` : null }
      : {}),
    difficulty: row.difficulty,
    status: row.status,
    timeUsedSec: row.timeUsedSec,
    timeLimitSec: row.timeLimitSec,
    estimatedLevel: row.estimatedLevel,
    confidence: row.confidence,
    overallScore: row.overallScore,
    rubric: {
      fluency: row.fluencyScore,
      grammar: row.grammarScore,
      vocabulary: row.vocabularyScore,
      task: row.taskScore,
      coherence: row.coherenceScore,
    },
    summary: row.summary,
    strengths: asStringArray(row.strengths),
    weaknesses: asStringArray(row.weaknesses),
    nextLevelAdvice: asStringArray(row.nextLevelAdvice),
    graderModel: row.graderModel,
    graderError: row.graderError,
    metrics: (row.metrics as unknown as SessionMetrics | null) ?? null,
    answers: row.answers.map((a) => ({
      index: a.index,
      questionType: a.questionType,
      questionText: a.questionText,
      questionTextKo: a.questionTextKo,
      topic: a.topic,
      transcript: a.transcript,
      originalTranscript: row.answerLanguage === "ko" ? (a.originalTranscript ?? "") : null,
      transcriptSource: a.transcriptSource,
      playCount: a.playCount,
      durationSec: a.durationSec,
      skipped: a.skipped,
      wordCount: a.wordCount,
      wpm: a.wpm,
      fillerRate: a.fillerRate,
      ttr: a.ttr,
      score: a.score,
      levelEstimate: a.levelEstimate,
      feedback: a.feedback,
      corrections: asCorrections(a.corrections),
    })),
  };

  return <ResultsView session={session} pendingKo={pendingKo} />;
}
