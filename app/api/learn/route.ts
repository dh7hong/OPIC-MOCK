import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { findItem, getLesson, stageOf } from "@/lib/learn/content";
import { CheckError, checkAnswer, hintFor } from "@/lib/learn/check";
import { recordAttempt, setHomework } from "@/lib/learn/progress";

/**
 * The one endpoint for all three courses.
 * Signed-in users only: it reveals answers and spends the site's Anthropic
 * credit. `lesson` is the saved number: 101-136 in the advanced course and 201-236
 * in the intermediate one.
 *
 *   { action: "check",    lesson, itemId, answer, mode, usedHint }
 *   { action: "hint",     lesson, itemId }       first word or two of the key
 *   { action: "reveal",   lesson, itemId }       gives up: shows the answer, marks retry
 *   { action: "homework", lesson, itemId, done } ticks a homework line
 */

/** Room for a two-minute answer, which the advanced course asks for. */
const MAX_ANSWER = 4000;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to use the course." }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const lessonNo = Number(body.lesson);
  const lesson = Number.isInteger(lessonNo) ? getLesson(lessonNo) : null;
  if (!lesson) return NextResponse.json({ error: "That lesson is not available." }, { status: 404 });
  const itemId = typeof body.itemId === "string" ? body.itemId : "";

  if (body.action === "homework") {
    const index = Number(/^HW(\d+)$/.exec(itemId)?.[1]) - 1;
    if (!(index >= 0 && index < lesson.homework.length)) {
      return NextResponse.json({ error: "Unknown homework item." }, { status: 400 });
    }
    await setHomework(user.id, lesson.number, itemId, body.done === true);
    return NextResponse.json({ ok: true });
  }

  const item = findItem(lesson, itemId);
  if (!item) return NextResponse.json({ error: "Unknown exercise." }, { status: 400 });

  if (body.action === "hint") {
    if (stageOf(lesson) !== "beginner") {
      return NextResponse.json({ error: "이 단계에서는 힌트가 없어요." }, { status: 400 });
    }
    return NextResponse.json({ hint: hintFor(item) });
  }

  if (body.action === "reveal") {
    await recordAttempt(user.id, lesson.number, item.id, { mark: "retry", answer: "", verdict: "revealed" });
    return NextResponse.json({ reveal: item.reveal, mark: "retry" });
  }

  if (body.action !== "check") return NextResponse.json({ error: "Unknown action." }, { status: 400 });

  const answer = typeof body.answer === "string" ? body.answer.slice(0, MAX_ANSWER) : "";
  const mode = body.mode === "voice" ? "voice" : "text";
  const usedHint = body.usedHint === true;

  try {
    const result = await checkAnswer(item, answer, { mode, usedHint, stage: stageOf(lesson) });
    await recordAttempt(user.id, lesson.number, item.id, {
      mark: result.mark,
      answer,
      verdict: result.verdict,
      feedback: result.feedback,
    });
    return NextResponse.json(result);
  } catch (e) {
    console.error("[learn] check failed", e);
    const message =
      e instanceof CheckError ? e.message : "The answer could not be checked right now. Try again in a moment.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
