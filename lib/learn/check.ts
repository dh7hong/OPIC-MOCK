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
  if (item.kind === "converse" || item.kind === "speak" || item.kind === "extend") return false;
  return normalizeEnglish(answer) === normalizeEnglish(item.reveal.answer);
}

// ---------------------------------------------------------------------------
// Marks
// ---------------------------------------------------------------------------

/** 4–5 stars count as right, 2–3 as close, 0–1 as wrong. */
export function verdictFor(stars: number): Verdict {
  return stars >= 4 ? "correct" : stars >= 2 ? "close" : "incorrect";
}

function clampStars(n: unknown): number {
  return typeof n === "number" && Number.isFinite(n) ? Math.min(5, Math.max(0, Math.round(n))) : 0;
}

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
- stars: score the answer from 0 to 5.
  5 = right and natural; a different but correct wording of the key also gets 5.
  4 = right, with only a trivial slip you would not interrupt a beginner for.
  3 = the meaning is right but there is one real error (article, be-verb, preposition, verb form, word order).
  2 = understandable, but with several errors, or only a fragment of the sentence.
  1 = an attempt, but the meaning is wrong or the target pattern is missing.
  0 = empty, not English (Korean for the listening task), or unrelated.
- feedback: Korean, at most two short sentences, warm and specific. Name the one most important error and how to fix it, in the style "a를 붙여요" / "can 뒤에는 동사원형을 써요". When the answer gets 4 or 5 stars, say so briefly (e.g. "좋아요! 자연스러운 문장이에요."), and if it differs from the key, say the key is another way to say it.
- corrected: the student's own sentence with only its error fixed, keeping their words and details. Empty string when the answer gets 5 stars.`;

const TASKS: Record<Item["kind"], string> = {
  translate:
    "Task: the student saw the Korean sentence and had to say it in English. Judge meaning and grammar against the Korean.",
  fix: "Task: the student saw an incorrect English sentence and had to say the corrected version. Judge whether their version fixes the error and is itself correct. If they repeated the error, that is incorrect.",
  listen:
    "Task: the student heard the English sentence read aloud and had to say what it means in Korean. Judge only whether they understood the meaning; any natural Korean wording is fine, and minor details like 저는/나는 or politeness level do not matter. The corrected field should be a natural Korean meaning if they were wrong, otherwise empty. Feedback is in Korean.",
  converse:
    "Task: the student heard an English question (or instruction, such as 'Ask me my name.') and had to answer it in a complete English sentence about their own life (or, for an instruction, say the requested sentence or question). Any true personal answer is fine; the example is only a guide. A one-word or fragment answer gets 2 stars and the feedback should show the full sentence. Judge grammar and whether it responds to the question.",
  repeat:
    "Task: the student heard and read an English sentence and had to say it back aloud. Judge only how accurately they reproduced it, word for word; the meaning is given. 5 = every word right; 4 = one tiny slip such as a dropped -s or a/the; 3 = one word missing, added or wrong; 2 = several words missing or wrong; 1 = only a few words of it; 0 = empty or unrelated. Feedback names the missed or wrong words. corrected: empty.",
  extend:
    "Task: sentence building. The student saw the sentence below and had to say it again with one thing changed, such as the drink, the place, the time, the person or the activity, ideally to make it true about themselves. Changing more than one thing is fine. 5 = changes at least one part, keeps the sentence's structure, and is grammatical and natural; 4 = the same with a trivial slip; 3 = changes something but has one real grammar error; 2 = repeats the sentence unchanged, or has several errors; 1 = mostly unrelated to the sentence or the meaning breaks down; 0 = empty or not English. Feedback: say what they changed and praise it, or name the error; if nothing was changed, suggest one thing to change. corrected: their sentence with only its error fixed, or empty.",
  speak:
    "Task: an OPIc-style speaking question for a beginner. The student answered in their own words. Judge it as a beginner answer: 5 if it answers the question in three or more understandable sentences with natural detail; 4 if it answers in at least two understandable sentences with no error that blocks meaning; 3 if it answers with a recurring basic error; 2 if it answers but is very short; 1 if it barely relates to the question; 0 if it does not answer or is not English. Feedback (Korean, up to three short sentences): one grammar point to fix and one useful detail to add, as the teacher's edition asks. corrected: their answer with grammar fixed, keeping their content.",
};

/**
 * Weeks 7-12 hold the student to a higher standard. Appended to the task for
 * the kinds where a beginner's allowance no longer applies.
 */
