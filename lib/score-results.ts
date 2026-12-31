import type { OpicLevel } from "./opic";

/** One student's earlier and later official OPIc grades. Months only, so no one can be identified. */
export type ScoreResult = { before: OpicLevel; beforeMonth: string; after: OpicLevel; afterMonth: string };

/**
 * Copied from students' official score reports, by the instructor's name as the
 * Reviews tabs show it. Add only real results, with the student's permission.
 */
export const SCORE_RESULTS: Record<string, ScoreResult[]> = {
  "Danny Hong": [
    { before: "IM1", beforeMonth: "2026.03", after: "IH", afterMonth: "2026.10" },
    { before: "IM1", beforeMonth: "2026.03", after: "AL", afterMonth: "2026.10" },
    { before: "IM1", beforeMonth: "2026.04", after: "AL", afterMonth: "2026.10" },
    { before: "IM2", beforeMonth: "2026.08", after: "IH", afterMonth: "2026.10" },
    { before: "IM3", beforeMonth: "2026.04", after: "AL", afterMonth: "2026.10" },
    { before: "IM2", beforeMonth: "2026.08", after: "AL", afterMonth: "2026.10" },
    { before: "IM1", beforeMonth: "2026.09", after: "AL", afterMonth: "2026.11" },
    { before: "IM2", beforeMonth: "2026.07", after: "IH", afterMonth: "2026.11" },
    { before: "IM3", beforeMonth: "2026.06", after: "AL", afterMonth: "2026.11" },
    { before: "IM2", beforeMonth: "2026.06", after: "AL", afterMonth: "2026.11" },
    { before: "IM1", beforeMonth: "2026.09", after: "AL", afterMonth: "2026.11" },
    { before: "IM1", beforeMonth: "2026.05", after: "AL", afterMonth: "2026.11" },
  ],
};
