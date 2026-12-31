import { LevelChip } from "@/components/admin/AdminBits";
import type { ScoreResult } from "@/lib/score-results";

/** Students' official grades before and after, without names. */
export function ScoreResults({ results }: { results: ScoreResult[] }) {
  return (
    <section style={{ marginBottom: "2rem" }}>
      <h2 style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.25rem" }}>Score results</h2>
      <p className="review-meta" style={{ margin: "0 0 0.875rem" }}>
        Earlier and later official OPIc grades of {results.length} students. Individual results vary.
      </p>
      <ul className="score-results">
        {results.map((r, i) => (
          <li key={i} className="card">
            <span><LevelChip level={r.before} /><small>{r.beforeMonth}</small></span>
            <span role="img" aria-label="to">→</span>
            <span><LevelChip level={r.after} /><small>{r.afterMonth}</small></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
