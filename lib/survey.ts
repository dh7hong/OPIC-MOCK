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

// ---------------------------------------------------------------------------
// Korean version of the form. Only the wording changes: the stored values
// are the same, so the question set and the grader see the same survey
// whichever language the examinee filled it in.

export type SurveyLanguage = "en" | "ko";

interface SurveySectionKo {
  title: string;
  prompt: string;
  options: Record<string, string>;
}

export const SURVEY_KO: Record<SurveyKey, SurveySectionKo> = {
  occupation: {
    title: "1 · 직업",
    prompt: "현재 상황을 가장 잘 설명하는 것은 무엇인가요?",
    options: {
      student: "학생이에요",
      employed: "회사나 기관에 다니고 있어요",
      "self-employed": "자영업을 하거나 사업을 운영하고 있어요",
      "between-jobs": "현재 구직 중이에요",
      homemaker: "집안 살림을 하고 있어요",
    },
  },
  tenure: {
    title: "2 · 현재 역할을 해 온 기간",
    prompt: "지금 하고 있는 일(직장, 학업, 집안일 등)을 얼마나 오래 해 왔나요?",
    options: {
      "under-1": "1년 미만",
      "1-3": "1년 이상 3년 미만",
      "3-5": "3년 이상 5년 미만",
      "over-5": "5년 이상",
    },
  },
  leadership: {
    title: "3 · 다른 사람 이끌기",
    prompt: "직장, 학교, 또는 소속된 모임에서 다른 사람을 이끌거나 관리하나요?",
    options: {
      manager: "네, 팀을 관리하고 있어요",
      sometimes: "가끔 프로젝트나 모임을 이끌어요",
      no: "아니요, 주로 혼자 일하거나 팀원으로 일해요",
    },
  },
  classes: {
    title: "4 · 수업",
    prompt: "현재 듣고 있는 수업이 있나요? 또는 최근에 들은 적이 있나요?",
    options: {
      degree: "네, 학위 과정을 밟고 있어요",
      continuing: "네, 어학이나 평생교육 수업을 듣고 있어요",
      recent: "지금은 아니지만 최근 5년 안에 들었어요",
      none: "최근 5년 동안 들은 적이 없어요",
    },
  },
  living: {
    title: "5 · 거주 형태",
    prompt: "현재 누구와 함께 살고 있나요?",
    options: {
      alone: "혼자 살아요",
      "with-family": "가족과 함께 살아요",
      "with-roommate": "룸메이트와 함께 살아요",
      dorm: "기숙사나 학생 숙소에 살아요",
    },
  },
  homeType: {
    title: "6 · 집의 종류",
    prompt: "어떤 종류의 집에 살고 있나요?",
    options: {
      apartment: "아파트",
      house: "단독주택",
      studio: "원룸 또는 오피스텔",
      shared: "기숙사 또는 셰어하우스",
    },
  },
  area: {
    title: "7 · 사는 지역",
    prompt: "사는 지역을 가장 잘 설명하는 것은 무엇인가요?",
    options: {
      "city-center": "번화한 도심",
      suburb: "주거 지역 또는 교외",
      town: "작은 마을",
      countryside: "시골",
    },
  },
  commute: {
    title: "8 · 이동 수단",
    prompt: "평소에 주로 어떻게 이동하나요? 하나 이상 고르세요.",
    options: {
      "public-transport": "지하철 또는 버스",
      car: "자동차",
      bike: "자전거 또는 킥보드",
      "on-foot": "걸어서",
      taxi: "택시 또는 차량 호출 서비스",
    },
  },
  leisure: {
    title: "9 · 여가 활동",
    prompt: "여가 시간에 무엇을 하나요? 두 개 이상 고르세요.",
    options: {
      parks: "공원 가기",
      cafes: "카페 가기",
      movies: "영화관에서 영화 보기",
      concerts: "콘서트나 공연 보기",
      museums: "박물관이나 미술관 가기",
      shopping: "쇼핑하기",
      beach: "해변 가기",
      "sports-events": "스포츠 경기 관람하기",
      "eating-out": "식당에서 외식하기",
      camping: "캠핑하기",
      bars: "술집이나 펍 가기",
      drives: "드라이브하기",
      volunteering: "자원봉사하기",
      "tv-shows": "TV나 리얼리티 쇼 보기",
    },
  },
  hobbies: {
    title: "10 · 취미와 관심사",
    prompt: "취미나 관심사는 무엇인가요? 하나 이상 고르세요.",
    options: {
      music: "음악 감상",
      reading: "독서",
      cooking: "요리",
      pets: "반려동물 키우기",
      photography: "사진 찍기",
      instrument: "악기 연주",
      gaming: "비디오 게임",
      drawing: "그림 그리기",
      gardening: "정원 가꾸기",
      writing: "글쓰기 (일기, 블로그, 이야기)",
      singing: "노래 부르기 또는 노래방",
      "board-games": "보드게임",
    },
  },
  sports: {
    title: "11 · 운동",
    prompt: "어떤 운동을 하나요? 하나 이상 고르세요.",
    options: {
      walking: "걷기",
      jogging: "조깅 또는 달리기",
      yoga: "요가 또는 필라테스",
      swimming: "수영",
      cycling: "자전거 타기",
      hiking: "등산",
      gym: "헬스장에서 운동하기",
      "team-sport": "단체 운동 (축구, 농구 등)",
      tennis: "테니스",
      golf: "골프",
      skiing: "스키 또는 스노보드",
      "martial-arts": "무술 (태권도, 유도, 복싱 등)",
      none: "규칙적으로 운동하지 않아요",
    },
  },
  travel: {
    title: "12 · 여행",
    prompt: "최근 몇 년 동안 어떤 여행을 했나요? 하나 이상 고르세요.",
    options: {
      "domestic-travel": "국내 여행",
      "international-travel": "해외여행",
      "business-trip": "출장",
      "home-vacation": "집에서 보내는 휴가",
      "road-trip": "자동차 여행",
      "visiting-relatives": "다른 도시에 사는 친척 방문",
    },
  },
  holidays: {
    title: "13 · 공휴일",
    prompt: "공휴일은 주로 어떻게 보내나요?",
    options: {
      family: "가족 모임을 해요",
      trips: "짧은 여행을 가요",
      rest: "집에서 쉬어요",
      working: "일하거나 공부해요",
    },
  },
  tech: {
    title: "14 · 기술",
    prompt: "일상생활에서 가장 많이 사용하는 것은 무엇인가요? 하나 이상 고르세요.",
    options: {
      "social-media": "소셜 미디어",
      streaming: "영상 또는 음악 스트리밍",
      apps: "은행, 쇼핑, 배달 앱",
      "smart-home": "스마트홈 기기",
      "ai-tools": "AI 비서 또는 챗봇",
    },
  },
  english: {
    title: "15 · 영어 사용",
    prompt: "영어를 주로 어디에서 사용하나요? 하나 이상 고르세요.",
    options: {
      work: "직장에서",
      school: "학교에서",
      travel: "여행할 때",
      online: "온라인에서 (영상, 게임, 읽기)",
      rarely: "거의 사용하지 않아요",
    },
  },
};

/** A section's wording in the chosen language. */
export function localizedSection(section: SurveySection, lang: SurveyLanguage): SurveySection {
  if (lang === "en") return section;
  const ko = SURVEY_KO[section.key];
  return {
    ...section,
    title: ko.title,
    prompt: ko.prompt,
    options: section.options.map((o) => ({ ...o, label: ko.options[o.value] ?? o.label })),
  };
}
