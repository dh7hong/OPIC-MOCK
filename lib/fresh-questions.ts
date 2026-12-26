import Anthropic from "@anthropic-ai/sdk";

import { prisma } from "@/lib/prisma";
import { NoveltyIndex, fingerprint } from "@/lib/novelty";
import { TYPE_LABEL, buildExam, seededRng, type ExamQuestion } from "@/lib/questions";
import {
  DIFFICULTY_INFO,
  FIRST_PART_COUNT,
  scaledTargetSec,
  type Difficulty,
} from "@/lib/levels";
import { describeSurvey, type Survey } from "@/lib/survey";
import { buildPracticeTemplate, type PracticeType } from "@/lib/practice";
import { PRACTICE_SAMPLES, PRACTICE_WRITER_GUIDE, TYPE_RULE } from "@/lib/practice-levels";

/**
 * Builds a sitting in which every question is new to this user, in two
 * parts: questions 1–6 at the level chosen before the exam, and 7–15 at the
 * level chosen again before question 7. Both parts come from the same
 * template form, drawn from a seed the client carries between them.
 *
 * The bank in lib/questions.ts still decides the shape of the form — which
 * topics the survey unlocks, the question type in each slot, the linked
 * role-play arc. Claude then writes a fresh variation of each slot, told what
 * this user has already been asked on those topics. Every result is checked
 * locally against the user's full question history; a slot that comes back
 * too close to an earlier question is rewritten, up to three rounds. A slot
 * that is still too close after that gets the writer's latest draft anyway
 * (or the bank question), so a sitting is never refused over the repeat rule.
 * The self-introduction is exempt from the repeat checks: every sitting opens
 * with it.
 */

export const QUESTION_MODEL = process.env.OPIC_QUESTION_MODEL ?? "claude-opus-5-5";
const MAX_ROUNDS = 3;
const PRIOR_PER_TOPIC = 40;

export class FreshQuestionsError extends Error {}

const SURVEY_RULES = `Structure, at every level:
- the three role-play items form ONE linked scenario: (1) ask the other person questions, (2) a problem arises and you must explain it and make a request, (3) propose alternatives. Invent a fresh scenario for this topic and keep it consistent across the three items. Role-play prompts are addressed to the examinee as "I'd like to give you a situation and ask you to act it out." or similar, varying the wording;
- the closing pair is an opinion question followed by a hypothetical, both on the given theme, at the depth the level allows;
- the self-introduction slot stays an invitation to introduce oneself, but vary its wording and what it invites them to include.

The examinee's survey changes every sitting, so it can include any mix of profile answers (home, neighbors, chores, how they get around, weekends, who they spend time with, music, films, meals, health, holidays, seasons, shopping, technology, English, goals, work and study). The question set must reflect THIS survey:
- Every topic slot is built on something the examinee selected. Mention the specific choice (e.g. the sport, the place, the kind of trip) rather than the general topic.
- Weave the profile answers into the slots where they fit naturally, so that across the sitting most of the profile answers come up at least once: e.g. who they go with, the season, the area they live in, their meals, their reason for learning English. Keep each slot's topic and question type.
- Build the role play and the closing pair around the examinee's life as the survey describes it where the theme allows.
- Never contradict an answer: do not ask someone who lives alone about their family at home, someone who does not exercise about their training routine, or a student about their manager.`;

const PRACTICE_RULES = (p: PracticeType, level: Difficulty) => `## This is a practice set, not a full sitting
The examinee chose to drill one OPIc question type: ${p.label}. Every slot is that type, at every difficulty: the level changes only how long and how hard the wording is, never what kind of question it is. If the level and the type seem to pull apart, keep the type and make the wording simpler.

What makes a question the right type:
${[...new Set(p.types)].map((t) => `- ${TYPE_RULE[t]}`).join("\n")}

An example of this type at this level (do not reuse it): "${PRACTICE_SAMPLES[p.slug]?.[level] ?? ""}"

Put each slot on its own everyday topic (the template's topic, or a close everyday alternative) so the five questions feel like five different OPIc items of this type. There is no survey: do not write "You indicated in the survey…"; ask about the examinee's own life in general terms instead (e.g. "Tell me about a café you like to go to…").

What a rater looks for in this type, so the question must invite it: ${p.raterFocus}

Role-play slots that share a topic form ONE linked scenario, in order: (1) ask the other person questions, (2) a problem arises and you explain it and make a request, (3) propose alternatives. Slots on a different topic are a second, separate scenario.`;

