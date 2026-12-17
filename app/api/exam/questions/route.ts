import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { FreshQuestionsError, prepareFreshExam } from "@/lib/fresh-questions";
import { isDifficulty } from "@/lib/levels";
import { EMPTY_SURVEY, SURVEY_SECTIONS, type Survey } from "@/lib/survey";

export const runtime = "nodejs";
export const maxDuration = 300;

/** Keeps only known survey keys and option values. */
function sanitizeSurvey(raw: unknown): Survey {
  const out: Survey = { ...EMPTY_SURVEY };
  if (!raw || typeof raw !== "object") return out;
  const r = raw as Record<string, unknown>;
  for (const section of SURVEY_SECTIONS) {
    const allowed = new Set(section.options.map((o) => o.value));
    const v = r[section.key];
    out[section.key] = Array.isArray(v)
      ? v.filter((x): x is string => typeof x === "string" && allowed.has(x))
      : [];
  }
  return out;
}

/**
 * Prepares one part of a sitting — questions 1–6 (part 1) or 7–15 (part 2)
 * at the chosen difficulty — containing no question this user has seen.
 */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to take the exam." }, { status: 401 });

  let body: { survey?: unknown; part?: unknown; level?: unknown; seed?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body was not valid JSON." }, { status: 400 });
  }

  const part = body.part === 2 ? 2 : 1;
  if (!isDifficulty(body.level)) {
    return NextResponse.json({ error: "Choose a difficulty from 1 to 6." }, { status: 400 });
  }
  if (typeof body.seed !== "number" || !Number.isInteger(body.seed) || body.seed < 0) {
    return NextResponse.json({ error: "The exam form is missing its seed." }, { status: 400 });
  }

  try {
    const questions = await prepareFreshExam(user.id, sanitizeSurvey(body.survey), {
      part,
      level: body.level,
      seed: body.seed,
    });
    return NextResponse.json({ questions });
  } catch (e) {
    console.error("[exam/questions]", e);
    const message =
      e instanceof FreshQuestionsError
        ? e.message
        : "Could not prepare your questions. Please try again in a moment.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
