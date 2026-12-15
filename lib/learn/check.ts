import "server-only";

import Anthropic from "@anthropic-ai/sdk";

import type { Item } from "@/lib/learn/content";
import type { CheckResult, Mark, Verdict } from "@/lib/learn/types";

/**
 * Checks one beginner-course answer.
 *
 * The workbook's answers are examples, not the only acceptable answers, so a
 * close-but-different sentence goes to Claude, which judges it the way the
 * teacher's edition asks a teacher to: accept natural variants, point out one
 * error, explain it in Korean. An answer that matches the key (ignoring case,
 * punctuation and contractions) is marked right without a model call.
 */

export const LEARN_MODEL = process.env.OPIC_LEARN_MODEL ?? "claude-opus-5-5";

export class CheckError extends Error {}

// ---------------------------------------------------------------------------
// Exact matching
// ---------------------------------------------------------------------------

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\b(\w+)n't\b/g, "$1 not"],
  [/\bi'm\b/g, "i am"],
  [/\b(\w+)'re\b/g, "$1 are"],
  [/\b(\w+)'ve\b/g, "$1 have"],
  [/\b(\w+)'ll\b/g, "$1 will"],
  [/\b(it|that|what|where|who|how|there|he|she)'s\b/g, "$1 is"],
  [/\bcan not\b/g, "cannot"],
];

export function normalizeEnglish(s: string): string {
  let t = s.toLowerCase().replace(/[‘’`´]/g, "'");
  for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
  return t
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeKorean(s: string): string {
  return s.replace(/[\s.,!?~'"“”‘’·…]+/g, "");
}

function exactMatch(item: Item, answer: string): boolean {
  if (item.kind === "listen") return normalizeKorean(answer) === normalizeKorean(item.reveal.answer);
  // Open questions have no single right answer to match.
  if (item.kind === "converse" || item.kind === "speak") return false;
  return normalizeEnglish(answer) === normalizeEnglish(item.reveal.answer);
}

// ---------------------------------------------------------------------------
// Marks
// ---------------------------------------------------------------------------

const MARK_RANK: Record<Mark, number> = { retry: 0, hint: 1, independent: 2 };

export function markFor(verdict: Verdict, usedHint: boolean): Mark {
  if (verdict !== "correct") return "retry";
  return usedHint ? "hint" : "independent";
}

export function betterMark(a: string | null | undefined, b: Mark): Mark {
  const known = a === "independent" || a === "hint" || a === "retry" ? a : null;
  if (!known) return b;
  return MARK_RANK[known] >= MARK_RANK[b] ? known : b;
}

// ---------------------------------------------------------------------------
// Model check
// ---------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a kind, precise English teacher for Korean adults who are complete beginners, working through an OPIc speaking course. You check one answer at a time.

General rules:
- The answer key is one example, not the only right answer. Accept any answer that is grammatical, natural, and says what was asked, including different but correct word choices (e.g. "bike" for "bicycle", "I'm" for "I am").
- Spoken answers come from speech recognition: ignore capitalization and punctuation, and do not penalize an obvious mis-hearing of a word the student very likely said correctly. Missing or wrong small words (a/an/the, am/is, to, in, -s) are real errors at this level, not mis-hearings.
- "correct": right, with at most a trivial slip you would not interrupt a beginner for.
- "close": the meaning is right but there is one real error (article, be-verb, preposition, verb form, word order).
- "incorrect": wrong meaning, missing the target pattern, not English, or empty.
- feedback: Korean, at most two short sentences, warm and specific. Name the one most important error and how to fix it, in the style "a를 붙여요" / "can 뒤에는 동사원형을 써요". When the answer is correct, say so briefly (e.g. "좋아요! 자연스러운 문장이에요."), and if it differs from the key, say the key is another way to say it.
- corrected: the student's own sentence with only its error fixed, keeping their words and details. Empty string when the answer is correct.`;

const TASKS: Record<Item["kind"], string> = {
  translate:
    "Task: the student saw the Korean sentence and had to say it in English. Judge meaning and grammar against the Korean.",
  fix: "Task: the student saw an incorrect English sentence and had to say the corrected version. Judge whether their version fixes the error and is itself correct. If they repeated the error, that is incorrect.",
  listen:
    "Task: the student heard the English sentence read aloud and had to say what it means in Korean. Judge only whether they understood the meaning; any natural Korean wording is fine, and minor details like 저는/나는 or politeness level do not matter. The corrected field should be a natural Korean meaning if they were wrong, otherwise empty. Feedback is in Korean.",
  converse:
    "Task: the student heard an English question (or instruction, such as 'Ask me my name.') and had to answer it in a complete English sentence about their own life (or, for an instruction, say the requested sentence or question). Any true personal answer is fine; the example is only a guide. A one-word or fragment answer is 'close' and the feedback should show the full sentence. Judge grammar and whether it responds to the question.",
  speak:
    "Task: an OPIc-style speaking question for a beginner. The student answered in their own words. Judge it as a beginner answer: 'correct' if it answers the question in at least two understandable sentences with no error that blocks meaning; 'close' if it answers but is very short or has a recurring basic error; 'incorrect' if it does not answer or is not English. Feedback (Korean, up to three short sentences): one grammar point to fix and one useful detail to add, as the teacher's edition asks. corrected: their answer with grammar fixed, keeping their content.",
};

const SCHEMA = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["correct", "close", "incorrect"] },
    feedback: { type: "string" },
    corrected: { type: "string" },
  },
  required: ["verdict", "feedback", "corrected"],
  additionalProperties: false,
} as const;

async function modelCheck(item: Item, answer: string, mode: "voice" | "text") {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new CheckError("ANTHROPIC_API_KEY is not configured, so answers cannot be checked.");

  const lines = [TASKS[item.kind]];
  if (item.kind === "translate") lines.push(`Korean prompt: ${item.prompt}`);
  if (item.kind === "fix") lines.push(`Incorrect sentence shown: ${item.prompt}`);
  if (item.kind === "listen") lines.push(`English sentence heard: ${item.reveal.note ?? ""}`);
  if (item.kind === "converse" || item.kind === "speak") lines.push(`Question: ${item.prompt}`);
  lines.push(
    `${item.kind === "speak" ? "Model answer" : item.kind === "converse" ? "Example answer" : "Answer key"}: ${item.reveal.answer}`,
  );
  lines.push(`Student's answer (${mode === "voice" ? "spoken, via speech recognition" : "typed"}): ${answer}`);

  const client = new Anthropic({ apiKey });
  const stream = client.beta.messages.stream({
    model: LEARN_MODEL,
    max_tokens: 2000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM_PROMPT,
    output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
    messages: [{ role: "user", content: lines.join("\n") }],
  });
  const message = await stream.finalMessage();
  if (message.stop_reason === "refusal") throw new CheckError("The checker declined to check this answer.");

  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  try {
    const parsed = JSON.parse(text) as { verdict?: string; feedback?: string; corrected?: string };
    const verdict: Verdict =
      parsed.verdict === "correct" || parsed.verdict === "close" ? parsed.verdict : "incorrect";
    return {
      verdict,
      feedback: (parsed.feedback ?? "").trim(),
      corrected: (parsed.corrected ?? "").trim(),
    };
  } catch {
    throw new CheckError("The checker returned output that could not be read.");
  }
}

export async function checkAnswer(
  item: Item,
  answer: string,
  opts: { mode: "voice" | "text"; usedHint: boolean },
): Promise<CheckResult> {
  const trimmed = answer.trim();
  if (!trimmed) {
    return {
      verdict: "incorrect",
      feedback: "답이 비어 있어요. 정답을 듣고 두 번 따라 말해 보세요.",
      reveal: item.reveal,
      mark: "retry",
    };
  }

  if (exactMatch(item, trimmed)) {
    return {
      verdict: "correct",
      feedback: opts.usedHint ? "맞았어요! 다음에는 힌트 없이 해 봐요." : "정확해요!",
      reveal: item.reveal,
      mark: markFor("correct", opts.usedHint),
    };
  }

  const r = await modelCheck(item, trimmed, opts.mode);
  return {
    verdict: r.verdict,
    feedback: r.feedback,
    ...(r.corrected && r.verdict !== "correct" ? { corrected: r.corrected } : {}),
    reveal: item.reveal,
    mark: markFor(r.verdict, opts.usedHint),
  };
}

/** The workbook's hint: the first word or two of the key. */
export function hintFor(item: Item): string {
  const words = item.reveal.answer.split(/\s+/).filter(Boolean);
  if (item.kind === "listen") return words.slice(0, 1).join(" ") + " …";
  return words.slice(0, words.length > 3 ? 2 : 1).join(" ") + " …";
}
