import { NextResponse } from "next/server";
import OpenAI from "openai";

import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const SPEECH_MODEL = process.env.OPIC_SPEECH_MODEL ?? "gpt-4o-mini-tts";
const SPEECH_VOICE = process.env.OPIC_SPEECH_VOICE ?? "marin";
/** Longer than any exam prompt; guards the API key against misuse. */
const MAX_CHARS = 1200;

/**
 * Reads an exam question or lesson sentence aloud as an MP3, in an American voice.
 *
 * The browser's own speech synthesizer cannot be made louder than its
 * maximum, so the exam plays this audio instead and can amplify it. Any
 * failure returns an error status; the client then falls back to the
 * browser's voice.
 */
export async function POST(request: Request) {
  // Speech spends the site's OpenAI credit, so only signed-in users.
  if (!(await getCurrentUser())) {
    return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 503 });

  let text = "";
  let slow = false;
  try {
    const body = (await request.json()) as { text?: unknown; slow?: unknown };
    text = typeof body.text === "string" ? body.text.trim() : "";
    slow = body.slow === true;
  } catch {
    return NextResponse.json({ error: "Request body was not valid JSON." }, { status: 400 });
  }
  if (!text || text.length > MAX_CHARS) {
    return NextResponse.json({ error: `Text must be 1–${MAX_CHARS} characters.` }, { status: 400 });
  }

  try {
    const openai = new OpenAI({ apiKey });
    const speech = await openai.audio.speech.create({
      model: SPEECH_MODEL,
      voice: SPEECH_VOICE,
      input: text,
      instructions: slow
        ? "You are reading to a beginner learner of English. Speak in a clear, neutral General American accent, slowly and distinctly, pausing briefly between phrases, without sounding unnatural."
        : "You are the interviewer in an English speaking test. Speak in a clear, neutral General American accent, warm and professional, at a steady, moderate pace, with natural pauses between sentences.",
      response_format: "mp3",
    });
    const audio = await speech.arrayBuffer();
    return new Response(audio, {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=86400" },
    });
  } catch (e) {
    console.error("[speak] failed", e);
    return NextResponse.json({ error: "The speech service could not be reached." }, { status: 502 });
  }
}
