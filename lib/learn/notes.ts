/**
 * Hand-written teaching notes that connect a lesson's goal to its pattern
 * board, for a complete beginner. Not generated: the importer never touches
 * this file, so re-importing the curriculum keeps these.
 *
 * `groups` splits the board (by row index, in the workbook's order) into the
 * kinds of sentence the goal is about, each with a plain-Korean explanation.
 */
export interface LessonNotes {
  /** Replaces the workbook's grammar note at the top of the Patterns tab. */
  intro: string;
  groups: {
    title: string;
    note: string;
    /** A common mistake to avoid, shown as ✗ wrong → ✓ right. */
    avoid?: { wrong: string; right: string };
    rows: number[];
    /** Examples the board lacks, written here, shown after its rows. */
    add?: { pattern: string; ko: string; en: string }[];
  }[];
}

export const LESSON_NOTES: Record<number, LessonNotes> = {
  1: {
    intro:
      "영어 문장은 항상 '누가 + 동사' 순서로 시작해요. 오늘은 '저는(I)' 뒤에 오는 동사를 두 종류로 나눠서 연습해요. ① be동사 am: '~이에요 / ~해요(상태)'를 말할 때. ② 일반동사: '좋아해요, 있어요, 살아요'처럼 무엇을 하는지 말할 때. 한 문장에 둘을 같이 쓰지 않아요.",
    groups: [
      {
        title: "① I am + … — 내가 어떤 사람·상태인지",
        note: "am은 '~이에요 / ~해요'라는 뜻이에요. 뒤에 기분·상태(happy, busy)나 직업·신분(a student)을 붙여요. 직업 앞에는 a를 써요.",
        avoid: { wrong: "I happy.", right: "I am happy." },
        rows: [0, 1],
      },
      {
        title: "② I + 일반동사 — 내가 무엇을 하는지",
        note: "like(좋아해요), have(있어요), live(살아요), go(가요), want(원해요)는 그 자체가 동사라서 am을 붙이지 않아요.",
        avoid: { wrong: "I am like coffee.", right: "I like coffee." },
        rows: [2, 3, 4, 5, 6],
      },
      {
        title: "③ 동사 앞에 붙여 뜻을 더하기",
        note: "want to(~하고 싶어요), can(~할 수 있어요), usually(보통)를 동사 앞에 붙여요. can 뒤에는 to 없이 바로 동사를 써요.",
        avoid: { wrong: "I can to cook.", right: "I can cook." },
        rows: [7, 8, 9],
      },
    ],
  },
  3: {
    intro:
      "질문은 두 가지를 정하면 만들 수 있어요. 첫째, 무엇을 물을지 의문사를 골라요: what 무엇 · where 어디 · when 언제 · who 누구 · why 왜 · how 어떻게. 둘째, 동사 종류를 봐요. be동사(am/is/are) 질문은 '의문사 + be + 주어', 일반동사(live, like, work…) 질문은 '의문사 + do/does + 주어 + 동사원형' 순서예요.",
    groups: [
      {
        title: "① 의문사 + be + 주어 — 무엇·누구·어떤 상태인지",
        note: "주어가 무엇인지, 누구인지, 어떤지 물을 때는 is/are를 주어 앞에 써요. be동사는 한 번만 써요.",
        avoid: { wrong: "What is your hobby is?", right: "What is your hobby?" },
        rows: [0],
        add: [
          { pattern: "Who is [...]?", ko: "가장 좋아하는 가수는 누구인가요?", en: "Who is your favorite singer?" },
          { pattern: "How are [...]?", ko: "오늘 기분이 어때요?", en: "How are you today?" },
        ],
      },
      {
        title: "② 의문사 + do + 주어 + 동사원형 — 무엇을 하는지",
        note: "live(살다), wake up(일어나다), like(좋아하다)처럼 일반동사로 물을 때는 의문사 뒤에 do를 꼭 넣어요.",
        avoid: { wrong: "Where you live?", right: "Where do you live?" },
        rows: [1, 2, 3],
        add: [
          { pattern: "Who do you [...]?", ko: "누구와 함께 사나요?", en: "Who do you live with?" },
          { pattern: "How do you [...]?", ko: "어떻게 출근하나요?", en: "How do you go to work?" },
          { pattern: "How often do you [...]?", ko: "얼마나 자주 운동하나요?", en: "How often do you exercise?" },
        ],
      },
      {
        title: "③ he / she / 이름이 주어일 때 — does",
        note: "주어가 he, she, my sister처럼 한 사람(나·너 제외)이면 do 대신 does를 써요. does 뒤의 동사에는 -s를 붙이지 않아요.",
        avoid: { wrong: "What does she likes?", right: "What does she like?" },
        rows: [],
        add: [
          { pattern: "What does [...]?", ko: "그녀는 무엇을 좋아하나요?", en: "What does she like?" },
          { pattern: "Where does [...]?", ko: "언니는 어디에서 일하나요?", en: "Where does your sister work?" },
        ],
      },
      {
        title: "④ Why 질문에 답하기 — because",
        note: "why(왜)로 물으면 because(~때문에) 뒤에 이유를 붙여 답해요.",
        rows: [4],
      },
    ],
  },
};
