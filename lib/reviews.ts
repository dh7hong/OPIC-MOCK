/** Rules for the Reviews page that both the server and the browser need. */

export const REVIEW_MIN = 10;
export const REVIEW_MAX = 2000;

/** Holds the id of the student who closed the review reminder. */
export const REMINDER_COOKIE = "opic_review_reminder";

/** One review as the page shows it. The full name is only sent to the administrator. */
export type ReviewItem = {
  id: string;
  author: string;
  rating: number;
  body: string;
  /** Calendar days, "YYYY-MM-DD". */
  startedOn: string;
  finishedOn: string;
  /** The review date: the moment of posting, or noon in Korea on a chosen day. */
  createdAt: string;
  editedByAdmin: boolean;
  /** Sent in by the student and put up by the administrator. */
  addedByAdmin: boolean;
  canManage: boolean;
};

const HANGUL = /^[가-힣]+$/;

/**
 * Hides most of a name: 강정훈 → 강*훈, 김민 → 김*, 남궁민수 → 남**수,
 * and Junghoon Kang → J******* K***.
 */
export function maskName(name: string | null): string {
  const clean = (name ?? "").trim().replace(/\s+/g, " ");
  if (!clean) return "Student";
  const joined = clean.replace(/ /g, "");
  if (HANGUL.test(joined)) {
    if (joined.length < 3) return `${joined[0]}*`;
    return joined[0] + "*".repeat(joined.length - 2) + joined[joined.length - 1];
  }
  return clean
    .split(" ")
    .map((word) => {
      const chars = [...word];
      return chars[0] + "*".repeat(Math.max(1, chars.length - 1));
    })
    .join(" ");
}

/** The calendar day in Korea at a given moment, "YYYY-MM-DD". */
export function dayInKorea(moment: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(moment);
}

/** Today's date in Korea, "YYYY-MM-DD". */
export function todayInKorea(): string {
  return dayInKorea(new Date());
}

/** A real calendar day written "YYYY-MM-DD", or null. */
export function parseDay(value: string): Date | null {
  if (!/^20\d\d-\d\d-\d\d$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  // Rejects days such as 2026-02-30, which Date would roll over.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) ? date : null;
}
