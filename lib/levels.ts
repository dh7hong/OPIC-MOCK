import type { OpicLevel } from "./opic";

/**
 * The six self-assessment levels an examinee chooses from before question 1,
 * and again before question 7. The first choice sets questions 1–6; the
 * second sets questions 7–15 and the highest grade the sitting can award.
 */

export const DIFFICULTIES = [1, 2, 3, 4, 5, 6] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/** Questions answered at the first choice; the second choice starts after this one. */
export const FIRST_PART_COUNT = 6;

export function isDifficulty(v: unknown): v is Difficulty {
  return typeof v === "number" && (DIFFICULTIES as readonly number[]).includes(v);
}

export interface DifficultyInfo {
  level: Difficulty;
  /** The range of levels the questions are pitched at. */
  range: string;
  /** Estimated highest grade attainable, as shown to the examinee. */
  ceilingLabel: string;
  /** The highest grade the report can give when this is the second choice. */
  ceiling: OpicLevel;
  /** One sentence, in Korean, on what this level's questions are like. */
  blurbKo: string;
  /** A sample question at this level, played on the level picker. */
  sample: string;
  /** Answer-length factor applied to the full-length targets (level 6 = 1). */
  lengthFactor: number;
  /** Instructions for the question writer. */
  writerGuide: string;
}

export const DIFFICULTY_INFO: Record<Difficulty, DifficultyInfo> = {
  1: {
    level: 1,
    range: "NL – NH",
    ceilingLabel: "IL",
    ceiling: "IL",
    blurbKo: "아주 짧고 쉬운 질문이에요. 단어나 짧은 문장으로 답해도 돼요.",
    sample: "Tell me about your home. How many rooms does it have?",
    lengthFactor: 0.35,
    writerGuide:
      "Level 1 (Novice Low to Novice High; highest attainable grade IL). One short sentence of 8–15 common words. Ask about one concrete, familiar thing at a time, in the present tense (home, family, food, weekend, likes). No complications, no comparisons across time, no opinions about society. Past-narration slots become a simple 'What did you do last weekend?'-style question. Comparison slots become a simple 'Which do you like more, A or B?'. Role-play slots stay very simple: ask the other person two or three simple questions; tell someone about a simple problem; say what you will do instead. The closing pair becomes two simple personal-preference questions ('What is your favorite…? Why?').",
  },
  2: {
    level: 2,
    range: "NL – IL",
    ceilingLabel: "IM – IH",
    ceiling: "IH",
    blurbKo: "쉽고 익숙한 주제의 짧은 질문이에요. 간단한 문장 몇 개로 답해요.",
    sample: "What do you usually do on the weekend? Tell me about it.",
    lengthFactor: 0.5,
    writerGuide:
      "Level 2 (Novice Low to Intermediate Low; highest attainable grade IM–IH). One or two short sentences, 12–25 common words. Familiar, everyday topics; present tense, with simple past where the slot asks for an experience ('Tell me about the last time you…'). Ask for a few simple details, not a full story. Comparison slots ask simply what is different now from before. Role-play: ask three questions; explain a simple problem and ask for help; suggest one other option. The closing pair: a simple opinion on a familiar topic ('Do you think… is good? Why?') and a simple 'What would you do if…' about daily life.",
  },
  3: {
    level: 3,
    range: "IL – IM2",
    ceilingLabel: "IH",
    ceiling: "IH",
    blurbKo: "익숙한 주제를 묘사하고 간단한 경험을 말하는 질문이에요.",
    sample:
      "You said you like going to cafés. Describe your favorite café. What does it look like, and why do you like going there?",
    lengthFactor: 0.65,
    writerGuide:
      "Level 3 (Intermediate Low to Intermediate Mid 2; highest attainable grade IH). Two sentences, 20–35 words, plain everyday vocabulary. Description and routine items ask for a handful of concrete details. Past-experience items ask for one memorable experience: when, who with, what happened. Comparison items ask how something has changed and one reason why. Role-play: ask three or four questions; explain a problem and make a request; suggest an alternative. The closing pair is about familiar life rather than society: an opinion with reasons, then a 'What would you do if…' situation.",
  },
  4: {
    level: 4,
    range: "IM2 – IM3",
    ceilingLabel: "AL",
    ceiling: "AL",
    blurbKo: "자세한 묘사, 과거 경험 이야기, 과거와 현재 비교를 요구하는 질문이에요.",
    sample:
      "Tell me about a memorable trip you took. Where did you go, who did you go with, and what happened during the trip that made it so memorable?",
    lengthFactor: 0.8,
    writerGuide:
      "Level 4 (Intermediate Mid 2 to Intermediate Mid 3; highest attainable grade AL). Two or three sentences, 30–45 words. Ask for connected, detailed answers on familiar topics. Past-experience items ask for a specific story with what went wrong or what was surprising. Comparison items contrast then and now and ask why it changed. Role-play: ask three or four questions; explain a problem and make a request; propose two or three alternatives. The closing pair: an opinion on a familiar social topic with reasons and an example, then a hypothetical situation.",
  },
  5: {
    level: 5,
    range: "IH – AL",
    ceilingLabel: "AL",
    ceiling: "AL",
    blurbKo: "경험과 비교에 더해 예상치 못한 상황과 사회적 이슈를 다루는 질문이에요.",
    sample:
      "Compare the parks you visited as a child with the parks you go to now. What has changed about them, and why do you think those changes happened?",
    lengthFactor: 0.9,
    writerGuide:
      "Level 5 (Intermediate High to Advanced Low; highest attainable grade AL). Three or four sentences. Demand paragraph-length answers: rich description, a specific story with setting, complication and resolution, contrasts across time with reasons. Role-play: ask three or four questions; explain a problem and request a fix; negotiate alternatives. The closing pair: a social issue connected to everyday life, with an opinion supported by reasons, then a hypothetical.",
  },
  6: {
    level: 6,
    range: "AL",
    ceilingLabel: "AL",
    ceiling: "AL",
    blurbKo: "가장 어려운 단계예요. 문단 길이의 답과 추상적·사회적 의견을 요구해요.",
    sample:
      "Many people say technology has made our lives more stressful rather than easier. What is your opinion? Support your view with specific reasons and examples.",
    lengthFactor: 1,
    writerGuide:
      "Level 6 (Advanced Low; highest attainable grade AL), the hardest standard form. Three or four sentences. Demand paragraph-length spoken answers, never a one-line reply; description and routine items ask for rich concrete detail; past-narration items ask for one specific story with setting, complication, and resolution; comparison items force a contrast across time (then vs. now) and ask why it changed; the role play requires negotiating an alternative, not just asking; the closing pair is abstract and societal: an opinion on a social issue argued with reasons, then a hypothetical.",
  },
};

/** Seconds of speech a question at this level is designed to elicit. */
export function scaledTargetSec(fullSec: number, level: Difficulty): number {
  return Math.max(15, Math.round((fullSec * DIFFICULTY_INFO[level].lengthFactor) / 5) * 5);
}