function systemPrompt(level: Difficulty, practice?: PracticeType): string {
  const surveyRules = practice
    ? PRACTICE_RULES(practice, level)
    : SURVEY_RULES;
  return `You write questions for a mock OPIc (Oral Proficiency Interview – computer) exam. You are given some slots of a template form. For each slot, write a NEW question that keeps the slot's question type and topic, pitched at the difficulty level below, and is a genuinely different question — a different angle, scenario, time frame, or detail — not a paraphrase. The template's wording is written for the hardest level; rewrite it to the level below, simplifying where the level asks for it.

## Difficulty: self-assessment level ${level} of 6
${practice ? PRACTICE_WRITER_GUIDE[level] : DIFFICULTY_INFO[level].writerGuide}

${surveyRules}

Style: the voice of the OPIc virtual interviewer — natural spoken English, second person, no numbering, no quotation marks around the whole question, and the length the level asks for.${practice ? "" : ' Mention the survey choice where the template does ("You indicated in the survey that…") but word it differently.'}

Every item must actually ask the examinee something: end with a question ("…?") or a clear request ("Tell me…", "Describe…", "Call the store and ask…"). A statement on its own, such as "You said you took a class a few years ago.", is not a question. When the level allows only one short sentence, fold the survey reference into the question itself ("You took a class a few years ago — what was it like?") or leave the reference out.

Hard rule: never reuse a question from the "already asked" lists, and do not produce a light rewording of one. If a topic has many earlier questions, pick an aspect none of them covered.`;
}

const SCHEMA = {
  type: "object",
  properties: {
    questions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          slot: { type: "string" },
          text: { type: "string" },
        },
        required: ["slot", "text"],
        additionalProperties: false,
      },
    },
  },
  required: ["questions"],
  additionalProperties: false,
} as const;

/** Verbs that open a request, as in "Tell me about…" or "Call the shop and…". */
const ASK_VERBS = new Set(
  "tell describe explain talk share give compare walk ask call leave imagine pretend act introduce say name list think suppose recommend suggest propose offer persuade convince make please let help pick choose set lay present discuss argue defend outline state go".split(" "),
);

/**
 * True when the text asks the examinee for something: it contains a question
 * mark, or one of its sentences opens with a request verb. A bare statement
 * ("You said you took a class a few years ago.") fails.
 */
export function asksSomething(text: string): boolean {
  if (text.includes("?")) return true;
  return text
    .split(/(?<=[.!])\s+|\s+[—–-]\s+|:\s+/)
    .some((sentence) => {
      const first = sentence.trim().replace(/^["'“‘(]+/, "").split(/[\s,]+/)[0]?.toLowerCase() ?? "";
      return ASK_VERBS.has(first);
    });
}

/** "parks-2" -> "parks"; the self-introduction slot "intro-1" -> "self". */
function topicOfSlot(slotId: string): string {
  const base = slotId.replace(/-\d+$/, "");
  return base === "intro" ? "self" : base;
}

async function loadHistory(userId: string) {
  const [issued, legacy] = await Promise.all([
    prisma.issuedQuestion.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: { text: true, topic: true },
    }),
    // Attempts answered before question tracking existed.
    prisma.answer.findMany({
      where: { session: { userId } },
      orderBy: { session: { createdAt: "desc" } },
      select: { questionText: true, questionId: true },
    }),
  ]);

  const all: { text: string; topic: string }[] = [
    ...issued,
    ...legacy.map((a) => ({ text: a.questionText, topic: topicOfSlot(a.questionId) })),
  ];
  return all;
}

