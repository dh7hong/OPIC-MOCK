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

export type SurveyKey =
  | "occupation"
  | "tenure"
  | "leadership"
  | "classes"
  | "living"
  | "homeType"
  | "area"
  | "commute"
  | "leisure"
  | "hobbies"
  | "sports"
  | "travel"
  | "holidays"
  | "tech"
  | "english";

export type Survey = Record<SurveyKey, string[]>;

/** Fifteen questions, in the order the form shows them. */
export const SURVEY_SECTIONS: SurveySection[] = [
  // ----- Work and study ------------------------------------------------------
  {
    key: "occupation",
    title: "1 · Occupation",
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
    key: "tenure",
    title: "2 · Time in your current role",
    prompt: "How long have you been doing what you do now (your job, studies, or role at home)?",
    multi: false,
    min: 1,
    options: [
      { value: "under-1", label: "Less than a year" },
      { value: "1-3", label: "1 to 3 years" },
      { value: "3-5", label: "3 to 5 years" },
      { value: "over-5", label: "More than 5 years" },
    ],
  },
  {
    key: "leadership",
    title: "3 · Leading others",
    prompt: "Do you lead or manage other people — at work, at school, or in a group you belong to?",
    multi: false,
    min: 1,
    options: [
      { value: "manager", label: "Yes, I manage a team" },
      { value: "sometimes", label: "Sometimes, I lead projects or groups" },
      { value: "no", label: "No, I mostly work on my own or as a team member" },
    ],
  },
  {
    key: "classes",
    title: "4 · Classes",
    prompt: "Are you taking any classes, or have you recently?",
    multi: false,
    min: 1,
    options: [
      { value: "degree", label: "Yes, I'm working toward a degree" },
      { value: "continuing", label: "Yes, language or continuing-education classes" },
      { value: "recent", label: "Not now, but within the last five years" },
      { value: "none", label: "Not in the last five years" },
    ],
  },

  // ----- Home ----------------------------------------------------------------
  {
    key: "living",
    title: "5 · Living situation",
    prompt: "Who do you currently live with?",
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
    key: "homeType",
    title: "6 · Type of home",
    prompt: "What kind of home do you live in?",
    multi: false,
    min: 1,
    options: [
      { value: "apartment", label: "An apartment" },
      { value: "house", label: "A house" },
      { value: "studio", label: "A studio or one-room flat" },
      { value: "shared", label: "A dormitory or shared housing" },
    ],
  },
  {
    key: "area",
    title: "7 · Where you live",
    prompt: "Which best describes the area you live in?",
    multi: false,
    min: 1,
    options: [
      { value: "city-center", label: "A busy city center" },
      { value: "suburb", label: "A residential area or suburb" },
      { value: "town", label: "A small town" },
      { value: "countryside", label: "The countryside" },
    ],
  },
  {
    key: "commute",
    title: "8 · Getting around",
    prompt: "How do you usually get around? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "public-transport", label: "Subway or bus" },
      { value: "car", label: "Car" },
      { value: "bike", label: "Bicycle or scooter" },
      { value: "on-foot", label: "On foot" },
      { value: "taxi", label: "Taxi or ride-hailing" },
    ],
  },

  // ----- Free time -----------------------------------------------------------
  {
    key: "leisure",
    title: "9 · Leisure activities",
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
      { value: "camping", label: "Go camping" },
      { value: "bars", label: "Go to bars or pubs" },
      { value: "drives", label: "Go for drives" },
      { value: "volunteering", label: "Volunteer" },
      { value: "tv-shows", label: "Watch TV or reality shows" },
    ],
  },
  {
    key: "hobbies",
    title: "10 · Hobbies and interests",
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
      { value: "gardening", label: "Gardening" },
      { value: "writing", label: "Writing (journal, blog, stories)" },
      { value: "singing", label: "Singing or karaoke" },
      { value: "board-games", label: "Board games" },
    ],
  },
  {
    key: "sports",
    title: "11 · Sports and exercise",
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
      { value: "tennis", label: "Tennis" },
      { value: "golf", label: "Golf" },
      { value: "skiing", label: "Skiing or snowboarding" },
      { value: "martial-arts", label: "Martial arts (taekwondo, judo, boxing, etc.)" },
      { value: "none", label: "I do not exercise regularly" },
    ],
  },
  {
    key: "travel",
    title: "12 · Travel",
    prompt: "What kind of trips have you taken in the last few years? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "domestic-travel", label: "Domestic trips" },
      { value: "international-travel", label: "Trips abroad" },
      { value: "business-trip", label: "Business trips" },
      { value: "home-vacation", label: "Vacations spent at home" },
      { value: "road-trip", label: "Road trips" },
      { value: "visiting-relatives", label: "Visiting relatives in another city" },
    ],
  },

  // ----- Everyday life -------------------------------------------------------
  {
    key: "holidays",
    title: "13 · Public holidays",
    prompt: "How do you usually spend public holidays?",
    multi: false,
    min: 1,
    options: [
      { value: "family", label: "With family gatherings" },
      { value: "trips", label: "On short trips" },
      { value: "rest", label: "Resting at home" },
      { value: "working", label: "Working or studying" },
    ],
  },
  {
    key: "tech",
    title: "14 · Technology",
    prompt: "Which of these do you use most in daily life? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "social-media", label: "Social media" },
      { value: "streaming", label: "Video or music streaming" },
      { value: "apps", label: "Banking, shopping, or delivery apps" },
      { value: "smart-home", label: "Smart-home devices" },
      { value: "ai-tools", label: "AI assistants or chatbots" },
    ],
  },
  {
    key: "english",
    title: "15 · Using English",
    prompt: "Where do you use English most? Choose at least one.",
    multi: true,
    min: 1,
    options: [
      { value: "work", label: "At work" },
      { value: "school", label: "At school" },
      { value: "travel", label: "When traveling" },
      { value: "online", label: "Online, for videos, games, or reading" },
      { value: "rarely", label: "I rarely use it" },
    ],
  },
];

export const EMPTY_SURVEY: Survey = Object.fromEntries(
  SURVEY_SECTIONS.map((s) => [s.key, []]),
) as unknown as Survey;

export function surveyComplete(s: Survey): boolean {
  return SURVEY_SECTIONS.every((sec) => (s[sec.key] ?? []).length >= sec.min);
}

/** A sensible preset so a user can start a sitting without filling the survey. */
export const DEFAULT_SURVEY: Survey = {
  occupation: ["employed"],
  tenure: ["1-3"],
  leadership: ["sometimes"],
  classes: ["continuing"],
  living: ["with-family"],
  homeType: ["apartment"],
  area: ["suburb"],
  commute: ["public-transport"],
  leisure: ["cafes", "movies", "camping"],
  hobbies: ["music", "reading"],
  sports: ["walking", "tennis"],
  travel: ["domestic-travel", "international-travel"],
  holidays: ["family"],
  tech: ["streaming", "apps"],
  english: ["work", "online"],
};

export function describeSurvey(s: Survey): string {
  const lookup = (key: SurveyKey, values: string[]) => {
    const sec = SURVEY_SECTIONS.find((x) => x.key === key);
    if (!sec) return values.join(", ");
    return values
      .map((v) => sec.options.find((o) => o.value === v)?.label ?? v)
      .join(", ");
  };
  // Surveys saved before the survey grew to 15 questions lack the new keys.
  return SURVEY_SECTIONS.filter((sec) => (s[sec.key] ?? []).length > 0)
    .map((sec) => `${sec.title.replace(/^\d+ · /, "")}: ${lookup(sec.key, s[sec.key])}`)
    .join("\n");
}
