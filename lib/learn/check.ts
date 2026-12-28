import "server-only";

import Anthropic from "@anthropic-ai/sdk";

import type { Item } from "@/lib/learn/content";
import type { CheckResult, Mark, Stage, Verdict } from "@/lib/learn/types";

/**
 * Checks one course answer.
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

/**
 * The Advanced Full Course: students at IM3-IH aiming for AL. Replaces the
 * beginner system prompt, and is appended to the task like ADVANCED above.
 */
const AL_SYSTEM_PROMPT = `You are a precise, encouraging OPIc coach for Korean adults who already speak at Intermediate Mid to Intermediate High and are working toward Advanced Low (AL), the highest OPIc rating. You check one answer at a time.

What separates AL from IH: connected, paragraph-length speech instead of a string of sentences; steady control of past, present and future; full narration and description with specific detail; handling a complication; and giving reasons and evidence on unfamiliar or social topics. Occasional errors are fine at AL when they are not patterns and never block meaning.

General rules:
- The answer key is one example, not the only right answer. Accept any answer that is grammatical, natural, and says what was asked, including different but correct structures and word choices.
- Spoken answers come from speech recognition: ignore capitalization and punctuation, and do not penalize an obvious mis-hearing. Natural fillers and brief self-corrections (well, you know, I mean) are normal speech, not errors.
- stars: score the answer from 0 to 5, using the task's own scale where it gives one. Do not inflate: 5 means the answer would hold up at AL.
  5 = accurate, natural and complete. 4 = right, with one trivial slip. 3 = the meaning is right but there is a real error or something missing. 2 = several errors or only part of it. 1 = the meaning is wrong. 0 = empty, unrelated, or in the wrong language.
- feedback: Korean, at most three short sentences, specific. Name the one change that would most raise the answer, quoting the student's words and the better English. When the answer gets 5 stars, say briefly what made it strong.
- corrected: the student's own answer with its errors fixed and only clearly unnatural phrasing improved, keeping their words, details and length. Empty string when the answer gets 5 stars.`;

/** In place of the beginner speaking task, which is lenient about length. */
const FULL_SPEAK_TASK =
  "Task: an OPIc speaking question. The student heard it and answered aloud in their own words, about their own life or in the role they were given. The model answer is only a guide; never expect its content.";

const AL: Partial<Record<Item["kind"], string>> = {
  translate:
    "Level: AL course. The Korean is a long sentence, so check every part of it. 5 only if all the information is there, the clauses are connected as in the Korean, and the sentence is accurate and natural. A wrong tense, article, preposition, agreement or collocation, or one missing detail, makes it 3 at most; a missing clause makes it 2 at most. A different structure with the same meaning is fine.",
  fix: "Level: AL course. 5 only if the error is fixed and the whole sentence is correct and natural; any remaining slip makes it 3 at most.",
  converse:
    "Level: AL course. 5 = answers every part of the question directly in three or more connected sentences, with a specific detail, reason or example, the right time frame, and no real error; 4 = the same with one trivial slip; 3 = a correct answer that is only one or two sentences, or generic, or has one real error, or leaves out part of the question; 2 = several errors, or very thin; 1 = a fragment; 0 = empty, unrelated or not English. This scale replaces any earlier one.",
  speak:
    "Level: AL course: judge against OPIc AL. 5 = a sustained, organized answer of about ten or more connected sentences (roughly 130 words or more; about 80 or more for a self-introduction or a role play), answering every part of the question, with specific detail, controlled time frames, varied connectors and clauses, and no pattern of errors; 4 = clearly paragraph-length and organized, but with a few recurring small errors, or thin in one part; 3 = IH: on topic and connected but short (about 60-130 words), generic, or losing the time frame in places; 2 = IM: mostly simple separate sentences, or under about 60 words; 1 = barely answers the question; 0 = no answer or not English. For a role play, the student must act it out and do every requested part. Feedback: say what keeps it from the next level (length, detail, time frames, connection or accuracy) and give one English phrase or sentence to add.",
  extend:
    "Level: AL course. For 5 stars at least two parts of the sentence must be changed, with every clause kept and the grammar still right; changing only one part is 4 at most.",
  repeat:
    "Level: AL course. The sentence is long: judge as above, but a contraction said in full, or the reverse, is not an error.",
};