type Slot = ExamQuestion & { position: number };

function describeSlot(s: Slot): string {
  return `slot "${s.id}" — #${s.position} · ${TYPE_LABEL[s.type]} · topic: ${s.topicLabel}\n  template: ${s.text}`;
}

async function askClaude(
  client: Anthropic,
  level: Difficulty,
  survey: Survey | null,
  slots: Slot[],
  priorByTopic: Map<string, string[]>,
  rejected: Map<string, string[]>,
  notQuestions: Map<string, string[]>,
  offType: Map<string, string[]>,
  practice?: PracticeType,
): Promise<Map<string, string>> {
  const topics = [...new Set(slots.map((s) => s.topic))];
  const priorBlock = topics
    .map((t) => {
      const label = slots.find((s) => s.topic === t)?.topicLabel ?? t;
      const prior = priorByTopic.get(t) ?? [];
      return `### ${label} (${t})\n${prior.length ? prior.map((p) => `- ${p}`).join("\n") : "- (none yet)"}`;
    })
    .join("\n\n");

  const rejectedBlock = [...rejected.entries()]
    .filter(([, texts]) => texts.length > 0)
    .map(([slot, texts]) => `- ${slot}: ${texts.map((t) => JSON.stringify(t)).join(" | ")}`)
    .join("\n");

  const notQuestionBlock = [...notQuestions.entries()]
    .filter(([, texts]) => texts.length > 0)
    .map(([slot, texts]) => `- ${slot}: ${texts.map((t) => JSON.stringify(t)).join(" | ")}`)
    .join("\n");

  const offTypeBlock = [...offType.entries()]
    .filter(([, texts]) => texts.length > 0)
    .map(([slot, texts]) => `- ${slot}: ${texts.map((t) => JSON.stringify(t)).join(" | ")}`)
    .join("\n");

  const prompt = `${survey ? `## Examinee's survey for this sitting\n${describeSurvey(survey)}` : `## Practice set: ${practice?.label ?? "one question type"} (no survey)`}

## Slots to write (return exactly one question per slot id)
${slots.map(describeSlot).join("\n\n")}

## Already asked to this examinee — do not repeat or lightly reword
${priorBlock}
${rejectedBlock ? `\n## Your earlier drafts that were rejected as too close to past questions — go in a clearly different direction\n${rejectedBlock}\n` : ""}${notQuestionBlock ? `\n## Your earlier drafts that were rejected because they ask nothing — each item must end with a question or a clear request\n${notQuestionBlock}\n` : ""}${offTypeBlock ? `\n## Your earlier drafts that were rejected as the wrong question type — write the type the slot names\n${offTypeBlock}\n` : ""}`;

  const stream = client.beta.messages.stream({
    model: QUESTION_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: systemPrompt(level, practice),
    // Low effort: the examinee is waiting on this before the clock starts.
    output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
    messages: [{ role: "user", content: prompt }],
  });
  const message = await stream.finalMessage();

  if (message.stop_reason === "refusal") throw new FreshQuestionsError("The question writer declined.");
  if (message.stop_reason === "max_tokens") throw new FreshQuestionsError("The question writer was cut off.");

  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  const parsed = JSON.parse(text) as { questions?: { slot?: string; text?: string }[] };

  const out = new Map<string, string>();
  for (const q of parsed.questions ?? []) {
    if (typeof q.slot === "string" && typeof q.text === "string" && q.text.trim().length >= 20) {
      out.set(q.slot, q.text.trim().replace(/\s+/g, " ").slice(0, 900));
    }
  }
  return out;
}

const JUDGE_PROMPT = `You check a mock-exam question set for repeats. For each candidate you get the earlier questions this examinee has already been asked on the same topic. Mark a candidate as a repeat if it asks essentially the same thing as any earlier question — the same scenario, angle, or story prompt, merely reworded or with trivial details swapped. A different angle, time frame, scenario, or aspect of the same topic is NOT a repeat. When in doubt, mark it as a repeat.`;

const JUDGE_SCHEMA = {
  type: "object",
  properties: {
    repeats: {
      type: "array",
      items: {
        type: "object",
        properties: { slot: { type: "string" }, earlier: { type: "string" } },
        required: ["slot", "earlier"],
        additionalProperties: false,
      },
    },
  },
  required: ["repeats"],
  additionalProperties: false,
} as const;

/** Semantic check: which candidates paraphrase an earlier question. */
async function judgeRepeats(
  client: Anthropic,
  candidates: { slot: Slot; text: string }[],
  priorByTopic: Map<string, string[]>,
): Promise<Set<string>> {
  const withHistory = candidates.filter((c) => (priorByTopic.get(c.slot.topic) ?? []).length > 0);
  if (withHistory.length === 0) return new Set();

  const body = withHistory
    .map((c) => {
      const prior = priorByTopic.get(c.slot.topic) ?? [];
      return `## Candidate ${c.slot.id} (${TYPE_LABEL[c.slot.type]}, ${c.slot.topicLabel})\n${c.text}\n\nEarlier questions on this topic:\n${prior.map((p) => `- ${p}`).join("\n")}`;
    })
    .join("\n\n");

  const stream = client.beta.messages.stream({
    model: QUESTION_MODEL,
    max_tokens: 8000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: JUDGE_PROMPT,
    output_config: { effort: "low", format: { type: "json_schema", schema: JUDGE_SCHEMA } },
    messages: [{ role: "user", content: body }],
  });
  const message = await stream.finalMessage();
  if (message.stop_reason !== "end_turn") {
    throw new FreshQuestionsError(`The repeat check did not finish (${message.stop_reason}).`);
  }
  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  const parsed = JSON.parse(text) as { repeats?: { slot?: string }[] };
  return new Set((parsed.repeats ?? []).map((r) => r.slot).filter((x): x is string => typeof x === "string"));
}

