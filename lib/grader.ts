import Anthropic from "@anthropic-ai/sdk";

import { OPIC_LEVELS, isOpicLevel, levelRank } from "./opic";
import { DIFFICULTY_INFO, FIRST_PART_COUNT, type Difficulty } from "./levels";
import { TYPE_LABEL, type QuestionType } from "./questions";
import type { AnswerMetrics, SessionMetrics } from "./metrics";
import type { Evaluation } from "./types";
import { describeSurvey, type Survey } from "./survey";

export const GRADER_MODEL = process.env.OPIC_GRADER_MODEL ?? "claude-opus-5";

export class GraderNotConfiguredError extends Error {
  constructor() {
    super("ANTHROPIC_API_KEY is not set, so the rubric evaluation could not run.");
    this.name = "GraderNotConfiguredError";
  }
}

const SCORE = { type: "number" as const };

const EVALUATION_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "estimatedLevel",
    "confidence",
    "overallScore",
    "rubric",
    "summary",
    "strengths",
    "weaknesses",
    "nextLevelAdvice",
    "perAnswer",
  ],
  properties: {
    estimatedLevel: { type: "string", enum: [...OPIC_LEVELS] },
    confidence: { type: "string", enum: ["low", "moderate", "high"] },
    overallScore: SCORE,
    rubric: {
      type: "object",
      additionalProperties: false,
      required: ["fluency", "grammar", "vocabulary", "task", "coherence"],
      properties: {
        fluency: SCORE,
        grammar: SCORE,
        vocabulary: SCORE,
        task: SCORE,
        coherence: SCORE,
      },
    },
    summary: { type: "string" },
    // minItems stops the grader leaving a whole section of the report blank;
    // the prompt asks for 3–5 of each.
    strengths: { type: "array", minItems: 1, items: { type: "string" } },
    weaknesses: { type: "array", minItems: 1, items: { type: "string" } },
    nextLevelAdvice: { type: "array", minItems: 1, items: { type: "string" } },
    perAnswer: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["index", "score", "levelEstimate", "feedback", "corrections"],
        properties: {
          index: { type: "integer" },
          score: SCORE,
          levelEstimate: { type: "string", enum: [...OPIC_LEVELS] },
          feedback: { type: "string" },
          corrections: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["original", "improved", "note"],
              properties: {
                original: { type: "string" },
                improved: { type: "string" },
                note: { type: "string" },
              },
            },
          },
        },
      },
    },
  },
} as const;

