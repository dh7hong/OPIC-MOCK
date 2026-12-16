import Anthropic from "@anthropic-ai/sdk";

import { prisma } from "./prisma";

/**
 * Translates the Korean answers of a Korean-answer sitting into English so
 * the standard grader can rate them.
 *
 * The translation must be faithful: the grade is meant to reflect what the
 * examinee actually said, so nothing is added, improved, reordered or cut.
 */

export const TRANSLATION_MODEL = process.env.OPIC_TRANSLATION_MODEL ?? "claude-opus-5-5";

export class TranslationError extends Error {}

const SYSTEM_PROMPT = `You translate spoken Korean answers from an oral proficiency mock exam into English. The English will be graded as if the examinee had said it, so faithfulness matters more than polish.

Rules:
- Translate every answer completely, sentence by sentence, in the same order.
- Keep every idea, detail, example, opinion and time reference the speaker gave. Add nothing: no extra detail, no transitions or conclusions they did not say, no fixing of weak arguments.
- Mirror the speaker's structure: a short, list-like or repetitive answer stays short, list-like or repetitive in English; a well-organized answer stays well organized.
- Render it as natural spoken English, first person, the way a fluent speaker would say exactly that content. Drop pure hesitation sounds (음, 어, 그…) but keep self-corrections that change the meaning.
- English words or phrases the speaker used stay as they said them.
- The text comes from speech recognition and may contain mis-heard words; translate the most plausible meaning without inventing content.
- If an answer is empty or unintelligible, return an empty string for it.`;

const SCHEMA = {
  type: "object",
  properties: {
    translations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          index: { type: "integer" },
          english: { type: "string" },
        },
        required: ["index", "english"],
        additionalProperties: false,
      },
    },
  },
  required: ["translations"],
  additionalProperties: false,
} as const;

export async function translateAnswers(
  answers: { index: number; questionText: string; korean: string }[],
): Promise<Map<number, string>> {
  const out = new Map<number, string>();
  const todo = answers.filter((a) => a.korean.trim().length > 0);
  if (todo.length === 0) return out;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new TranslationError("ANTHROPIC_API_KEY is not configured, so the answers could not be translated.");

  const client = new Anthropic({ apiKey });
  const body = todo
    .map(
      (a) =>
        `### Answer index ${a.index}\nQuestion (asked in English): ${a.questionText}\nKorean answer (speech-recognition transcript):\n${a.korean.trim()}`,
    )
    .join("\n\n");

  const stream = client.beta.messages.stream({
    model: TRANSLATION_MODEL,
    max_tokens: 32000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM_PROMPT,
    output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
    messages: [
      {
        role: "user",
        content: `Translate each answer. Return one entry per answer index below.\n\n${body}`,
      },
    ],
  });
  const message = await stream.finalMessage();

  if (message.stop_reason === "refusal") throw new TranslationError("The translator declined to translate these answers.");
  if (message.stop_reason === "max_tokens") throw new TranslationError("The translation was cut off before it finished.");

  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  let parsed: { translations?: { index?: number; english?: string }[] };
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new TranslationError("The translator returned output that could not be read.");
  }

  const wanted = new Set(todo.map((a) => a.index));
  for (const t of parsed.translations ?? []) {
    if (typeof t.index === "number" && wanted.has(t.index) && typeof t.english === "string") {
      out.set(t.index, t.english.trim());
    }
  }
  const missing = todo.filter((a) => !out.has(a.index));
  if (missing.length > 0) {
    throw new TranslationError(
      `The translator skipped ${missing.length} answer${missing.length > 1 ? "s" : ""} (question ${missing.map((m) => m.index + 1).join(", ")}).`,
    );
  }
  return out;
}

// ---------------------------------------------------------------------------
// Questions → Korean, for the score report.

const QUESTION_SYSTEM_PROMPT = `You translate OPIc exam questions from English into natural Korean for a Korean test-taker reviewing their score report. The goal is that they understand exactly what the question asked.

Rules:
- Translate each question completely and faithfully, keeping every part of a multi-part question (e.g. "describe it, then tell me about a time...").
- Use natural, polite spoken Korean (해요체), the way a Korean OPIc prep teacher would explain the question.
- Keep proper nouns as they are; translate everything else.
- Do not answer the question, add hints, or add commentary.`;

const QUESTION_SCHEMA = {
  type: "object",
  properties: {
    translations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          index: { type: "integer" },
          korean: { type: "string" },
        },
        required: ["index", "korean"],
        additionalProperties: false,
      },
    },
  },
  required: ["translations"],
  additionalProperties: false,
} as const;

/**
 * Translates exam questions into Korean. Returns whatever it could translate;
 * a missing entry just means the report shows the English question alone.
 */
export async function translateQuestionsToKorean(
  questions: { index: number; questionText: string }[],
): Promise<Map<number, string>> {
  const out = new Map<number, string>();
  const todo = questions.filter((q) => q.questionText.trim().length > 0);
  if (todo.length === 0) return out;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new TranslationError("ANTHROPIC_API_KEY is not configured, so the questions could not be translated.");

  const client = new Anthropic({ apiKey });
  const body = todo.map((q) => `### Question index ${q.index}\n${q.questionText.trim()}`).join("\n\n");

  const stream = client.beta.messages.stream({
    model: TRANSLATION_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: QUESTION_SYSTEM_PROMPT,
    output_config: { effort: "low", format: { type: "json_schema", schema: QUESTION_SCHEMA } },
    messages: [
      {
        role: "user",
        content: `Translate each question into Korean. Return one entry per question index below.\n\n${body}`,
      },
    ],
  });
  const message = await stream.finalMessage();

  if (message.stop_reason === "refusal") throw new TranslationError("The translator declined to translate the questions.");
  if (message.stop_reason === "max_tokens") throw new TranslationError("The question translation was cut off before it finished.");

  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  let parsed: { translations?: { index?: number; korean?: string }[] };
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new TranslationError("The translator returned output that could not be read.");
  }

  const wanted = new Set(todo.map((q) => q.index));
  for (const t of parsed.translations ?? []) {
    if (typeof t.index === "number" && wanted.has(t.index) && typeof t.korean === "string" && t.korean.trim()) {
      out.set(t.index, t.korean.trim());
    }
  }
  return out;
}

/**
 * Fills in the Korean question text for any answer of a sitting that lacks
 * it, and saves it. Never throws: on failure the report shows English only.
 */
export async function ensureKoreanQuestions(
  sessionId: string,
  answers: { index: number; questionText: string; questionTextKo: string | null }[],
): Promise<Map<number, string>> {
  const missing = answers.filter((a) => !a.questionTextKo);
  if (missing.length === 0) return new Map();
  try {
    const translated = await translateQuestionsToKorean(missing);
    await prisma.$transaction(
      [...translated].map(([index, korean]) =>
        prisma.answer.update({
          where: { sessionId_index: { sessionId, index } },
          data: { questionTextKo: korean },
        }),
      ),
    );
    return translated;
  } catch (e) {
    console.error("[translate] could not translate the questions", e);
    return new Map();
  }
}
