import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { TranslationError, ensureKoreanQuestions, translateAnswers } from "@/lib/translate";
import { aggregateMetrics, computeMetrics } from "@/lib/metrics";
import { gradeExam, GRADER_MODEL, GraderNotConfiguredError } from "@/lib/grader";
import { EXAM_TIME_LIMIT_SEC } from "@/lib/questions";
import { isOpicLevel, levelRank } from "@/lib/opic";
import { isDifficulty } from "@/lib/levels";
import { PRACTICE_TIME_LIMIT_SEC, getPracticeType } from "@/lib/practice";
import type { AnswerSubmission, EvaluateRequest, EvaluateResponse } from "@/lib/types";

export const runtime = "nodejs";
// A 15-answer rubric pass at high effort takes well over a minute.
export const maxDuration = 300;

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured, so results cannot be saved." },
      { status: 500 },
    );
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Your sign-in has expired. Sign in again in another tab, then press Submit again." },
      { status: 401 },
    );
  }

  let body: EvaluateRequest;
  try {
    body = (await request.json()) as EvaluateRequest;
  } catch {
    return badRequest("Request body was not valid JSON.");
  }

  if (!body?.survey || !Array.isArray(body.answers) || body.answers.length === 0) {
    return badRequest("A survey and at least one answer are required.");
  }

  const answers: AnswerSubmission[] = body.answers;
  // A practice-by-type drill is answered in English only.
  const practice = getPracticeType(body.practiceType);
  const answerLanguage = !practice && body.answerLanguage === "ko" ? "ko" : "en";
  const timeLimitSec = practice ? PRACTICE_TIME_LIMIT_SEC : EXAM_TIME_LIMIT_SEC;
  // Sittings from before the level choice existed were all difficulty 6.
  const start = isDifficulty(body.difficulty?.start) ? body.difficulty.start : 6;
  const final = isDifficulty(body.difficulty?.final) ? body.difficulty.final : start;
  const difficulty = { start, final };

  // ---- Korean-answer exam: translate before anything is measured ----------
  // The grader and the metrics both work on English, so a Korean sitting is
  // translated first. If that fails, the Korean transcripts are still saved
  // and the report says why it was not graded.
  let translations = new Map<number, string>();
  let translationError: string | null = null;
  if (answerLanguage === "ko") {
    try {
      translations = await translateAnswers(
        answers
          .filter((a) => !a.skipped)
          .map((a) => ({ index: a.index, questionText: a.questionText, korean: a.transcript ?? "" })),
      );
    } catch (e) {
      console.error("[evaluate] translation failed", e);
      translationError =
        e instanceof TranslationError
          ? `Your Korean answers were saved, but they could not be translated, so they were not graded. ${e.message}`
          : "Your Korean answers were saved, but they could not be translated, so they were not graded.";
    }
  }

  // ---- local metrics ------------------------------------------------------
  const withMetrics = answers.map((a) => {
    const spoken = (a.transcript ?? "").trim();
    const graded = answerLanguage === "ko" ? (translations.get(a.index) ?? "") : spoken;
    return {
      ...a,
      transcript: graded,
      originalTranscript: answerLanguage === "ko" ? spoken : null,
      metrics: computeMetrics(graded, a.durationSec ?? 0),
    };
  });

  const sessionMetrics = aggregateMetrics(
    withMetrics.map((a) => ({ metrics: a.metrics, skipped: a.skipped })),
  );

  const timeUsedSec = Math.min(
    timeLimitSec,
    Math.max(0, Math.round(body.timeUsedSec ?? 0)),
  );

  // ---- persist first, so a grading failure still leaves a record ----------
  let sessionId: string;
  try {
    const created = await prisma.examSession.create({
      data: {
        userId: user.id,
        examinee: body.examinee?.slice(0, 120) || null,
        // The second choice: it set most of the questions and the grade ceiling.
        difficulty: final,
        answerLanguage,
        practiceType: practice?.slug ?? null,
        survey: body.survey as unknown as Prisma.InputJsonValue,
        timeLimitSec,
        timeUsedSec,
        status: "in_progress",
        metrics: sessionMetrics as unknown as Prisma.InputJsonValue,
        answers: {
          create: withMetrics.map((a) => ({
            index: a.index,
            questionId: a.questionId,
            questionType: a.questionType,
            questionText: a.questionText,
            topic: a.topicLabel ?? a.topic ?? null,
            transcript: a.transcript,
            originalTranscript: a.originalTranscript,
            transcriptSource: a.transcriptSource ?? "none",
            playCount: a.playCount ?? 0,
            durationSec: Math.round(a.durationSec ?? 0),
            skipped: Boolean(a.skipped),
            wordCount: a.metrics.wordCount,
            wpm: a.metrics.wpm,
            fillerRate: a.metrics.fillerRate,
            ttr: a.metrics.ttr,
          })),
        },
      },
      select: { id: true },
    });
    sessionId = created.id;
  } catch (e) {
    console.error("[evaluate] could not save the sitting", e);
    return NextResponse.json(
      {
        error:
          "Could not save the exam to the database. Check that DATABASE_URL is correct and that `prisma db push` has been run.",
      },
      { status: 500 },
    );
  }

  // Korean versions of the questions for the score report, made while the
  // grader runs. It never throws; the results page retries anything missing.
  const questionsKo = ensureKoreanQuestions(
    sessionId,
    withMetrics.map((a) => ({ index: a.index, questionText: a.questionText, questionTextKo: null })),
  );

  // ---- grade --------------------------------------------------------------
  if (translationError) {
    await questionsKo;
    await prisma.examSession
      .update({
        where: { id: sessionId },
        data: { completedAt: new Date(), status: "grading_failed", graderError: translationError },
      })
      .catch(() => undefined);
    const payload: EvaluateResponse = {
      sessionId,
      evaluation: null,
      graderError: translationError,
      metrics: sessionMetrics,
    };
    return NextResponse.json(payload);
  }

  try {
    const evaluation = await gradeExam({
      difficulty,
      survey: body.survey,
      answers: withMetrics.map((a) => ({
        index: a.index,
        questionType: a.questionType,
        questionText: a.questionText,
        topicLabel: a.topicLabel ?? a.topic ?? "",
        transcript: a.transcript,
        transcriptSource: a.transcriptSource ?? "none",
        playCount: a.playCount ?? 0,
        skipped: Boolean(a.skipped),
        metrics: a.metrics,
      })),
      sessionMetrics,
      timeUsedSec,
      answerLanguage,
      practice: practice ? { label: practice.label, raterFocus: practice.raterFocus } : undefined,
    });

    const level = isOpicLevel(evaluation.estimatedLevel) ? evaluation.estimatedLevel : null;

    await prisma.$transaction([
      prisma.examSession.update({
        where: { id: sessionId },
        data: {
          completedAt: new Date(),
          status: "graded",
          estimatedLevel: level,
          levelRank: level ? levelRank(level) : null,
          confidence: evaluation.confidence ?? null,
          overallScore: evaluation.overallScore,
          fluencyScore: evaluation.rubric.fluency,
          grammarScore: evaluation.rubric.grammar,
          vocabularyScore: evaluation.rubric.vocabulary,
          taskScore: evaluation.rubric.task,
          coherenceScore: evaluation.rubric.coherence,
          summary: evaluation.summary ?? null,
          strengths: evaluation.strengths as unknown as Prisma.InputJsonValue,
          weaknesses: evaluation.weaknesses as unknown as Prisma.InputJsonValue,
          nextLevelAdvice: evaluation.nextLevelAdvice as unknown as Prisma.InputJsonValue,
          graderModel: GRADER_MODEL,
          graderError: null,
        },
      }),
      ...evaluation.perAnswer
        // Guard against an index the grader invented.
        .filter((p) => withMetrics.some((a) => a.index === p.index))
        .map((p) =>
          prisma.answer.update({
            where: { sessionId_index: { sessionId, index: p.index } },
            data: {
              score: p.score,
              levelEstimate: isOpicLevel(p.levelEstimate) ? p.levelEstimate : null,
              feedback: p.feedback ?? null,
              corrections: (p.corrections ?? []) as unknown as Prisma.InputJsonValue,
            },
          }),
        ),
    ]);

    await questionsKo;
    const payload: EvaluateResponse = {
      sessionId,
      evaluation,
      graderError: null,
      metrics: sessionMetrics,
    };
    return NextResponse.json(payload);
  } catch (e) {
    const message =
      e instanceof GraderNotConfiguredError
        ? e.message
        : e instanceof Error
          ? e.message
          : "The evaluation failed for an unknown reason.";

    console.error("[evaluate] grading failed", e);

    // The transcripts and metrics are already saved — record why grading
    // failed and let the results page show the partial report.
    await prisma.examSession
      .update({
        where: { id: sessionId },
        data: { completedAt: new Date(), status: "grading_failed", graderError: message },
      })
      .catch(() => undefined);

    await questionsKo;
    const payload: EvaluateResponse = {
      sessionId,
      evaluation: null,
      graderError: message,
      metrics: sessionMetrics,
    };
    return NextResponse.json(payload);
  }
}