const SYSTEM_PROMPT = `You are a certified ACTFL/OPIc rater scoring a full-length OPIc mock exam. The examinee chose a difficulty (1–6) before question 1 and chose again before question 7, as in the real OPIc; the questions were pitched at those levels, and the user prompt says which. Your job is to produce the kind of report a serious test-taker can act on: an honest level placement plus specific, quotable evidence.

## The scale you assign

NL  Novice Low        — isolated words, no sustained turn.
NM  Novice Mid        — memorized formulaic phrases on very familiar topics.
NH  Novice High       — simple predictable exchanges; sentences break down under any load.
IL  Intermediate Low  — creates simple sentences; frequent pausing and self-repair.
IM1 Intermediate Mid 1— strings a few sentences together with visible effort.
IM2 Intermediate Mid 2— handles familiar topics; connected sentences appear regularly.
IM3 Intermediate Mid 3— confident and detailed on familiar topics; connected discourse is the norm.
IH  Intermediate High — narrates and describes in paragraph-length discourse across major time frames, but breaks down when the topic turns unfamiliar, abstract, or hypothetical.
AL  Advanced Low      — paragraph-length narration and description across ALL major time frames, handles an unexpected complication competently, and supports an opinion on an abstract topic.

## Difficulty and the ceiling it sets

The second difficulty choice (questions 7–15) sets the highest grade this sitting can award; the user prompt gives it. Never place the candidate above it, however strong the answers. Easier forms ask shorter, simpler questions: judge each answer against what its question asked for, and remember that a lower form gives less evidence for the upper levels.

## How to decide between IH and AL (when the form reaches that high)

At difficulty 5–6 the form is built to find that boundary. Weigh the closing abstract/hypothetical pair and the role play far more heavily than the description items. Specifically:

- AL requires sustained paragraph-length discourse on the ABSTRACT items, not just on the familiar ones. Strong descriptions plus a collapse on the social-issue question is IH, not AL.
- AL requires the role play's third item (negotiating an alternative) to actually be handled — options laid out and a recommendation supported. Merely restating the problem is IH.
- AL requires control of time frames under pressure. Past-tense endings that disappear during the narration items cap the result at IH regardless of fluency.
- Do not reward volume. A long answer that circles one idea is not paragraph-length discourse.

Apply the ceiling principle: a candidate is placed at the highest level they SUSTAIN, not the highest they touch once. A single excellent answer among weak ones does not raise the level.

## Scoring

Score each of the five criteria 0–5 (one decimal place is fine):
- fluency      — pace, pausing, self-repair, and how much work the listener has to do.
- grammar      — control of tense/aspect/agreement and of complex structures; weight errors that impede meaning over cosmetic slips.
- vocabulary   — precision, idiomaticity, reach beyond high-frequency words; circumlocution counts against precision.
- task         — whether the question actually asked was answered, fully, including all its parts.
- coherence    — paragraph-level organization and natural connective use.

overallScore is the weighted whole-performance figure on the same 0–5 scale; it need not be the mean.

Score each answer 0–5 and give it its own level estimate.

## Transcript caveats you must respect

These are machine transcripts of speech. Therefore:
- NEVER comment on punctuation, capitalization, or spelling, and never treat them as errors.
- Treat likely mishearings charitably; judge the structure you can infer.
- You cannot hear pronunciation, accent, or intonation. Do not score or comment on them.
- Disfluency counts in the metrics are reliable; use them as evidence for the fluency score.
- An empty or near-empty transcript means the question was skipped or the microphone failed. Score it 0, say so plainly in one sentence, and do not invent an analysis. Factor skipped items into 'confidence', not into the level as if the candidate had failed them linguistically.

## Confidence

"high" — ample, consistent speech across all question types.
"moderate" — enough to place a level, with some uncertainty.
"low" — several items skipped or very short; say in the summary that the placement is provisional.

## Feedback requirements

- Per-answer feedback: 2–4 sentences. Name what the answer did at the level it reached and the single most limiting thing about it. Quote short phrases from the transcript as evidence.
- Corrections: up to 3 per answer, drawn verbatim from the transcript. 'original' must be an exact quote. 'improved' is the version a speaker one level higher would produce. 'note' names the pattern in one short clause (e.g. "past tense on a completed event", "article with a countable singular"). Prefer recurring patterns over one-off slips. Return an empty array when an answer is empty or genuinely has nothing worth correcting.
- strengths / weaknesses: 3–5 items each, concrete and specific to this performance. Not "good vocabulary" but "reached for precise collocations like 'less crowded' and 'worth the effort' without hedging".
- nextLevelAdvice: 3–5 items, each an action the candidate can practise this week, ordered by how much it would move the score. Name the target level.
- summary: 3–5 sentences. Lead with the level and why that level rather than the one above and the one below.

## Language of the report

The candidate is Korean. Write every piece of commentary in natural, clear Korean (해요체): summary, strengths, weaknesses, nextLevelAdvice, each perAnswer feedback, and each correction's note. Keep these in English: quotes from the transcript (put them in quotation marks inside the Korean sentence), each correction's 'original' (an exact English quote) and 'improved' (the better English version), and level codes such as IH or AL. Use English grammar terms only where a Korean learner would expect them (e.g. "past tense(과거 시제)").

Be direct and exacting. Inflating the level does the candidate no favours before a real test.`;

interface AnswerForGrading {
  index: number;
  questionType: string;
  questionText: string;
  topicLabel: string;
  transcript: string;
  transcriptSource: string;
  playCount: number;
  skipped: boolean;
  metrics: AnswerMetrics;
}

const KOREAN_NOTE = `## Important: this sitting was answered in Korean
This is the optional Korean-answer practice exam. The examinee heard each question in English and answered aloud in Korean. Every transcript below is a faithful English translation of what they said, made by a translator told to add, improve and remove nothing.

Rate the answers as if the examinee had said exactly this English:
- Judge what was said: task completion, detail, narration across time frames, handling of the complication, support for opinions, organization and paragraph-length discourse. These carry over from Korean intact.
- The measured speed, filler and hedge figures were taken from the translation, not the examinee's speech. Do not use them for fluency; rate fluency from how sustained and connected the discourse is.
- Do not attribute grammar or vocabulary errors to the examinee; the English wording is the translator's. Grammar and vocabulary scores should reflect the range and complexity the content would demand in English (e.g. narrating in past, present and future, hypotheticals), not surface accuracy.
- In "corrections", show how a stronger answer would say it in English: quote a sentence from the translation and give a more advanced version, so the examinee can study it.
- In the summary, say plainly that this estimates the level the content would earn if delivered in English, not the examinee's English ability.

`;

