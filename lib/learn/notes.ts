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
};
