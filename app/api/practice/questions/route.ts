import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { FreshQuestionsError, prepareFreshPractice } from "@/lib/fresh-questions";
import { isDifficulty } from "@/lib/levels";
import { getPracticeType } from "@/lib/practice";

export const runtime = "nodejs";
export const maxDuration = 300;

/** Prepares a five-question practice set of one question type, all new to this user. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to practice." }, { status: 401 });

  let body: { type?: unknown; level?: unknown; seed?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body was not valid JSON." }, { status: 400 });
  }

  const practice = getPracticeType(body.type);
  if (!practice) return NextResponse.json({ error: "Unknown question type." }, { status: 400 });
  if (!isDifficulty(body.level)) {
    return NextResponse.json({ error: "Choose a difficulty from 1 to 6." }, { status: 400 });
  }
  if (typeof body.seed !== "number" || !Number.isInteger(body.seed) || body.seed < 0) {
    return NextResponse.json({ error: "The practice set is missing its seed." }, { status: 400 });
  }

  try {
    const questions = await prepareFreshPractice(user.id, practice, body.level, body.seed);
    return NextResponse.json({ questions });
  } catch (e) {
    console.error("[practice/questions]", e);
    const message =
      e instanceof FreshQuestionsError
        ? e.message
        : "Could not prepare your questions. Please try again in a moment.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
