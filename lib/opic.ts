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
  NL: "Produces isolated words and memorized phrases. Cannot yet sustain a turn.",
  NM: "Communicates minimally with formulaic phrases on very familiar topics.",
  NH: "Handles simple, predictable exchanges; sentences are short and often break down.",
  IL: "Creates simple sentences on familiar topics. Frequent pauses and self-repair.",
  IM1: "Sustains simple conversation in a series of sentences, with noticeable effort.",
  IM2: "Handles familiar topics more comfortably; connected sentences appear regularly.",
  IM3: "Speaks confidently on familiar topics with connected sentences and some detail.",
  IH: "Narrates and describes in paragraph-length discourse across major time frames. Falls short of Advanced when the unfamiliar or abstract appears.",
  AL: "Narrates and describes in full paragraphs across all major time frames, handles unexpected complications, and supports opinions on abstract topics.",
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
  novice: "Novice",
  "intermediate-low": "Intermediate Low–Mid",
  "intermediate-high": "Intermediate High",
  advanced: "Advanced",
};

export function bandVarForLevel(level: string | null | undefined): string {
  if (!isOpicLevel(level)) return "var(--baseline)";
  return BAND_VAR[BAND_OF[level]];
}

/** The five rubric criteria the grader scores, 0–5 each. */
export const RUBRIC = [
  {
    key: "fluency",
    label: "Fluency & delivery",
    blurb: "Pace, pausing, self-repair, and how much the listener has to work.",
  },
  {
    key: "grammar",
    label: "Grammar accuracy",
    blurb: "Control of tense, aspect, agreement, and complex structures.",
  },
  {
    key: "vocabulary",
    label: "Vocabulary range",
    blurb: "Precision, idiomaticity, and reach beyond high-frequency words.",
  },
  {
    key: "task",
    label: "Task completion",
    blurb: "Whether the question asked was actually, fully answered.",
  },
  {
    key: "coherence",
    label: "Coherence & cohesion",
    blurb: "Paragraph-level organization and connective use.",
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
  low: "Low — short or sparse responses limit how much can be judged",
  moderate: "Moderate — enough speech to place a level with some uncertainty",
  high: "High — ample, consistent speech across all question types",
};