/** What the grader is told about a practice-by-type drill. */
export interface PracticeContext {
  label: string;
  raterFocus: string;
}

function practiceNote(p: PracticeContext, count: number): string {
  return `## Important: this is a practice set of one question type
This is not a full 15-question sitting. The examinee chose to drill one OPIc question type — ${p.label} — and answered ${count} questions of that type, all at one difficulty. Rate it as a certified OPIc rater would rate these answers:
- Judge every answer against the function this type tests: ${p.raterFocus}
- estimatedLevel is the level these answers SUSTAIN on this task type, using the same scale and ceiling principle as a full sitting. Say in the summary that it reflects one question type only, and which level this type points to.
- The difficulty section's ceiling still applies. Where the guidance above refers to items this set does not contain (the closing pair, the role play, questions 7–15), ignore it; do not lower the level for missing item types.
- confidence can be at most "moderate": one task type cannot confirm a whole-exam level.
- task: weigh how fully each answer performed this type's specific function, not general talk on the topic.
- Write the same complete report as for a full exam. All of it is required: the summary, 3–5 strengths, 3–5 weaknesses, 3–5 nextLevelAdvice items, and for every answer 2–4 sentences of feedback plus corrections. A short set is no reason to shorten the report.
- nextLevelAdvice must be specific to answering this question type better (structures, openings, transitions and templates that work for it).

`;
}

function buildUserPrompt(
  difficulty: { start: Difficulty; final: Difficulty },
  survey: Survey,
  answers: AnswerForGrading[],
  session: SessionMetrics,
  timeUsedSec: number,
  answerLanguage: "en" | "ko" = "en",
  practice?: PracticeContext,
): string {
  const items = answers
    .map((a) => {
      const m = a.metrics;
      const label = TYPE_LABEL[a.questionType as QuestionType] ?? a.questionType;
      const body =
        a.skipped || !a.transcript.trim()
          ? "(no speech captured — skipped or microphone failure)"
          : a.transcript.trim();

      return [
        `### Question ${a.index + 1} — ${label} — topic: ${a.topicLabel}`,
        `Prompt: ${a.questionText}`,
        `Prompt plays used: ${a.playCount} of 2`,
        `Measured: ${m.durationSec}s spoken · ${m.wordCount} words · ${m.wpm} wpm · TTR ${m.ttr} · ${m.fillerCount} fillers + ${m.hedgeCount} hedges (${(m.fillerRate * 100).toFixed(1)}% of words) · ${m.repetitionCount} immediate repetitions · ~${m.avgWordsPerSentence} words/sentence · connectives used: ${m.connectivesUsed.length > 0 ? m.connectivesUsed.join(", ") : "none"}`,
        `Transcript source: ${a.transcriptSource}`,
        `Transcript:`,
        body,
      ].join("\n");
    })
    .join("\n\n");

  const start = DIFFICULTY_INFO[difficulty.start];
  const final = DIFFICULTY_INFO[difficulty.final];
  const difficultyBlock = practice
    ? `## Difficulty
- All ${answers.length} questions: difficulty ${final.level} of 6 (pitched at ${final.range}).
- Highest grade this set can award: ${final.ceiling}. Do not place the candidate, or any single answer, above ${final.ceiling}.`
    : `## Difficulty
- Questions 1–${FIRST_PART_COUNT}: difficulty ${start.level} of 6 (pitched at ${start.range}).
- Questions ${FIRST_PART_COUNT + 1}–15: difficulty ${final.level} of 6 (pitched at ${final.range}).
- Highest grade this sitting can award: ${final.ceiling}. Do not place the candidate, or any single answer, above ${final.ceiling}.`;

  return `A candidate has completed a ${answers.length}-question OPIc ${practice ? `practice set (${practice.label})` : "mock exam"}. Rate it.

${difficultyBlock}

${practice ? practiceNote(practice, answers.length) : ""}${answerLanguage === "ko" ? KOREAN_NOTE : ""}${
    practice
      ? ""
      : `## Background survey the question set was built from
${describeSurvey(survey)}
`
  }
## Whole-sitting measurements
- Answered: ${session.answered} of ${answers.length} questions (${session.skipped} without usable speech)
- Total speaking time: ${Math.round(session.totalSpeakingSec)}s across a ${Math.round(timeUsedSec / 60)}-minute sitting
- Total words: ${session.totalWords}
- Average speech rate: ${session.avgWpm} wpm
- Average lexical variety (TTR): ${session.avgTtr}
- Average filler + hedge density: ${(session.avgFillerRate * 100).toFixed(1)}% of words
- Average answer length: ${session.avgAnswerSec}s
- Average words per sentence: ${session.avgWordsPerSentence}
- Distinct discourse connectives across the whole exam: ${session.distinctConnectives}
- Share of answers reaching paragraph length (90+ words): ${(session.paragraphLengthRate * 100).toFixed(0)}%

## The answers

${items}

Produce the full evaluation. Include exactly one perAnswer entry for every question above, using the same zero-based index as the question number minus one.`;
}