const TYPE_JUDGE_PROMPT = `You check that practice questions for the OPIc speaking exam are of the question type they are meant to be. For each candidate you get the rule for its type. List a candidate as off-type if the main thing it asks the examinee to do is not what the rule describes. Simple or short wording is fine: judge only the kind of question, not its difficulty. A question that does what the rule describes and adds a small follow-up is on type.`;

const TYPE_JUDGE_SCHEMA = {
  type: "object",
  properties: {
    offType: {
      type: "array",
      items: {
        type: "object",
        properties: { slot: { type: "string" }, reason: { type: "string" } },
        required: ["slot", "reason"],
        additionalProperties: false,
      },
    },
  },
  required: ["offType"],
  additionalProperties: false,
} as const;

/** Practice sets only: which candidates are not the question type being drilled. */
async function judgeTypes(client: Anthropic, candidates: { slot: Slot; text: string }[]): Promise<Set<string>> {
  if (candidates.length === 0) return new Set();
  const stream = client.beta.messages.stream({
    model: QUESTION_MODEL,
    max_tokens: 8000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: TYPE_JUDGE_PROMPT,
    output_config: { effort: "low", format: { type: "json_schema", schema: TYPE_JUDGE_SCHEMA } },
    messages: [
      {
        role: "user",
        content: candidates
          .map((c) => `## Candidate ${c.slot.id} — ${TYPE_LABEL[c.slot.type]}\nRule: ${TYPE_RULE[c.slot.type]}\nQuestion: ${c.text}`)
          .join("\n\n"),
      },
    ],
  });
  const message = await stream.finalMessage();
  if (message.stop_reason !== "end_turn") {
    throw new FreshQuestionsError(`The question type check did not finish (${message.stop_reason}).`);
  }
  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  const parsed = JSON.parse(text) as { offType?: { slot?: string }[] };
  return new Set((parsed.offType ?? []).map((r) => r.slot).filter((x): x is string => typeof x === "string"));
}

