import { createHash } from "node:crypto";

/**
 * The lexical half of deciding whether a question counts as "the same" as one
 * already asked. Exact repeats are caught by fingerprint; light rewordings by
 * overlap of words and of three-word phrases. A paraphrase that changes most
 * of the words gets past this, which is why lib/fresh-questions.ts also asks
 * Claude to judge each new question against the user's history.
 */

const STOP = new Set([
  "a", "an", "the", "and", "or", "but", "to", "of", "in", "on", "at", "for", "with", "you", "your",
  "me", "i", "it", "is", "are", "was", "were", "be", "that", "this", "what", "how", "do", "did",
  "as", "about", "so", "can", "have", "has", "had", "my", "we", "they", "there", "their", "them",
  "from", "by", "when", "who", "would", "could",
]);

const stem = (w: string) => w.replace(/(ing|ed|es|s)$/, "");

export function normalizeQuestion(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function fingerprint(text: string): string {
  return createHash("sha256").update(normalizeQuestion(text)).digest("hex");
}

function contentWords(text: string): string[] {
  return normalizeQuestion(text)
    .split(" ")
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

/**
 * Share of distinct words in common. Distinct questions in the bank top out
 * around 0.65 (role plays share their framing), so 0.75 means a rewording.
 */
const WORD_THRESHOLD = 0.75;
function wordOverlap(a: string[], b: string[]): number {
  const sa = new Set(a);
  const sb = new Set(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let shared = 0;
  for (const w of sa) if (sb.has(w)) shared++;
  return shared / Math.min(sa.size, sb.size);
}

/** Short prompts share too few phrases to compare; compare their words. */
const SHORT_WORDS = 12;
const SHORT_THRESHOLD = 0.5;

function shortRepeat(a: string[], b: string[]): boolean {
  if (a.length >= SHORT_WORDS || b.length >= SHORT_WORDS) return false;
  const sb = new Set(b);
  const sa = new Set(a);
  let shared = 0;
  for (const w of sa) if (sb.has(w)) shared++;
  return shared / Math.min(sa.size, sb.size) >= SHORT_THRESHOLD;
}

function shingles(text: string): Set<string> {
  const words = contentWords(text);
  const out = new Set<string>();
  for (let i = 0; i + 2 < words.length; i++) out.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
  // Very short prompts: fall back to single words.
  if (out.size === 0) words.forEach((w) => out.add(w));
  return out;
}

/** Share of the smaller question's phrases that also appear in the other. */
export function overlap(a: string, b: string): number {
  const sa = shingles(a);
  const sb = shingles(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let shared = 0;
  for (const s of sa) if (sb.has(s)) shared++;
  return shared / Math.min(sa.size, sb.size);
}

/** Above this share of shared three-word phrases, a question is a repeat. */
export const REPEAT_THRESHOLD = 0.4;

export class NoveltyIndex {
  private prints = new Set<string>();
  private items: { text: string; words: string[]; shingles: Set<string> }[] = [];

  constructor(texts: Iterable<string> = []) {
    for (const t of texts) this.add(t);
  }

  add(text: string) {
    this.prints.add(fingerprint(text));
    this.items.push({ text, words: contentWords(text), shingles: shingles(text) });
  }

  /** The earlier question this one repeats, or null if it is new. */
  repeats(text: string): string | null {
    if (this.prints.has(fingerprint(text))) return text;
    const s = shingles(text);
    const words = contentWords(text);
    for (const item of this.items) {
      if (shortRepeat(words, item.words)) return item.text;
      if (wordOverlap(words, item.words) >= WORD_THRESHOLD) return item.text;
      if (s.size === 0 || item.shingles.size === 0) continue;
      let shared = 0;
      for (const x of s) if (item.shingles.has(x)) shared++;
      if (shared / Math.min(s.size, item.shingles.size) >= REPEAT_THRESHOLD) return item.text;
    }
    return null;
  }
}
