import type { Survey } from "./survey";
import type { AnswerMetrics, SessionMetrics } from "./metrics";
import type { RubricKey } from "./opic";
import type { Difficulty } from "./levels";

export type TranscriptSource = "whisper" | "webspeech" | "none";

/** What the client posts for each item at the end of a sitting. */
export interface AnswerSubmission {
  index: number;
  questionId: string;
  questionType: string;
  questionText: string;
  topic: string;
  topicLabel: string;
  transcript: string;
  transcriptSource: TranscriptSource;
  playCount: number;
  durationSec: number;
  skipped: boolean;
}

export type AnswerLanguage = "en" | "ko";

export interface EvaluateRequest {
  examinee?: string;
  /** "ko" for the optional exam answered in Korean. Defaults to "en". */
  answerLanguage?: AnswerLanguage;
  /** Slug of the question type for a practice-by-type drill; absent for a full exam. */
  practiceType?: string;
  /** Chosen before question 1 (start) and before question 7 (final). */
  difficulty?: { start: Difficulty; final: Difficulty };
  survey: Survey;
  timeUsedSec: number;
  answers: AnswerSubmission[];
}

export interface Correction {
  original: string;
  improved: string;
  note: string;
}

export interface PerAnswerGrade {
  index: number;
  score: number;
  levelEstimate: string;
  feedback: string;
  corrections: Correction[];
}

export type RubricScores = Record<RubricKey, number> & { pronunciation?: number };

export interface Evaluation {
  estimatedLevel: string;
  confidence: "low" | "moderate" | "high";
  overallScore: number;
  rubric: RubricScores;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  nextLevelAdvice: string[];
  perAnswer: PerAnswerGrade[];
}

export interface EvaluateResponse {
  sessionId: string;
  evaluation: Evaluation | null;
  graderError: string | null;
  metrics: SessionMetrics;
}

export interface AnswerWithMetrics extends AnswerSubmission {
  metrics: AnswerMetrics;
}
