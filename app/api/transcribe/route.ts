import { NextResponse } from "next/server";
import OpenAI from "openai";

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
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { text: "", source: "none", reason: "OPENAI_API_KEY is not configured" },
      { status: 200 },
    );
  }

  let audio: File | null = null;
  try {
    const form = await request.formData();
    const entry = form.get("audio");
    if (entry instanceof File) audio = entry;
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
      language: "en",
      response_format: "text",
      // Nudges Whisper toward punctuated prose, which the grader reads better.
      prompt:
        "A spoken English answer to an oral proficiency interview question. Transcribe verbatim with punctuation.",
    });

    const text = typeof result === "string" ? result.trim() : String(result ?? "").trim();
    return NextResponse.json({ text, source: text ? "whisper" : "none" });
  } catch (e) {
    console.error("[transcribe] failed", e);
    return NextResponse.json({
      text: "",
      source: "none",
      reason: e instanceof Error ? e.message : "transcription failed",
    });
  }
}
