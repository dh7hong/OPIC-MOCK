/**
 * Locally computed speech metrics. These are the measurable, model-free part of
 * the report: they are always available, cost nothing, and give the Claude
 * grader hard numbers to anchor its rubric scores to.
 */

const FILLERS = [
  "um",
  "uh",
  "umm",
  "uhh",
  "er",
  "erm",
  "ah",
  "ahh",
  "hmm",
  "mm",
  "mhm",
  "eh",
];

/** Multi-word hedges / discourse crutches. Counted separately from fillers. */
const HEDGE_PHRASES = [
  "you know",
  "i mean",
  "kind of",
  "sort of",
  "or something",
  "and stuff",
  "something like that",
  "how do you say",
  "what do you call it",
];

/**
 * Connectives that mark paragraph-level discourse. Reaching Advanced on OPIc
 * depends heavily on these appearing naturally, so they are tracked by name.
 */
const CONNECTIVES = [
  "however",
  "although",
  "though",
  "even though",
  "whereas",
  "while",
  "because",
  "since",
  "therefore",
  "so that",
  "as a result",
  "consequently",
  "in addition",
  "moreover",
  "furthermore",
  "besides",
  "for example",
  "for instance",
  "such as",
  "in particular",
  "on the other hand",
  "in contrast",
  "by comparison",
  "compared to",
  "meanwhile",
  "afterwards",
  "eventually",
  "finally",
  "in the end",
  "at first",
  "to begin with",
  "overall",
  "in short",
  "that said",
  "even so",
  "nevertheless",
  "otherwise",
  "unless",
  "in order to",
  "despite",
  "in spite of",
  "not only",
  "as long as",
  "if i had",
  "i would have",
];

export interface AnswerMetrics {
  wordCount: number;
  durationSec: number;
  /** Words per minute. 0 when duration is unknown. */
  wpm: number;
  /** Type-token ratio over normalized words, 0–1. */
  ttr: number;
  uniqueWords: number;
  fillerCount: number;
  /** Fillers + hedges as a share of all words, 0–1. */
  fillerRate: number;
  hedgeCount: number;
  connectivesUsed: string[];
  sentenceCount: number;
  avgWordsPerSentence: number;
  /** Immediate word repetitions ("I I think"), a stutter/self-repair proxy. */
  repetitionCount: number;
  longWordRate: number;
}

function words(text: string): string[] {
  return (text.toLowerCase().match(/[a-z']+/g) ?? []).filter((w) => w !== "'");
}

function countPhrase(haystack: string, phrase: string): number {
  // Word-boundary safe: avoids "while" matching inside "meanwhile".
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = haystack.match(new RegExp(`\\b${escaped}\\b`, "g"));
  return matches ? matches.length : 0;
}

export function computeMetrics(transcript: string, durationSec: number): AnswerMetrics {
  const normalized = ` ${transcript.toLowerCase().replace(/[^a-z'\s]/g, " ").replace(/\s+/g, " ").trim()} `;
  const w = words(transcript);
  const wordCount = w.length;

  const unique = new Set(w);
  const fillerCount = w.filter((x) => FILLERS.includes(x)).length;
  const hedgeCount = HEDGE_PHRASES.reduce((n, p) => n + countPhrase(normalized, p), 0);

  const connectivesUsed = CONNECTIVES.filter((c) => countPhrase(normalized, c) > 0);

  const sentences = transcript
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  // Web Speech transcripts often arrive unpunctuated; treat the whole answer as
  // one sentence rather than reporting zero.
  const sentenceCount = sentences.length || (wordCount > 0 ? 1 : 0);

  let repetitionCount = 0;
  for (let i = 1; i < w.length; i++) {
    if (w[i] === w[i - 1] && w[i].length > 1) repetitionCount++;
  }

  const longWords = w.filter((x) => x.length >= 8).length;

  return {
    wordCount,
    durationSec: Math.round(durationSec),
    wpm: durationSec > 0 ? round1((wordCount / durationSec) * 60) : 0,
    ttr: wordCount > 0 ? round3(unique.size / wordCount) : 0,
    uniqueWords: unique.size,
    fillerCount,
    fillerRate: wordCount > 0 ? round3((fillerCount + hedgeCount) / wordCount) : 0,
    hedgeCount,
    connectivesUsed,
    sentenceCount,
    avgWordsPerSentence: sentenceCount > 0 ? round1(wordCount / sentenceCount) : 0,
    repetitionCount,
    longWordRate: wordCount > 0 ? round3(longWords / wordCount) : 0,
  };
}

export interface SessionMetrics {
  answered: number;
  skipped: number;
  totalWords: number;
  totalSpeakingSec: number;
  avgWpm: number;
  avgTtr: number;
  avgFillerRate: number;
  avgAnswerSec: number;
  distinctConnectives: number;
  avgWordsPerSentence: number;
  /** Share of answers that reached paragraph length (>= 90 words). */
  paragraphLengthRate: number;
}

export function aggregateMetrics(
  per: { metrics: AnswerMetrics; skipped: boolean }[],
): SessionMetrics {
  const answered = per.filter((p) => !p.skipped && p.metrics.wordCount > 0);
  const n = answered.length;

  const sum = (f: (m: AnswerMetrics) => number) =>
    answered.reduce((acc, p) => acc + f(p.metrics), 0);

  const totalSpeakingSec = sum((m) => m.durationSec);
  const totalWords = sum((m) => m.wordCount);

  const connectives = new Set<string>();
  answered.forEach((p) => p.metrics.connectivesUsed.forEach((c) => connectives.add(c)));

  return {
    answered: n,
    skipped: per.length - n,
    totalWords,
    totalSpeakingSec,
    // Computed from totals, not as a mean of per-answer rates, so long answers
    // weigh correctly.
    avgWpm: totalSpeakingSec > 0 ? round1((totalWords / totalSpeakingSec) * 60) : 0,
    avgTtr: n > 0 ? round3(sum((m) => m.ttr) / n) : 0,
    avgFillerRate: totalWords > 0 ? round3(sum((m) => m.fillerCount + m.hedgeCount) / totalWords) : 0,
    avgAnswerSec: n > 0 ? Math.round(totalSpeakingSec / n) : 0,
    distinctConnectives: connectives.size,
    avgWordsPerSentence:
      sum((m) => m.sentenceCount) > 0 ? round1(totalWords / sum((m) => m.sentenceCount)) : 0,
    paragraphLengthRate:
      n > 0 ? round3(answered.filter((p) => p.metrics.wordCount >= 90).length / n) : 0,
  };
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}
function round3(n: number) {
  return Math.round(n * 1000) / 1000;
}

/**
 * Reference bands for the metrics that have a defensible "good" range at the
 * Advanced end of the scale. Used to annotate stat tiles.
 */
export const METRIC_TARGETS = {
  wpm: { label: "Speech rate", good: [110, 160] as [number, number], unit: "wpm" },
  ttr: { label: "Lexical variety", good: [0.42, 1] as [number, number], unit: "TTR" },
  fillerRate: { label: "Filler density", good: [0, 0.03] as [number, number], unit: "" },
  avgAnswerSec: { label: "Answer length", good: [75, 150] as [number, number], unit: "s" },
  avgWordsPerSentence: {
    label: "Sentence complexity",
    good: [12, 26] as [number, number],
    unit: "words",
  },
};

export function inBand(value: number, band: [number, number]): boolean {
  return value >= band[0] && value <= band[1];
}
