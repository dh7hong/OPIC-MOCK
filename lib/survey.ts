/**
 * The OPIc background survey. The real exam uses it to pick which topics the
 * interviewer asks about, so this app does the same — a question set is built
 * from what the examinee selects here.
 *
 * Every sitting gets its own survey form (see buildSurveyForm):
 * - the CORE questions (work, classes, home, leisure, hobbies, sports,
 *   travel) are always asked, because they decide the exam's topics, but
 *   their wording and the options offered change from sitting to sitting;
 * - EXTRA profile questions are drawn from a larger pool, so each sitting
 *   asks about different parts of the examinee's life. The question writer
 *   uses those answers to make the exam questions personal.
 *
 * Every question and option exists in English and Korean. Only the wording
 * differs: the stored values are the same, so the question set and the grader
 * see the same survey whichever language it was filled in.
 */

export type SurveyLanguage = "en" | "ko";

export interface Localized {
  en: string;
  ko: string;
}

export type SurveyKey =
  // core
  | "occupation"
  | "classes"
  | "living"
  | "leisure"
  | "hobbies"
  | "sports"
  | "travel"
  // extra profile questions
  | "tenure"
  | "leadership"
  | "homeType"
  | "area"
  | "neighbors"
  | "chores"
  | "commute"
  | "weekend"
  | "socialCircle"
  | "musicGenre"
  | "movieGenre"
  | "food"
  | "health"
  | "holidays"
  | "season"
  | "shopping"
  | "tech"
  | "english"
  | "englishWhy"
  | "goals";

/** Only the questions shown in that sitting have answers. */
export type Survey = Partial<Record<SurveyKey, string[]>>;

interface SectionDef {
  key: SurveyKey;
  /** Core questions are asked in every sitting. */
  core: boolean;
  /** Position in the form, so the questions flow by theme. */
  order: number;
  title: Localized;
  /** Wordings of the question; one is picked per sitting. */
  prompts: Localized[];
  multi: boolean;
  /** Minimum selections required to continue. */
  min: number;
  /** Offer only this many options, picked at random per sitting. */
  show?: number;
  /** An option that cannot be combined with any other ("I don't exercise"). */
  exclusive?: string;
  options: { value: string; en: string; ko: string }[];
}

/** One question as shown in a particular sitting. */
export interface SurveyItem {
  key: SurveyKey;
  title: Localized;
  prompt: Localized;
  multi: boolean;
  min: number;
  exclusive?: string;
  options: { value: string; label: Localized }[];
}

const p = (en: string, ko: string): Localized => ({ en, ko });