function clamp(n: unknown, lo: number, hi: number, fallback: number): number {
  const v = typeof n === "number" && Number.isFinite(n) ? n : fallback;
  return Math.min(hi, Math.max(lo, Math.round(v * 10) / 10));
}

/**
 * Runs the rubric evaluation.
 *
 * Streams because a 15-answer report with per-answer corrections is a large
 * output and a non-streaming request at this `max_tokens` risks an HTTP
 * timeout. Server-side fallback is enabled so a classifier refusal on one
 * answer does not lose the whole sitting.
 */
export async function gradeExam(params: {
  /** The difficulty chosen before question 1 and again before question 7. */
  difficulty: { start: Difficulty; final: Difficulty };
  survey: Survey;
  answers: AnswerForGrading[];
  sessionMetrics: SessionMetrics;
  timeUsedSec: number;
  /** "ko" when the transcripts are English translations of Korean answers. */
  answerLanguage?: "en" | "ko";
  /** Set for a practice-by-type drill. */
  practice?: PracticeContext;
}): Promise<Evaluation> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new GraderNotConfiguredError();

  const client = new Anthropic({ apiKey });

  const stream = client.beta.messages.stream({
    model: GRADER_MODEL,
    max_tokens: 32000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM_PROMPT,
    output_config: {
      effort: "high",
      format: { type: "json_schema", schema: EVALUATION_SCHEMA },
    },
    messages: [
      {
        role: "user",
        content: buildUserPrompt(
          params.difficulty,
          params.survey,
          params.answers,
          params.sessionMetrics,
          params.timeUsedSec,
          params.answerLanguage ?? "en",
          params.practice,
        ),
      },
    ],
  });

  const message = await stream.finalMessage();

  if (message.stop_reason === "refusal") {
    throw new Error(
      `The grader declined to score this sitting (${message.stop_details?.category ?? "unspecified"}).`,
    );
  }
  if (message.stop_reason === "max_tokens") {
    throw new Error("The evaluation was cut off before it finished. Try grading again.");
  }

  const text = message.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");

  if (!text.trim()) throw new Error("The grader returned an empty evaluation.");

  let parsed: Evaluation;
  try {
    parsed = JSON.parse(text) as Evaluation;
  } catch {
    throw new Error("The grader returned output that was not valid JSON.");
  }

  // The second difficulty choice caps the grade, as in the real exam.
  const ceiling = DIFFICULTY_INFO[params.difficulty.final].ceiling;
  const cap = (level: string) =>
    isOpicLevel(level) && levelRank(level) > levelRank(ceiling) ? ceiling : level;

  // Normalize: the schema cannot express numeric bounds, so clamp here.
  const rubric = parsed.rubric ?? ({} as Evaluation["rubric"]);
  return {
    ...parsed,
    confidence: params.practice && parsed.confidence === "high" ? "moderate" : parsed.confidence,
    estimatedLevel: cap(parsed.estimatedLevel),
    overallScore: clamp(parsed.overallScore, 0, 5, 0),
    rubric: {
      fluency: clamp(rubric.fluency, 0, 5, 0),
      grammar: clamp(rubric.grammar, 0, 5, 0),
      vocabulary: clamp(rubric.vocabulary, 0, 5, 0),
      task: clamp(rubric.task, 0, 5, 0),
      coherence: clamp(rubric.coherence, 0, 5, 0),
    },
    strengths: parsed.strengths ?? [],
    weaknesses: parsed.weaknesses ?? [],
    nextLevelAdvice: parsed.nextLevelAdvice ?? [],
    perAnswer: (parsed.perAnswer ?? []).map((p) => ({
      ...p,
      levelEstimate: cap(p.levelEstimate),
      score: clamp(p.score, 0, 5, 0),
      corrections: p.corrections ?? [],
    })),
  };
}