export interface ExamPart {
  /** 1: questions 1–6; 2: questions 7–15. */
  part: 1 | 2;
  level: Difficulty;
  /** Draws the template form; the same seed gives the same form for both parts. */
  seed: number;
}

export async function prepareFreshExam(
  userId: string,
  survey: Survey,
  { part, level, seed }: ExamPart,
): Promise<ExamQuestion[]> {
  const template = buildExam(survey, seededRng(seed));
  const slots: Slot[] = template
    .map((q, i) => ({
      ...q,
      targetSec: scaledTargetSec(q.targetSec, level),
      position: i + 1,
    }))
    .filter((s) => (part === 1 ? s.position <= FIRST_PART_COUNT : s.position > FIRST_PART_COUNT));

  return freshen(userId, slots, level, survey);
}

/**
 * A five-question practice set of one question type, every question new to
 * this user. Practice questions share the exam's history, so a question met
 * in practice is not met again in an exam, and the other way round.
 */
export async function prepareFreshPractice(
  userId: string,
  practice: PracticeType,
  level: Difficulty,
  seed: number,
): Promise<ExamQuestion[]> {
  const slots: Slot[] = buildPracticeTemplate(practice, seed).map((q, i) => ({
    ...q,
    targetSec: scaledTargetSec(q.targetSec, level),
    position: i + 1,
  }));
  return freshen(userId, slots, level, null, practice);
}

