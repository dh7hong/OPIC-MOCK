import { OPIC_LEVELS, bandVarForLevel } from "@/lib/opic";

interface Point {
  rank: number;
  level: string;
  date: string;
}

/**
 * Level across attempts, oldest first. A single series, so no legend box — the
 * heading names what is plotted — and only the latest point is direct-labeled.
 */
export function LevelTrend({ points }: { points: Point[] }) {
  if (points.length < 3) return null;

  const W = 560;
  const H = 150;
  const PAD = { top: 16, right: 52, bottom: 26, left: 34 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const maxRank = OPIC_LEVELS.length - 1;
  const x = (i: number) =>
    PAD.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = (rank: number) => PAD.top + innerH - (rank / maxRank) * innerH;

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(p.rank)}`).join(" ");
  const last = points[points.length - 1];

  // Gridlines at the band boundaries that matter, not every level.
  const gridRanks = [0, 3, 7, 8];

  return (
    <figure style={{ margin: "0 0 1.5rem" }}>
      <figcaption
        style={{
          fontSize: "0.6875rem",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "var(--text-muted)",
          fontWeight: 650,
          marginBottom: "0.5rem",
        }}
      >
        Estimated level across attempts · oldest first
      </figcaption>

      <div style={{ overflowX: "auto" }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ maxWidth: W, display: "block" }}
          role="img"
          aria-label={`Level across ${points.length} attempts, ending at ${last.level}`}
        >
          {gridRanks.map((r) => (
            <g key={r}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={y(r)}
                y2={y(r)}
                stroke="var(--grid)"
                strokeWidth="1"
              />
              <text
                x={PAD.left - 8}
                y={y(r) + 3.5}
                textAnchor="end"
                fontSize="9"
                fill="var(--text-muted)"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {OPIC_LEVELS[r]}
              </text>
            </g>
          ))}

          <path d={path} fill="none" stroke="var(--seq-450)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

          {points.map((p, i) => (
            <circle
              key={i}
              cx={x(i)}
              cy={y(p.rank)}
              r="4.5"
              fill={bandVarForLevel(p.level)}
              stroke="var(--surface-1)"
              strokeWidth="2"
            />
          ))}

          <text
            x={x(points.length - 1) + 10}
            y={y(last.rank) + 4}
            fontSize="12"
            fontWeight="700"
            fill="var(--text-primary)"
          >
            {last.level}
          </text>

          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={H - PAD.bottom}
            y2={H - PAD.bottom}
            stroke="var(--baseline)"
            strokeWidth="1"
          />
          <text x={PAD.left} y={H - 8} fontSize="9" fill="var(--text-muted)">
            {points[0].date}
          </text>
          <text x={W - PAD.right} y={H - 8} fontSize="9" fill="var(--text-muted)" textAnchor="end">
            {last.date}
          </text>
        </svg>
      </div>
    </figure>
  );
}
