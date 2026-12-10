/**
 * The OPIc background survey. The real exam uses it to pick which topics the
 * interviewer asks about, so this app does the same — a question set is built
 * from what the examinee selects here.
 */

export interface SurveySection {
  key: SurveyKey;
  title: string;
  prompt: string;
  multi: boolean;
  /** Minimum selections required to continue. */
  min: number;
  options: { value: string; label: string }[];
}

export type SurveyKey = "occupation" | "living" | "leisure" | "hobbies" | "sports" | "travel";

export type Survey = Record<SurveyKey, string[]>;

export const SURVEY_SECTIONS: SurveySection[] = [
  {
    key: "occupation",
    title: "Part 1 — Occupation",
    prompt: "Which of the following best describes your current situation?",
    multi: false,
    min: 1,
    options: [
      { value: "student", label: "I am a student" },
      { value: "employed", label: "I work for a company or organization" },
      { value: "self-employed", label: "I am self-employed or run my own business" },
      { value: "between-jobs", label: "I am currently between jobs" },
      { value: "homemaker", label: "I manage a household" },
    ],
  },
  {
    key: "living",
    title: "Part 2 — Living situation",
    prompt: "Where and with whom do you currently live?",
    multi: false,
    min: 1,
    options: [
      { value: "alone", label: "I live alone" },
      { value: "with-family", label: "I live with family" },
      { value: "with-roommate", label: "I share a place with a roommate" },
      { value: "dorm", label: "I live in a dormitory or student housing" },
    ],
  },
  {
    key: "leisure",
    title: "Part 3 — Leisure activities",
    prompt: "What do you do in your free time? Choose at least two.",
    multi: true,
    min: 2,
    options: [
      { value: "parks", label: "Go to parks" },
      { value: "cafes", label: "Go to cafés" },
      { value: "movies", label: "Watch movies at the cinema" },
      { value: "concerts", label: "Go to concerts or live music" },
      { value: "museums", label: "Visit museums or galleries" },
      { value: "shopping", label: "Go shopping" },
      { value: "beach", label: "Go to the beach" },
      { value: "sports-events", label: "Watch live sports" },
      { value: "eating-out", label: "Eat out at restaurants" },
    ],
  },
  {
    key: "hobbies",
    title: "Part 4 — Hobbies and interests",
    prompt: "What are your hobbies or interests? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "music", label: "Listening to music" },
      { value: "reading", label: "Reading books" },
      { value: "cooking", label: "Cooking" },
      { value: "pets", label: "Keeping a pet" },
      { value: "photography", label: "Photography" },
      { value: "instrument", label: "Playing a musical instrument" },
      { value: "gaming", label: "Playing video games" },
      { value: "drawing", label: "Drawing or painting" },
    ],
  },
  {
    key: "sports",
    title: "Part 5 — Sports and exercise",
    prompt: "Which physical activities do you do? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "walking", label: "Walking" },
      { value: "jogging", label: "Jogging or running" },
      { value: "yoga", label: "Yoga or pilates" },
      { value: "swimming", label: "Swimming" },
      { value: "cycling", label: "Cycling" },
      { value: "hiking", label: "Hiking" },
      { value: "gym", label: "Working out at a gym" },
      { value: "team-sport", label: "A team sport (soccer, basketball, etc.)" },
      { value: "none", label: "I do not exercise regularly" },
    ],
  },
  {
    key: "travel",
    title: "Part 6 — Travel",
    prompt: "What kind of trips have you taken in the last few years? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "domestic-travel", label: "Domestic trips" },
      { value: "international-travel", label: "Trips abroad" },
      { value: "business-trip", label: "Business trips" },
      { value: "home-vacation", label: "Vacations spent at home" },
    ],
  },
];

export const EMPTY_SURVEY: Survey = {
  occupation: [],
  living: [],
  leisure: [],
  hobbies: [],
  sports: [],
  travel: [],
};

export function surveyComplete(s: Survey): boolean {
  return SURVEY_SECTIONS.every((sec) => s[sec.key].length >= sec.min);
}

/** A sensible preset so a user can start a sitting without filling the survey. */
export const DEFAULT_SURVEY: Survey = {
  occupation: ["employed"],
  living: ["with-family"],
  leisure: ["cafes", "movies"],
  hobbies: ["music", "reading"],
  sports: ["walking"],
  travel: ["domestic-travel", "international-travel"],
};

export function describeSurvey(s: Survey): string {
  const lookup = (key: SurveyKey, values: string[]) => {
    const sec = SURVEY_SECTIONS.find((x) => x.key === key);
    if (!sec) return values.join(", ");
    return values
      .map((v) => sec.options.find((o) => o.value === v)?.label ?? v)
      .join(", ");
  };
  return SURVEY_SECTIONS.filter((sec) => s[sec.key].length > 0)
    .map((sec) => `${sec.title.replace(/^Part \d+ — /, "")}: ${lookup(sec.key, s[sec.key])}`)
    .join("\n");
}