async function freshen(
  userId: string,
  slots: Slot[],
  level: Difficulty,
  survey: Survey | null,
  practice?: PracticeType,
): Promise<ExamQuestion[]> {
  const history = await loadHistory(userId);
  const index = new NoveltyIndex(history.map((h) => h.text));

  const priorByTopic = new Map<string, string[]>();
  for (const h of history) {
    const list = priorByTopic.get(h.topic) ?? [];
    if (list.length < PRIOR_PER_TOPIC) list.push(h.text);
    priorByTopic.set(h.topic, list);
  }

  const final = new Map<string, string>();
  const rejected = new Map<string, string[]>();
  const reject = (slotId: string, text: string) =>
    rejected.set(slotId, [...(rejected.get(slotId) ?? []), text]);
  const notQuestions = new Map<string, string[]>();
  /** Practice drafts that turned out to be some other question type. */
  const offType = new Map<string, string[]>();
  /** Each slot's most recent usable draft (one that asks something), even if it was judged a repeat. */
  const latestDraft = new Map<string, string>();

  /** The role-play items are linked scenarios: they pass or fail together. */
  const isRoleplay = (s: Slot) => s.type.startsWith("roleplay");
  /**
   * Every sitting opens with "introduce yourself", so after a few sittings any
   * wording of it looks like a repeat. It is exempt from the repeat checks.
   */
  const isIntro = (s: Slot) => s.type === "self-intro";

  const commit = (accepted: { slot: Slot; text: string }[]) => {
    for (const c of accepted) {
      final.set(c.slot.id, c.text);
      index.add(c.text);
    }
  };

  const apiKey = process.env.ANTHROPIC_API_KEY;
  let lastError: unknown = null;

  if (apiKey) {
    const client = new Anthropic({ apiKey });
    for (let round = 0; round < MAX_ROUNDS; round++) {
      const pending = slots.filter((s) => !final.has(s.id));
      if (pending.length === 0) break;
      try {
        const drafts = await askClaude(client, level, survey, pending, priorByTopic, rejected, notQuestions, offType, practice);

        // 1. Lexical check against history and against the rest of this set.
        const roundIndex = new NoveltyIndex();
        let candidates: { slot: Slot; text: string }[] = [];
        const unchecked: { slot: Slot; text: string }[] = [];
        for (const slot of pending) {
          const text = drafts.get(slot.id);
          if (!text) continue;
          // 0. A statement that asks nothing is sent back to be rewritten.
          if (!asksSomething(text)) {
            notQuestions.set(slot.id, [...(notQuestions.get(slot.id) ?? []), text]);
            continue;
          }
          // A practice draft becomes usable only once its type is confirmed below.
          if (!practice) latestDraft.set(slot.id, text);
          else unchecked.push({ slot, text });
          if (isIntro(slot)) {
            candidates.push({ slot, text });
            continue;
          }
          if (index.repeats(text) || roundIndex.repeats(text)) {
            reject(slot.id, text);
            continue;
          }
          roundIndex.add(text);
          candidates.push({ slot, text });
        }

        // 2. Semantic check for paraphrases the lexical check cannot see.
        //    A practice set is checked for question type at the same time.
        const [paraphrases, wrongType] = await Promise.all([
          judgeRepeats(
            client,
            candidates.filter((c) => !isIntro(c.slot)),
            priorByTopic,
          ),
          practice ? judgeTypes(client, unchecked) : new Set<string>(),
        ]);
        for (const c of unchecked) {
          if (wrongType.has(c.slot.id)) offType.set(c.slot.id, [...(offType.get(c.slot.id) ?? []), c.text]);
          else latestDraft.set(c.slot.id, c.text);
        }
        candidates = candidates.filter((c) => {
          if (wrongType.has(c.slot.id)) return false;
          if (!paraphrases.has(c.slot.id)) return true;
          reject(c.slot.id, c.text);
          return false;
        });

        // 3. Keep the role play whole: all three new, or rewrite all three.
        const rpPending = pending.filter(isRoleplay);
        const rpOk = rpPending.every((s) => candidates.some((c) => c.slot.id === s.id));
        if (!rpOk) candidates = candidates.filter((c) => !isRoleplay(c.slot));

        commit(candidates);
      } catch (e) {
        lastError = e;
        console.error("[fresh-questions] generation round failed", e);
      }
    }
  }

  // Without the writer (no key, or it failed), a bank question is still fine
  // for any slot where this user has never been given it or anything close.
  // The role play again goes in only as a complete set.
  const fallback = slots
    .filter((s) => !final.has(s.id))
    .filter((s) => !index.repeats(s.text));
  const rpMissing = slots.filter((s) => isRoleplay(s) && !final.has(s.id));
  const rpFallbackOk = rpMissing.every((s) => fallback.some((f) => f.id === s.id));
  commit(
    fallback
      .filter((s) => !isRoleplay(s) || rpFallbackOk)
      .map((s) => ({ slot: s, text: s.text })),
  );

  // Never refuse a sitting over the repeat rule. A slot still empty gets the
  // writer's latest draft for it, even one judged close to an earlier
  // question, and failing that the bank question. The role play takes the
  // latest drafts only as a complete set, so its scenario stays consistent.
  const stillMissing = slots.filter((s) => !final.has(s.id));
  if (stillMissing.length > 0) {
    console.warn("[fresh-questions] using closest drafts for", stillMissing.map((s) => s.id));
  }
  const rpStill = stillMissing.filter(isRoleplay);
  const rpDraftsOk = rpStill.every((s) => latestDraft.has(s.id));
  commit(
    stillMissing.map((s) => {
      const draft = latestDraft.get(s.id);
      const useDraft = draft !== undefined && (!isRoleplay(s) || rpDraftsOk);
      return { slot: s, text: useDraft ? draft : s.text };
    }),
  );
  if (stillMissing.length > 0 && lastError) {
    console.error("[fresh-questions] last generation error", lastError);
  }

  const questions = slots.map(({ position: _p, ...q }) => ({ ...q, text: final.get(q.id)! }));

  // Record the set as given before returning it, so it can never be handed
  // out again even if this sitting is abandoned.
  await prisma.issuedQuestion.createMany({
    data: questions.map((q) => ({
      userId,
      fingerprint: fingerprint(q.text),
      text: q.text,
      slotId: q.id,
      topic: q.topic,
    })),
    skipDuplicates: true,
  });

  return questions;
}
