/**
 * The ACTFL/OPIc proficiency scale as used by the official OPIc score report,
 * plus the band grouping the results page colors by.
 */

export const OPIC_LEVELS = [
  "NL",
  "NM",
  "NH",
  "IL",
  "IM1",
  "IM2",
  "IM3",
  "IH",
  "AL",
] as const;

export type OpicLevel = (typeof OPIC_LEVELS)[number];

export function isOpicLevel(v: unknown): v is OpicLevel {
  return typeof v === "string" && (OPIC_LEVELS as readonly string[]).includes(v);
}

export function levelRank(level: OpicLevel): number {
  return OPIC_LEVELS.indexOf(level);
}

export const LEVEL_NAMES: Record<OpicLevel, string> = {
  NL: "Novice Low",
  NM: "Novice Mid",
  NH: "Novice High",
  IL: "Intermediate Low",
  IM1: "Intermediate Mid 1",
  IM2: "Intermediate Mid 2",
  IM3: "Intermediate Mid 3",
  IH: "Intermediate High",
  AL: "Advanced Low",
};

export const LEVEL_DESCRIPTIONS: Record<OpicLevel, string> = {
  NL: "단어 하나하나나 외운 표현만 말할 수 있어요. 아직 대화를 이어 가지는 못해요.",
  NM: "아주 익숙한 주제에 대해 정해진 표현으로 최소한의 의사소통을 해요.",
  NH: "간단하고 예측 가능한 대화는 할 수 있지만, 문장이 짧고 자주 끊겨요.",
  IL: "익숙한 주제에 대해 간단한 문장을 만들어요. 자주 멈추고 스스로 고쳐 말해요.",
  IM1: "여러 문장으로 간단한 대화를 이어 가지만, 눈에 띄게 힘들어해요.",
  IM2: "익숙한 주제를 더 편하게 다루고, 문장을 연결해 말하는 경우가 자주 보여요.",
  IM3: "익숙한 주제에 대해 자신 있게, 문장을 연결하고 세부 내용을 넣어 말해요.",
  IH: "주요 시제(과거·현재·미래)를 넘나들며 문단 길이로 이야기하고 묘사해요. 낯설거나 추상적인 주제가 나오면 Advanced 수준에 못 미쳐요.",
  AL: "모든 주요 시제에 걸쳐 완전한 문단으로 이야기하고 묘사하며, 예상치 못한 문제 상황을 해결하고, 추상적인 주제에 대해 의견을 근거와 함께 말해요.",
};

/**
 * Display bands. Colors come from the sequential blue ramp, held to the
 * ordinal floor (light: no lighter than step 250; dark: no darker than 600),
 * so every band clears 2:1 against its surface.
 */
export type LevelBand = "novice" | "intermediate-low" | "intermediate-high" | "advanced";

export const BAND_OF: Record<OpicLevel, LevelBand> = {
  NL: "novice",
  NM: "novice",
  NH: "novice",
  IL: "intermediate-low",
  IM1: "intermediate-low",
  IM2: "intermediate-low",
  IM3: "intermediate-low",
  IH: "intermediate-high",
  AL: "advanced",
};

export const BAND_VAR: Record<LevelBand, string> = {
  novice: "var(--band-1)",
  "intermediate-low": "var(--band-2)",
  "intermediate-high": "var(--band-3)",
  advanced: "var(--band-4)",
};

export const BAND_LABEL: Record<LevelBand, string> = {
  novice: "Novice(초급)",
  "intermediate-low": "Intermediate Low–Mid(중급 하·중)",
  "intermediate-high": "Intermediate High(중급 상)",
  advanced: "Advanced(고급)",
};

export function bandVarForLevel(level: string | null | undefined): string {
  if (!isOpicLevel(level)) return "var(--baseline)";
  return BAND_VAR[BAND_OF[level]];
}

/** The five rubric criteria the grader scores, 0–5 each. */
export const RUBRIC = [
  {
    key: "fluency",
    label: "유창성 · 전달력",
    blurb: "말하는 속도, 멈춤, 고쳐 말하기, 그리고 듣는 사람이 얼마나 애써야 하는지.",
  },
  {
    key: "grammar",
    label: "문법 정확성",
    blurb: "시제, 수 일치, 복잡한 문장 구조를 얼마나 정확하게 쓰는지.",
  },
  {
    key: "vocabulary",
    label: "어휘 범위",
    blurb: "단어 선택의 정확성, 자연스러운 표현, 쉬운 단어를 넘어서는 어휘력.",
  },
  {
    key: "task",
    label: "과제 수행",
    blurb: "질문에서 물어본 내용에 실제로, 빠짐없이 답했는지.",
  },
  {
    key: "coherence",
    label: "논리성 · 연결성",
    blurb: "문단 단위의 구성과 연결어(because, so, however 등) 사용.",
  },
] as const;

export type RubricKey = (typeof RUBRIC)[number]["key"];

/** Score 0–5 to a severity role, for meter fill color. */
export function scoreStatus(score: number): "good" | "warning" | "serious" | "critical" {
  if (score >= 4) return "good";
  if (score >= 3) return "warning";
  if (score >= 2) return "serious";
  return "critical";
}

export const CONFIDENCE_LABEL: Record<string, string> = {
  low: "낮음 — 답변이 짧거나 적어서 판단할 수 있는 범위가 제한돼요",
  moderate: "보통 — 등급을 정하기에 충분하지만 약간의 불확실성이 있어요",
  high: "높음 — 모든 유형의 질문에서 충분하고 일관된 답변이 있어요",
};