const ADVANCED: Partial<Record<Item["kind"], string>> = {
  translate:
    "Level: advanced (weeks 7-12). Mark strictly. Small slips are now real errors: a missing or wrong article, plural -s, third-person -s, tense, or preposition makes it 3 at most. 4 only for a sentence that is correct but clearly less natural than the key, or a single obvious typo. 5 only for a fully correct, natural sentence.",
  fix: "Level: advanced (weeks 7-12). Mark strictly: 5 only if the error is fixed and the whole sentence is correct and natural; any remaining small slip (article, -s, tense, preposition) makes it 3 at most.",
  converse:
    "Level: advanced (weeks 7-12). A single sentence is no longer enough. 5 = answers fully in two or more connected sentences with a reason or a specific detail, and no real errors; 4 = the same with one trivial slip; 3 = only one correct sentence with no detail, or one real error; 2 = several errors; 1 = a fragment or one word; 0 = empty, unrelated or not English. For an instruction (e.g. 'Ask three questions'), every requested part must be there for 5. Feedback: what to add or fix to reach 5.",
  speak:
    "Level: advanced (weeks 7-12): judge against OPIc IM. 5 = five or more connected sentences with specific details, linking words (because, so, but, then, after that), the time frame the question asks for, and no error that blocks meaning; 4 = four or more sentences with details but recurring small errors or few linking words; 3 = about three sentences, or a list of simple sentences with no linking words; 2 = one or two sentences; 1 = barely answers the question; 0 = no answer or not English. Feedback: the one thing that would most raise the level.",
  extend:
    "Level: advanced (weeks 7-12): for 5 stars, at least two parts of the sentence must be changed; changing only one part is 4 at most.",
};

const SCHEMA = {
  type: "object",
  properties: {
    stars: { type: "integer", enum: [0, 1, 2, 3, 4, 5] },
    feedback: { type: "string" },
    corrected: { type: "string" },
  },
  required: ["stars", "feedback", "corrected"],
  additionalProperties: false,
} as const;

async function modelCheck(item: Item, answer: string, mode: "voice" | "text", advanced: boolean) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new CheckError("ANTHROPIC_API_KEY is not configured, so answers cannot be checked.");

  const lines = [TASKS[item.kind]];
  if (advanced && ADVANCED[item.kind]) lines.push(ADVANCED[item.kind]!);
  if (item.kind === "translate") lines.push(`Korean prompt: ${item.prompt}`);
  if (item.kind === "fix") lines.push(`Incorrect sentence shown: ${item.prompt}`);
  if (item.kind === "listen") lines.push(`English sentence heard: ${item.reveal.note ?? ""}`);
  if (item.kind === "converse" || item.kind === "speak") lines.push(`Question: ${item.prompt}`);
  const keyLabel =
    item.kind === "speak"
      ? "Model answer"
      : item.kind === "converse"
        ? "Example answer"
        : item.kind === "repeat"
          ? "Sentence to repeat"
          : item.kind === "extend"
            ? "Sentence to change"
            : "Answer key";
  lines.push(`${keyLabel}: ${item.reveal.answer}`);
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
    const parsed = JSON.parse(text) as { stars?: number; feedback?: string; corrected?: string };
    const stars = clampStars(parsed.stars);
    return {
      stars,
      verdict: verdictFor(stars),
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
  opts: { mode: "voice" | "text"; usedHint: boolean; advanced?: boolean },
): Promise<CheckResult> {
  const trimmed = answer.trim();
  if (!trimmed) {
    return {
      verdict: "incorrect",
      stars: 0,
      feedback: "답이 비어 있어요. 정답을 듣고 두 번 따라 말해 보세요.",
      reveal: item.reveal,
      mark: "retry",
    };
  }

  if (item.kind === "extend" && normalizeEnglish(trimmed) === normalizeEnglish(item.reveal.answer)) {
    return {
      verdict: "close",
      stars: 2,
      feedback: "문장을 그대로 말했어요. 장소, 시간, 음료처럼 한 가지를 바꿔서 다시 말해 보세요.",
      reveal: item.reveal,
      mark: "retry",
    };
  }

  if (exactMatch(item, trimmed)) {
    return {
      verdict: "correct",
      stars: 5,
      feedback: opts.usedHint ? "맞았어요! 다음에는 힌트 없이 해 봐요." : "정확해요!",
      reveal: item.reveal,
      mark: markFor("correct", opts.usedHint),
    };
  }

  const r = await modelCheck(item, trimmed, opts.mode, opts.advanced === true);
  return {
    verdict: r.verdict,
    stars: r.stars,
    feedback: r.feedback,
    ...(r.corrected && r.stars < 5 ? { corrected: r.corrected } : {}),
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
