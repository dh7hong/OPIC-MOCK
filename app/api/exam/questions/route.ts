import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { FreshQuestionsError, prepareFreshExam } from "@/lib/fresh-questions";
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

/** Prepares a 15-question sitting that contains no question this user has seen. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to take the exam." }, { status: 401 });

  let body: { survey?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body was not valid JSON." }, { status: 400 });
  }

  try {
    const questions = await prepareFreshExam(user.id, sanitizeSurvey(body.survey));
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
