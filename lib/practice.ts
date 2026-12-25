import {
  bankQuestions,
  bankRoleplaySets,
  seededRng,
  type ExamQuestion,
  type QuestionType,
} from "./questions";

/**
 * Practice by question type: a five-question drill of one OPIc question type,
 * asked and graded the way the real exam asks and grades that type.
 */

export const PRACTICE_QUESTION_COUNT = 5;

/** Five questions at the real exam's pace (40 minutes for 15) is about 13; rounded up. */
export const PRACTICE_TIME_LIMIT_SEC = 15 * 60;

export interface PracticeType {
  slug: string;
  label: string;
  labelKo: string;
  /** What the type asks for, in Korean, for the practice page. */
  blurbKo: string;
  /** What a rater looks for in this type — passed to the writer and the grader. */
  raterFocus: string;
  /** The question types that make up the five items. */
  types: QuestionType[];
}

export const PRACTICE_TYPES: PracticeType[] = [
  {
    slug: "description",
    label: "Description",
    labelKo: "묘사",
    blurbKo: "장소·사람·사물을 자세히 그려 보이듯 설명하는 문제예요. 실제 시험 2~4번에 자주 나와요.",
    raterFocus:
      "Rich, organized description: concrete detail, spatial organization, precise adjectives and nouns, and paragraph-length discourse rather than a list.",
    types: ["description", "description", "description", "description", "description"],
  },
  {
    slug: "routine",
    label: "Routine / Habit",
    labelKo: "루틴 · 습관",
    blurbKo: "평소에 무엇을 어떻게 하는지 순서대로 말하는 문제예요. 현재 시제와 빈도 표현이 중요해요.",
    raterFocus:
      "A clear step-by-step routine in the present tense, with sequencing words, frequency expressions and reasons for each habit.",
    types: ["habit", "habit", "habit", "habit", "habit"],
  },
  {
    slug: "past-experience",
    label: "Past Experience",
    labelKo: "과거 경험",
    blurbKo: "기억에 남는 일을 처음부터 끝까지 이야기하는 문제예요. 과거 시제와 사건의 전개가 핵심이에요.",
    raterFocus:
      "Narration in the past: setting, a sequence of events, the complication, the resolution and how the speaker felt — with consistent past-tense control.",
    types: ["past-experience", "past-experience", "past-experience", "past-experience", "past-experience"],
  },
  {
    slug: "comparison",
    label: "Comparison (Past vs. Present)",
    labelKo: "과거와 현재 비교",
    blurbKo: "예전과 지금을 비교하고 왜 달라졌는지 설명하는 문제예요. 시제를 오가는 능력을 봐요.",
    raterFocus:
      "Contrast across time frames (then vs. now), comparative structures, and reasons for the change — the speaker must move between past and present accurately.",
    types: ["comparison", "comparison", "comparison", "comparison", "comparison"],
  },
  {
    slug: "role-play",
    label: "Role Play",
    labelKo: "롤플레이",
    blurbKo: "상황을 연기하는 문제예요. 질문하기 → 문제 설명하고 요청하기 → 대안 제시하기 순서로 나와요.",
    raterFocus:
      "Acting out the situation in character: asking several relevant questions, explaining a problem clearly and making a request, and proposing and recommending alternatives.",
    types: ["roleplay-ask", "roleplay-problem", "roleplay-alternative", "roleplay-ask", "roleplay-problem"],
  },
  {
    slug: "social-issue",
    label: "Social Issue / Opinion",
    labelKo: "사회적 이슈 · 의견",
    blurbKo: "사회적인 주제에 대해 의견을 말하고 근거를 드는 문제예요. 실제 시험 마지막에 나와 AL을 가르는 문제예요.",
    raterFocus:
      "A clear position on an abstract or societal topic, supported with reasons and examples, acknowledging other views — sustained paragraph-length argument.",
    types: ["abstract-issue", "abstract-issue", "abstract-issue", "abstract-issue", "abstract-issue"],
  },
  {
    slug: "hypothetical",
    label: "Hypothetical Situation",
    labelKo: "가정 상황",
    blurbKo: "‘만약 ~라면 어떻게 하겠어요?’ 같은 가정 질문이에요. would, if 같은 가정 표현을 자연스럽게 써야 해요.",
    raterFocus:
      "Handling a hypothetical: conditional and modal structures (would, could, if…), a plan with reasons, and anticipated consequences.",
    types: ["hypothetical", "hypothetical", "hypothetical", "hypothetical", "hypothetical"],
  },
];

export function getPracticeType(slug: unknown): PracticeType | null {
  return PRACTICE_TYPES.find((p) => p.slug === slug) ?? null;
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The template the question writer varies: five bank questions of the type,
 * each on a different topic. Role play takes one whole linked set (ask →
 * request → alternatives) and the first two items of a second.
 */
export function buildPracticeTemplate(practice: PracticeType, seed: number): ExamQuestion[] {
  const rng = seededRng(seed);

  if (practice.slug === "role-play") {
    const [a, b] = shuffle(bankRoleplaySets(), rng);
    return [...a, ...b.slice(0, 2)];
  }

  const wanted = new Set(practice.types);
  const pool = shuffle(bankQuestions().filter((q) => wanted.has(q.type)), rng);
  const out: ExamQuestion[] = [];
  const topics = new Set<string>();
  for (const q of pool) {
    if (out.length >= PRACTICE_QUESTION_COUNT) break;
    if (topics.has(q.topic)) continue;
    topics.add(q.topic);
    out.push(q);
  }
  // A thin bank: allow a second question from a topic already used.
  for (const q of pool) {
    if (out.length >= PRACTICE_QUESTION_COUNT) break;
    if (!out.includes(q)) out.push(q);
  }
  return out;
}

/** Which practice drill trains a given exam question type (none for the self-introduction). */
export function practiceSlugForQuestionType(type: string): string | null {
  if (type.startsWith("roleplay")) return "role-play";
  const map: Record<string, string> = {
    description: "description",
    habit: "routine",
    "past-experience": "past-experience",
    comparison: "comparison",
    "abstract-issue": "social-issue",
    hypothetical: "hypothetical",
  };
  return map[type] ?? null;
}