export const SURVEY_SECTIONS: SectionDef[] = [
  // =========================================================================
  // Core — always asked
  // =========================================================================
  {
    key: "occupation",
    core: true,
    order: 10,
    title: p("Occupation", "직업"),
    prompts: [
      p("Which of the following best describes your current situation?", "현재 상황을 가장 잘 설명하는 것은 무엇인가요?"),
      p("What do you do these days?", "요즘 어떤 일을 하고 있나요?"),
      p("Which of these describes how you spend most of your weekdays?", "평일 대부분을 어떻게 보내는지 가장 잘 설명하는 것은 무엇인가요?"),
    ],
    multi: false,
    min: 1,
    options: [
      { value: "student", en: "I am a student", ko: "학생이에요" },
      { value: "employed", en: "I work for a company or organization", ko: "회사나 기관에 다니고 있어요" },
      { value: "self-employed", en: "I am self-employed or run my own business", ko: "자영업을 하거나 사업을 운영하고 있어요" },
      { value: "between-jobs", en: "I am currently between jobs", ko: "현재 구직 중이에요" },
      { value: "homemaker", en: "I manage a household", ko: "집안 살림을 하고 있어요" },
    ],
  },
  {
    key: "classes",
    core: true,
    order: 20,
    title: p("Classes", "수업"),
    prompts: [
      p("Are you taking any classes, or have you recently?", "현재 듣고 있는 수업이 있나요? 또는 최근에 들은 적이 있나요?"),
      p("Have you been learning anything in a class lately?", "최근에 수업을 들으며 배우고 있는 것이 있나요?"),
    ],
    multi: false,
    min: 1,
    options: [
      { value: "degree", en: "Yes, I'm working toward a degree", ko: "네, 학위 과정을 밟고 있어요" },
      { value: "continuing", en: "Yes, language or continuing-education classes", ko: "네, 어학이나 평생교육 수업을 듣고 있어요" },
      { value: "recent", en: "Not now, but within the last five years", ko: "지금은 아니지만 최근 5년 안에 들었어요" },
      { value: "none", en: "Not in the last five years", ko: "최근 5년 동안 들은 적이 없어요" },
    ],
  },
  {
    key: "living",
    core: true,
    order: 30,
    title: p("Living situation", "거주 형태"),
    prompts: [
      p("Who do you currently live with?", "현재 누구와 함께 살고 있나요?"),
      p("Tell us about your household. Who lives with you?", "함께 사는 사람에 대해 알려 주세요. 누구와 살고 있나요?"),
    ],
    multi: false,
    min: 1,
    options: [
      { value: "alone", en: "I live alone", ko: "혼자 살아요" },
      { value: "with-family", en: "I live with family", ko: "가족과 함께 살아요" },
      { value: "with-roommate", en: "I share a place with a roommate", ko: "룸메이트와 함께 살아요" },
      { value: "dorm", en: "I live in a dormitory or student housing", ko: "기숙사나 학생 숙소에 살아요" },
    ],
  },
  {
    key: "leisure",
    core: true,
    order: 50,
    title: p("Leisure activities", "여가 활동"),
    prompts: [
      p("What do you do in your free time? Choose at least two.", "여가 시간에 무엇을 하나요? 두 개 이상 고르세요."),
      p("When you have time off, where do you like to go? Choose at least two.", "쉬는 날에는 어디에 가는 것을 좋아하나요? 두 개 이상 고르세요."),
      p("Which of these activities have you done in the past year? Choose at least two.", "지난 1년 동안 해 본 활동은 무엇인가요? 두 개 이상 고르세요."),
    ],
    multi: true,
    min: 2,
    show: 9,
    options: [
      { value: "parks", en: "Go to parks", ko: "공원 가기" },
      { value: "cafes", en: "Go to cafés", ko: "카페 가기" },
      { value: "movies", en: "Watch movies at the cinema", ko: "영화관에서 영화 보기" },
      { value: "concerts", en: "Go to concerts or live music", ko: "콘서트나 공연 보기" },
      { value: "museums", en: "Visit museums or galleries", ko: "박물관이나 미술관 가기" },
      { value: "shopping", en: "Go shopping", ko: "쇼핑하기" },
      { value: "beach", en: "Go to the beach", ko: "해변 가기" },
      { value: "sports-events", en: "Watch live sports", ko: "스포츠 경기 관람하기" },
      { value: "eating-out", en: "Eat out at restaurants", ko: "식당에서 외식하기" },
      { value: "camping", en: "Go camping", ko: "캠핑하기" },
      { value: "bars", en: "Go to bars or pubs", ko: "술집이나 펍 가기" },
      { value: "drives", en: "Go for drives", ko: "드라이브하기" },
      { value: "volunteering", en: "Volunteer", ko: "자원봉사하기" },
      { value: "tv-shows", en: "Watch TV or reality shows", ko: "TV나 리얼리티 쇼 보기" },
    ],
  },
  {
    key: "hobbies",
    core: true,
    order: 60,
    title: p("Hobbies and interests", "취미와 관심사"),
    prompts: [
      p("What are your hobbies or interests? Choose at least one.", "취미나 관심사는 무엇인가요? 하나 이상 고르세요."),
      p("What do you enjoy doing just for yourself? Choose at least one.", "나만을 위해 즐겨 하는 일은 무엇인가요? 하나 이상 고르세요."),
    ],
    multi: true,
    min: 1,
    show: 8,
    options: [
      { value: "music", en: "Listening to music", ko: "음악 감상" },
      { value: "reading", en: "Reading books", ko: "독서" },
      { value: "cooking", en: "Cooking", ko: "요리" },
      { value: "pets", en: "Keeping a pet", ko: "반려동물 키우기" },
      { value: "photography", en: "Photography", ko: "사진 찍기" },
      { value: "instrument", en: "Playing a musical instrument", ko: "악기 연주" },
      { value: "gaming", en: "Playing video games", ko: "비디오 게임" },
      { value: "drawing", en: "Drawing or painting", ko: "그림 그리기" },
      { value: "gardening", en: "Gardening", ko: "정원 가꾸기" },
      { value: "writing", en: "Writing (journal, blog, stories)", ko: "글쓰기 (일기, 블로그, 이야기)" },
      { value: "singing", en: "Singing or karaoke", ko: "노래 부르기 또는 노래방" },
      { value: "board-games", en: "Board games", ko: "보드게임" },
    ],
  },
  {
    key: "sports",
    core: true,
    order: 70,
    title: p("Sports and exercise", "운동"),
    prompts: [
      p("Which physical activities do you do? Choose at least one.", "어떤 운동을 하나요? 하나 이상 고르세요."),
      p("How do you stay active? Choose at least one.", "몸을 움직이기 위해 어떤 활동을 하나요? 하나 이상 고르세요."),
    ],
    multi: true,
    min: 1,
    show: 9,
    exclusive: "none",
    options: [
      { value: "walking", en: "Walking", ko: "걷기" },
      { value: "jogging", en: "Jogging or running", ko: "조깅 또는 달리기" },
      { value: "yoga", en: "Yoga or pilates", ko: "요가 또는 필라테스" },
      { value: "swimming", en: "Swimming", ko: "수영" },
      { value: "cycling", en: "Cycling", ko: "자전거 타기" },
      { value: "hiking", en: "Hiking", ko: "등산" },
      { value: "gym", en: "Working out at a gym", ko: "헬스장에서 운동하기" },
      { value: "team-sport", en: "A team sport (soccer, basketball, etc.)", ko: "단체 운동 (축구, 농구 등)" },
      { value: "tennis", en: "Tennis", ko: "테니스" },
      { value: "golf", en: "Golf", ko: "골프" },
      { value: "skiing", en: "Skiing or snowboarding", ko: "스키 또는 스노보드" },
      { value: "martial-arts", en: "Martial arts (taekwondo, judo, boxing, etc.)", ko: "무술 (태권도, 유도, 복싱 등)" },
      { value: "none", en: "I do not exercise regularly", ko: "규칙적으로 운동하지 않아요" },
    ],
  },
  {
    key: "travel",
    core: true,
    order: 80,
    title: p("Travel", "여행"),
    prompts: [
      p("What kind of trips have you taken in the last few years? Choose at least one.", "최근 몇 년 동안 어떤 여행을 했나요? 하나 이상 고르세요."),
      p("Which of these trips have you been on recently? Choose at least one.", "최근에 다녀온 여행은 어떤 종류인가요? 하나 이상 고르세요."),
    ],
    multi: true,
    min: 1,
    options: [
      { value: "domestic-travel", en: "Domestic trips", ko: "국내 여행" },
      { value: "international-travel", en: "Trips abroad", ko: "해외여행" },
      { value: "business-trip", en: "Business trips", ko: "출장" },
      { value: "home-vacation", en: "Vacations spent at home", ko: "집에서 보내는 휴가" },
      { value: "road-trip", en: "Road trips", ko: "자동차 여행" },
      { value: "visiting-relatives", en: "Visiting relatives in another city", ko: "다른 도시에 사는 친척 방문" },
    ],
  },

  // =========================================================================
  // Extra profile questions — a different selection each sitting
  // =========================================================================
  {
    key: "tenure",
    core: false,
    order: 11,
    title: p("Time in your current role", "현재 역할을 해 온 기간"),
    prompts: [
      p("How long have you been doing what you do now (your job, studies, or role at home)?", "지금 하고 있는 일(직장, 학업, 집안일 등)을 얼마나 오래 해 왔나요?"),
    ],
    multi: false,
    min: 1,
    options: [
      { value: "under-1", en: "Less than a year", ko: "1년 미만" },
      { value: "1-3", en: "1 to 3 years", ko: "1년 이상 3년 미만" },
      { value: "3-5", en: "3 to 5 years", ko: "3년 이상 5년 미만" },
      { value: "over-5", en: "More than 5 years", ko: "5년 이상" },
    ],
  },
  {
    key: "leadership",
    core: false,
    order: 12,
    title: p("Leading others", "다른 사람 이끌기"),
    prompts: [
      p("Do you lead or manage other people — at work, at school, or in a group you belong to?", "직장, 학교, 또는 소속된 모임에서 다른 사람을 이끌거나 관리하나요?"),
    ],
    multi: false,
    min: 1,
    options: [
      { value: "manager", en: "Yes, I manage a team", ko: "네, 팀을 관리하고 있어요" },
      { value: "sometimes", en: "Sometimes, I lead projects or groups", ko: "가끔 프로젝트나 모임을 이끌어요" },
      { value: "no", en: "No, I mostly work on my own or as a team member", ko: "아니요, 주로 혼자 일하거나 팀원으로 일해요" },
    ],
  },
  {
    key: "homeType",
    core: false,
    order: 31,
    title: p("Type of home", "집의 종류"),
    prompts: [p("What kind of home do you live in?", "어떤 종류의 집에 살고 있나요?")],
    multi: false,
    min: 1,
    options: [
      { value: "apartment", en: "An apartment", ko: "아파트" },
      { value: "house", en: "A house", ko: "단독주택" },
      { value: "studio", en: "A studio or one-room flat", ko: "원룸 또는 오피스텔" },
      { value: "shared", en: "A dormitory or shared housing", ko: "기숙사 또는 셰어하우스" },
    ],
  },
  {
    key: "area",
    core: false,
    order: 32,
    title: p("Where you live", "사는 지역"),
    prompts: [p("Which best describes the area you live in?", "사는 지역을 가장 잘 설명하는 것은 무엇인가요?")],
    multi: false,
    min: 1,
    options: [
      { value: "city-center", en: "A busy city center", ko: "번화한 도심" },
      { value: "suburb", en: "A residential area or suburb", ko: "주거 지역 또는 교외" },
      { value: "town", en: "A small town", ko: "작은 마을" },
      { value: "countryside", en: "The countryside", ko: "시골" },
    ],
  },
  {
    key: "neighbors",
    core: false,
    order: 33,
    title: p("Neighbors", "이웃"),
    prompts: [p("How well do you know your neighbors?", "이웃과 얼마나 잘 알고 지내나요?")],
    multi: false,
    min: 1,
    options: [
      { value: "close", en: "We're close and often talk", ko: "친하게 지내고 자주 이야기해요" },
      { value: "greet", en: "We greet each other when we meet", ko: "마주치면 인사하는 정도예요" },
      { value: "barely", en: "I barely know them", ko: "거의 몰라요" },
      { value: "new", en: "I just moved in", ko: "최근에 이사 왔어요" },
    ],
  },
  {
    key: "chores",
    core: false,
    order: 34,
    title: p("Household chores", "집안일"),
    prompts: [p("Which household chores do you usually do? Choose at least one.", "평소에 어떤 집안일을 하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    exclusive: "little",
    options: [
      { value: "cooking", en: "Cooking", ko: "요리" },
      { value: "cleaning", en: "Cleaning", ko: "청소" },
      { value: "laundry", en: "Laundry", ko: "빨래" },
      { value: "dishes", en: "Washing the dishes", ko: "설거지" },
      { value: "groceries", en: "Grocery shopping", ko: "장보기" },
      { value: "recycling", en: "Taking out the trash and recycling", ko: "쓰레기 버리기와 분리수거" },
      { value: "little", en: "I don't do many chores", ko: "집안일은 거의 하지 않아요" },
    ],
  },
  {
    key: "commute",
    core: false,
    order: 35,
    title: p("Getting around", "이동 수단"),
    prompts: [p("How do you usually get around? Choose at least one.", "평소에 주로 어떻게 이동하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "public-transport", en: "Subway or bus", ko: "지하철 또는 버스" },
      { value: "car", en: "Car", ko: "자동차" },
      { value: "bike", en: "Bicycle or scooter", ko: "자전거 또는 킥보드" },
      { value: "on-foot", en: "On foot", ko: "걸어서" },
      { value: "taxi", en: "Taxi or ride-hailing", ko: "택시 또는 차량 호출 서비스" },
    ],
  },
  {
    key: "weekend",
    core: false,
    order: 51,
    title: p("Weekends", "주말"),
    prompts: [p("How do you usually spend your weekends?", "주말은 주로 어떻게 보내나요?")],
    multi: false,
    min: 1,
    options: [
      { value: "friends", en: "Going out with friends", ko: "친구들과 밖에서 시간을 보내요" },
      { value: "family", en: "Spending time with family", ko: "가족과 시간을 보내요" },
      { value: "hobbies", en: "On my hobbies", ko: "취미 활동을 해요" },
      { value: "rest", en: "Resting and catching up on chores", ko: "쉬면서 밀린 집안일을 해요" },
      { value: "working", en: "Working or studying", ko: "일하거나 공부해요" },
    ],
  },
  {
    key: "socialCircle",
    core: false,
    order: 52,
    title: p("Company", "함께하는 사람"),
    prompts: [p("Who do you usually spend your free time with? Choose at least one.", "여가 시간은 주로 누구와 보내나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "alone", en: "On my own", ko: "혼자" },
      { value: "family", en: "Family", ko: "가족" },
      { value: "friends", en: "Friends", ko: "친구" },
      { value: "partner", en: "My partner", ko: "연인 또는 배우자" },
      { value: "coworkers", en: "Coworkers or classmates", ko: "직장 동료 또는 학교 친구" },
      { value: "club", en: "People from a club or community group", ko: "동호회나 모임 사람들" },
    ],
  },
  {
    key: "musicGenre",
    core: false,
    order: 61,
    title: p("Music", "음악"),
    prompts: [p("What kind of music do you listen to? Choose at least one.", "어떤 음악을 듣나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "kpop", en: "K-pop", ko: "케이팝" },
      { value: "pop", en: "Pop", ko: "팝" },
      { value: "hiphop", en: "Hip-hop or R&B", ko: "힙합 또는 R&B" },
      { value: "rock", en: "Rock", ko: "록" },
      { value: "classical", en: "Classical", ko: "클래식" },
      { value: "jazz", en: "Jazz", ko: "재즈" },
      { value: "ballad", en: "Ballads", ko: "발라드" },
      { value: "soundtrack", en: "Film or drama soundtracks", ko: "영화나 드라마 OST" },
    ],
  },
  {
    key: "movieGenre",
    core: false,
    order: 62,
    title: p("Films and shows", "영화와 드라마"),
    prompts: [p("What kinds of films or shows do you enjoy? Choose at least one.", "어떤 장르의 영화나 드라마를 좋아하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "action", en: "Action", ko: "액션" },
      { value: "comedy", en: "Comedy", ko: "코미디" },
      { value: "romance", en: "Romance", ko: "로맨스" },
      { value: "thriller", en: "Thrillers or horror", ko: "스릴러 또는 공포" },
      { value: "documentary", en: "Documentaries", ko: "다큐멘터리" },
      { value: "animation", en: "Animation", ko: "애니메이션" },
      { value: "scifi", en: "Science fiction or fantasy", ko: "SF 또는 판타지" },
      { value: "drama", en: "Dramas", ko: "드라마" },
    ],
  },
  {
    key: "food",
    core: false,
    order: 63,
    title: p("Meals", "식사"),
    prompts: [p("How do you usually have your meals?", "식사는 주로 어떻게 하나요?")],
    multi: false,
    min: 1,
    options: [
      { value: "cook-home", en: "I cook at home most days", ko: "대부분 집에서 요리해 먹어요" },
      { value: "mix", en: "A mix of cooking and eating out", ko: "요리도 하고 외식도 해요" },
      { value: "eat-out", en: "I mostly eat out", ko: "주로 외식해요" },
      { value: "delivery", en: "I mostly order delivery", ko: "주로 배달 음식을 시켜 먹어요" },
      { value: "cafeteria", en: "At a company or school cafeteria", ko: "회사나 학교 식당에서 먹어요" },
    ],
  },
  {
    key: "health",
    core: false,
    order: 71,
    title: p("Staying healthy", "건강 관리"),
    prompts: [p("What do you do to stay healthy? Choose at least one.", "건강을 위해 무엇을 하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "sleep", en: "Get enough sleep", ko: "충분히 자요" },
      { value: "diet", en: "Watch what I eat", ko: "먹는 것에 신경 써요" },
      { value: "exercise", en: "Exercise regularly", ko: "규칙적으로 운동해요" },
      { value: "supplements", en: "Take vitamins or supplements", ko: "비타민이나 영양제를 먹어요" },
      { value: "checkups", en: "Get regular check-ups", ko: "정기 검진을 받아요" },
      { value: "stress", en: "Manage stress (meditation, rest, etc.)", ko: "스트레스를 관리해요 (명상, 휴식 등)" },
    ],
  },
  {
    key: "holidays",
    core: false,
    order: 81,
    title: p("Public holidays", "공휴일"),
    prompts: [p("How do you usually spend public holidays?", "공휴일은 주로 어떻게 보내나요?")],
    multi: false,
    min: 1,
    options: [
      { value: "family", en: "With family gatherings", ko: "가족 모임을 해요" },
      { value: "trips", en: "On short trips", ko: "짧은 여행을 가요" },
      { value: "rest", en: "Resting at home", ko: "집에서 쉬어요" },
      { value: "working", en: "Working or studying", ko: "일하거나 공부해요" },
    ],
  },
  {
    key: "season",
    core: false,
    order: 82,
    title: p("Seasons", "계절"),
    prompts: [p("Which season do you enjoy most?", "가장 좋아하는 계절은 언제인가요?")],
    multi: false,
    min: 1,
    options: [
      { value: "spring", en: "Spring", ko: "봄" },
      { value: "summer", en: "Summer", ko: "여름" },
      { value: "autumn", en: "Autumn", ko: "가을" },
      { value: "winter", en: "Winter", ko: "겨울" },
    ],
  },
  {
    key: "shopping",
    core: false,
    order: 90,
    title: p("Shopping", "쇼핑"),
    prompts: [p("Where do you usually shop? Choose at least one.", "주로 어디에서 쇼핑하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "online", en: "Online shopping sites", ko: "온라인 쇼핑몰" },
      { value: "mall", en: "Shopping malls or department stores", ko: "쇼핑몰 또는 백화점" },
      { value: "market", en: "Traditional markets", ko: "전통 시장" },
      { value: "convenience", en: "Convenience stores", ko: "편의점" },
      { value: "supermarket", en: "Supermarkets", ko: "대형 마트" },
      { value: "second-hand", en: "Second-hand apps or stores", ko: "중고 거래 앱이나 매장" },
    ],
  },
  {
    key: "tech",
    core: false,
    order: 91,
    title: p("Technology", "기술"),
    prompts: [p("Which of these do you use most in daily life? Choose at least one.", "일상생활에서 가장 많이 사용하는 것은 무엇인가요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "social-media", en: "Social media", ko: "소셜 미디어" },
      { value: "streaming", en: "Video or music streaming", ko: "영상 또는 음악 스트리밍" },
      { value: "apps", en: "Banking, shopping, or delivery apps", ko: "은행, 쇼핑, 배달 앱" },
      { value: "smart-home", en: "Smart-home devices", ko: "스마트홈 기기" },
      { value: "ai-tools", en: "AI assistants or chatbots", ko: "AI 비서 또는 챗봇" },
    ],
  },
  {
    key: "english",
    core: false,
    order: 92,
    title: p("Using English", "영어 사용"),
    prompts: [p("Where do you use English most? Choose at least one.", "영어를 주로 어디에서 사용하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    exclusive: "rarely",
    options: [
      { value: "work", en: "At work", ko: "직장에서" },
      { value: "school", en: "At school", ko: "학교에서" },
      { value: "travel", en: "When traveling", ko: "여행할 때" },
      { value: "online", en: "Online, for videos, games, or reading", ko: "온라인에서 (영상, 게임, 읽기)" },
      { value: "rarely", en: "I rarely use it", ko: "거의 사용하지 않아요" },
    ],
  },
  {
    key: "englishWhy",
    core: false,
    order: 93,
    title: p("Learning English", "영어 공부"),
    prompts: [p("Why are you learning English? Choose at least one.", "영어를 왜 공부하나요? 하나 이상 고르세요.")],
    multi: true,
    min: 1,
    options: [
      { value: "career", en: "For my career or a promotion", ko: "취업이나 승진을 위해" },
      { value: "test", en: "For a test score", ko: "시험 점수를 위해" },
      { value: "travel", en: "To travel more easily", ko: "여행을 더 편하게 하려고" },
      { value: "abroad", en: "To study or live abroad", ko: "해외에서 공부하거나 살려고" },
      { value: "interest", en: "Because I enjoy it", ko: "재미있어서" },
      { value: "friends", en: "To talk with friends from other countries", ko: "외국인 친구와 대화하려고" },
    ],
  },
  {
    key: "goals",
    core: false,
    order: 94,
    title: p("Plans", "앞으로의 계획"),
    prompts: [p("What is your main goal for the next few years?", "앞으로 몇 년 동안의 가장 큰 목표는 무엇인가요?")],
    multi: false,
    min: 1,
    options: [
      { value: "career", en: "Growing in my career", ko: "커리어를 발전시키기" },
      { value: "study", en: "Finishing my studies", ko: "학업 마치기" },
      { value: "move", en: "Moving to a new home or city", ko: "새집이나 다른 도시로 이사하기" },
      { value: "family", en: "Starting or growing a family", ko: "가정을 꾸리거나 가족 늘리기" },
      { value: "health", en: "Getting healthier", ko: "더 건강해지기" },
      { value: "savings", en: "Saving money", ko: "돈 모으기" },
    ],
  },
];

/** How many extra profile questions each sitting adds to the core ones. */
export const EXTRA_QUESTION_COUNT = 8;

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Builds this sitting's survey: every core question in a random wording and
 * with a random selection of options, plus EXTRA_QUESTION_COUNT profile
 * questions. Extras in `avoid` (those asked last time) are used only if the
 * pool runs short, so consecutive sittings ask about different things.
 */
export function buildSurveyForm(rng: () => number = Math.random, avoid: string[] = []): SurveyItem[] {
  const avoided = new Set(avoid);
  const extras = SURVEY_SECTIONS.filter((s) => !s.core);
  const fresh = shuffle(extras.filter((s) => !avoided.has(s.key)), rng);
  const stale = shuffle(extras.filter((s) => avoided.has(s.key)), rng);
  const chosen = [...SURVEY_SECTIONS.filter((s) => s.core), ...[...fresh, ...stale].slice(0, EXTRA_QUESTION_COUNT)];

  return chosen
    .sort((a, b) => a.order - b.order)
    .map((s) => {
      let options = s.options;
      if (s.show && s.show < options.length) {
        const pool = options.filter((o) => o.value !== s.exclusive);
        const keep = new Set(shuffle(pool, rng).slice(0, s.exclusive ? s.show - 1 : s.show).map((o) => o.value));
        if (s.exclusive) keep.add(s.exclusive);
        options = options.filter((o) => keep.has(o.value));
      }
      return {
        key: s.key,
        title: s.title,
        prompt: s.prompts[Math.floor(rng() * s.prompts.length)],
        multi: s.multi,
        min: s.min,
        exclusive: s.exclusive,
        options: options.map((o) => ({ value: o.value, label: { en: o.en, ko: o.ko } })),
      };
    });
}

export const EMPTY_SURVEY: Survey = {};

export function surveyComplete(s: Survey, form: SurveyItem[]): boolean {
  return form.every((item) => (s[item.key] ?? []).length >= item.min);
}

/** A random but plausible set of answers, so a user can start without filling the form. */
export function sampleSurvey(form: SurveyItem[], rng: () => number = Math.random): Survey {
  const out: Survey = {};
  for (const item of form) {
    const pool = item.options.filter((o) => o.value !== item.exclusive);
    const n = item.multi ? Math.min(pool.length, item.min + (rng() < 0.5 ? 1 : 0)) : 1;
    out[item.key] = shuffle(pool, rng)
      .slice(0, n)
      .map((o) => o.value);
  }
  return out;
}

/** The survey as English text, for the question writer and the grader. */
export function describeSurvey(s: Survey): string {
  return SURVEY_SECTIONS.filter((sec) => (s[sec.key] ?? []).length > 0)
    .sort((a, b) => a.order - b.order)
    .map((sec) => {
      const labels = (s[sec.key] ?? []).map((v) => sec.options.find((o) => o.value === v)?.en ?? v);
      return `${sec.title.en}: ${labels.join(", ")}`;
    })
    .join("\n");
}
