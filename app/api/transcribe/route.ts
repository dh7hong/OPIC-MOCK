import { NextResponse } from "next/server";
import OpenAI from "openai";

import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 120;

/**
 * Tells the client whether server transcription is configured. Phones skip
 * the browser's live recognizer when it is, because the recognizer and the
 * recorder fight over the microphone there.
 */
export async function GET() {
  return NextResponse.json({ available: Boolean(process.env.OPENAI_API_KEY) });
}

/**
 * Transcribes one spoken answer with Whisper.
 *
 * The client always has the browser's live transcript as a fallback, so every
 * failure path here returns a 200 with an empty string rather than an error —
 * the exam must never be blocked by transcription.
 */
export async function POST(request: Request) {
  // Transcription spends the site's OpenAI credit, so only signed-in users.
  if (!(await getCurrentUser())) {
    return NextResponse.json({ text: "", source: "none", reason: "Sign in again to transcribe answers." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { text: "", source: "none", reason: "OPENAI_API_KEY is not configured" },
      { status: 200 },
    );
  }

  let audio: File | null = null;
  // "ko" for the Korean-answer exam; anything else is treated as English.
  let language: "en" | "ko" = "en";
  try {
    const form = await request.formData();
    const entry = form.get("audio");
    if (entry instanceof File) audio = entry;
    if (form.get("language") === "ko") language = "ko";
  } catch {
    return NextResponse.json({ text: "", source: "none", reason: "malformed form data" });
  }

  if (!audio || audio.size === 0) {
    return NextResponse.json({ text: "", source: "none", reason: "no audio supplied" });
  }

  // Whisper rejects files over 25 MB; a 2-minute Opus answer is far smaller,
  // so anything this large is a client bug rather than a long answer.
  if (audio.size > 25 * 1024 * 1024) {
    return NextResponse.json({ text: "", source: "none", reason: "audio exceeds 25 MB" });
  }

  try {
    const openai = new OpenAI({ apiKey });
    const result = await openai.audio.transcriptions.create({
      file: audio,
      model: "whisper-1",
      language,
      response_format: "text",
      // Nudges Whisper toward punctuated prose, which the grader reads better.
      prompt:
        language === "ko"
          ? "영어 말하기 시험 질문에 대한 한국어 구두 답변입니다. 구두점을 포함하여 들리는 그대로 받아 적으세요."
          : "A spoken English answer to an oral proficiency interview question. Transcribe verbatim with punctuation.",
    });

    const text = typeof result === "string" ? result.trim() : String(result ?? "").trim();
    return NextResponse.json({ text, source: text ? "whisper" : "none" });
  } catch (e) {
    console.error("[transcribe] failed", e);
    return NextResponse.json({ text: "", source: "none", reason: describeFailure(e) });
  }
}

/** Turns an OpenAI error into a sentence the examinee can act on. */
function describeFailure(e: unknown): string {
  const status = (e as { status?: number } | null)?.status;
  const message = e instanceof Error ? e.message : String(e);
  if (status === 429 && /credit|quota|billing/i.test(message)) {
    return "The transcription service is out of credit (OpenAI billing). The site owner needs to add credit.";
  }
  if (status === 429) return "The transcription service is busy. Try again in a moment.";
  if (status === 401) return "The transcription service rejected the server's API key.";
  if (status === 400) return "The recording could not be read. Try recording this answer again.";
  return "The transcription service could not be reached. Try again in a moment.";
}