/** The Intermediate Course: students at IM1-IM2 aiming for IM3-IH. Used the same way as the AL prompts above. */
const IH_SYSTEM_PROMPT = `You are a precise, encouraging OPIc coach for Korean adults who speak at Intermediate Mid 1 to 2 (IM1-IM2) and are working toward Intermediate Mid 3 and Intermediate High (IM3-IH). You check one answer at a time.

What separates IM3-IH from IM1-IM2: sentences joined with because, so, but, when, while, if and who/which instead of a list of short ones; mostly correct past, present and future; specific details and reasons; and being able to tell a simple story or explain a problem from beginning to end. Some errors are normal at this level as long as they do not block meaning. Do not expect the length, abstract argument or complex grammar of an Advanced answer.

General rules:
- The answer key is one example, not the only right answer. Accept any answer that is grammatical, natural, and says what was asked, including different but correct structures and word choices.
- Spoken answers come from speech recognition: ignore capitalization and punctuation, and do not penalize an obvious mis-hearing. Natural fillers and brief self-corrections (well, you know, I mean) are normal speech, not errors.
- stars: score the answer from 0 to 5, using the task's own scale where it gives one.
  5 = accurate, natural and complete. 4 = right, with one trivial slip. 3 = the meaning is right but there is a real error or something missing. 2 = several errors or only part of it. 1 = the meaning is wrong. 0 = empty, unrelated, or in the wrong language.
- feedback: Korean, at most three short sentences, specific. Name the one change that would most raise the answer, quoting the student's words and the better English. When the answer gets 5 stars, say briefly what made it strong.
- corrected: the student's own answer with its errors fixed and only clearly unnatural phrasing improved, keeping their words, details and length. Empty string when the answer gets 5 stars.`;

const IH: Partial<Record<Item["kind"], string>> = {
  translate:
    "Level: intermediate course. 5 only if all the information is there and the sentence is accurate and natural. A wrong tense, article, preposition or agreement, or one missing detail, makes it 3 at most; a missing clause makes it 2 at most. A different structure with the same meaning is fine.",
  fix: "Level: intermediate course. 5 only if the error is fixed and the whole sentence is correct and natural; any remaining slip makes it 3 at most.",
  converse:
    "Level: intermediate course. 5 = answers every part of the question in two or more connected sentences, with a reason or a specific detail, the right time frame, and no real error; 4 = the same with one trivial slip; 3 = one correct sentence with no detail, or one real error, or part of the question left out; 2 = several errors; 1 = a fragment; 0 = empty, unrelated or not English. This scale replaces any earlier one.",
  speak:
    "Level: intermediate course: judge against OPIc IM3-IH. 5 = an organized answer of about seven or more connected sentences (roughly 80 words or more; about 50 or more for a self-introduction or a role play), answering every part of the question, with specific detail, linking words, the right time frames, and no error that blocks meaning; 4 = the same but with a few recurring small errors, or thin in one part; 3 = IM2: on topic but short (about 40-80 words), or mostly simple separate sentences, or losing the time frame; 2 = two or three simple sentences, or under about 40 words; 1 = barely answers the question; 0 = no answer or not English. For a role play, the student must act it out and do every requested part. Feedback: say what keeps it from the next level (length, detail, time frames, connection or accuracy) and give one English phrase or sentence to add.",
  extend:
    "Level: intermediate course. For 5 stars at least two parts of the sentence must be changed, with every clause kept and the grammar still right; changing only one part is 4 at most.",
  repeat:
    "Level: intermediate course. Judge as above, but a contraction said in full, or the reverse, is not an error.",
};

const STAGE_TASKS: Record<Stage, Partial<Record<Item["kind"], string>>> = { beginner: {}, im: ADVANCED, ih: IH, al: AL };

const SYSTEM_PROMPTS: Record<Stage, string> = {
  beginner: SYSTEM_PROMPT,
  im: SYSTEM_PROMPT,
  ih: IH_SYSTEM_PROMPT,
  al: AL_SYSTEM_PROMPT,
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

async function modelCheck(item: Item, answer: string, mode: "voice" | "text", stage: Stage) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new CheckError("ANTHROPIC_API_KEY is not configured, so answers cannot be checked.");

  /** The two courses above the Novice Course expect paragraph answers. */
  const long = stage === "ih" || stage === "al";
  const lines = [long && item.kind === "speak" ? FULL_SPEAK_TASK : TASKS[item.kind]];
  const stageTask = STAGE_TASKS[stage][item.kind];
  if (stageTask) lines.push(stageTask);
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
    // A corrected two-minute answer is long.
    max_tokens: long ? 4000 : 2000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM_PROMPTS[stage],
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
  opts: { mode: "voice" | "text"; usedHint: boolean; stage: Stage },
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

  const r = await modelCheck(item, trimmed, opts.mode, opts.stage);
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
