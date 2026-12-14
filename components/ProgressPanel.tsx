"use client";

import { useEffect, useRef, useState } from "react";

import { LEVEL_NAMES, isOpicLevel } from "@/lib/opic";
import { DATE_TIME, formatLocal, useIsClient } from "@/components/LocalTime";

export interface ProgressAttempt {
  id: string;
  /** ISO timestamp of the sitting. */
  at: string;
  score: number;
  level: string | null;
  rubric: {
    fluency: number | null;
    grammar: number | null;
    vocabulary: number | null;
    task: number | null;
    coherence: number | null;
  };
}

const CRITERIA: { key: keyof ProgressAttempt["rubric"]; label: string }[] = [
  { key: "fluency", label: "Fluency" },
  { key: "grammar", label: "Grammar" },
  { key: "vocabulary", label: "Vocabulary" },
  { key: "task", label: "Task completion" },
  { key: "coherence", label: "Coherence" },
];

const MAX = 5;

/** Width of an element, tracked so charts draw at real pixels on every screen. */
export function useWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.floor(el.getBoundingClientRect().width));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

function signed(n: number): string {
  const r = Math.round(n * 10) / 10;
  if (r === 0) return "±0.0";
  return `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(1)}`;
}

/** Shared x-scale: by actual time, so a two-month gap looks like one. */
function timeScale(times: number[], x0: number, x1: number) {
  const lo = Math.min(...times);
  const hi = Math.max(...times);
  return (t: number) => (hi === lo ? (x0 + x1) / 2 : x0 + ((t - lo) / (hi - lo)) * (x1 - x0));
}

/** Short tick wording: dates when attempts span days, times when all on one day. */
function tickFormat(attempts: ProgressAttempt[]): Intl.DateTimeFormatOptions {
  const first = new Date(attempts[0].at).getTime();
  const last = new Date(attempts[attempts.length - 1].at).getTime();
  return last - first < 36 * 3600 * 1000
    ? { hour: "numeric", minute: "2-digit" }
    : { month: "short", day: "numeric" };
}

// ---------------------------------------------------------------------------

export function ProgressPanel({
  attempts,
  title = "Your progress",
}: {
  attempts: ProgressAttempt[];
  title?: string;
}) {
  const isClient = useIsClient();
  if (attempts.length === 0) return null;

  const first = attempts[0];
  const latest = attempts[attempts.length - 1];
  const best = attempts.reduce((a, b) => (b.score > a.score ? b : a));
  const previous = attempts.length > 1 ? attempts[attempts.length - 2] : null;

  return (
    <section aria-labelledby="progress-heading" style={{ marginBottom: "2rem" }}>
      <h2 id="progress-heading" style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.875rem" }}>
        {title}
      </h2>

      <div className="stat-grid">
        <StatTile label="Graded attempts" value={String(attempts.length)} note={`Since ${formatLocal(first.at, { dateStyle: "medium" }, isClient)}`} />
        <StatTile
          label="Latest score"
          value={`${latest.score.toFixed(1)}`}
          unit="/ 5"
          delta={previous ? `${signed(latest.score - previous.score)} vs previous` : undefined}
          note={formatLocal(latest.at, DATE_TIME, isClient)}
        />
        <StatTile
          label="Best score"
          value={`${best.score.toFixed(1)}`}
          unit="/ 5"
          note={formatLocal(best.at, DATE_TIME, isClient)}
        />
        <StatTile
          label="Change since first"
          value={attempts.length > 1 ? signed(latest.score - first.score) : "—"}
          note={
            attempts.length > 1
              ? `${first.score.toFixed(1)} → ${latest.score.toFixed(1)}`
              : "Needs a second attempt"
          }
        />
      </div>

      {attempts.length < 2 ? (
        <p style={{ margin: "1rem 0 0", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
          Take another attempt and your score chart will appear here.
        </p>
      ) : (
        <>
          <ScoreChart attempts={attempts} />
          <h3
            style={{
              fontSize: "0.6875rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: "var(--text-muted)",
              fontWeight: 650,
              margin: "1.5rem 0 0.625rem",
            }}
          >
            Each criterion across attempts · 0–5 · oldest first
          </h3>
          <div className="criteria-grid">
            {CRITERIA.map((c) => (
              <CriterionTrend key={c.key} label={c.label} attempts={attempts} criterion={c.key} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function StatTile({
  label,
  value,
  unit,
  delta,
  note,
}: {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  note?: string;
}) {
  return (
    <div className="card" style={{ padding: "0.875rem 1rem" }}>
      <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 550 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.3rem", margin: "0.2rem 0 0.15rem" }}>
        <span className="mono" style={{ fontSize: "1.5rem", fontWeight: 650, letterSpacing: "-0.01em" }}>
          {value}
        </span>
        {unit && <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{unit}</span>}
      </div>
      {delta && (
        <div className="mono" style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
          {delta}
        </div>
      )}
      {note && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{note}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Overall score over time
// ---------------------------------------------------------------------------

function ScoreChart({ attempts }: { attempts: ProgressAttempt[] }) {
  const isClient = useIsClient();
  const [wrapRef, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  const H = 220;
  const PAD = { top: 18, right: 44, bottom: 30, left: 30 };
  const W = Math.max(width, 280);
  const innerH = H - PAD.top - PAD.bottom;

  const times = attempts.map((a) => new Date(a.at).getTime());
  const x = timeScale(times, PAD.left + 8, W - PAD.right);
  const y = (v: number) => PAD.top + innerH - (v / MAX) * innerH;
  const path = attempts.map((a, i) => `${i === 0 ? "M" : "L"}${x(times[i])},${y(a.score)}`).join(" ");
  const last = attempts.length - 1;
  const ticks = tickFormat(attempts);

  // The crosshair snaps to the attempt nearest the pointer.
  const nearest = (clientX: number, rect: DOMRect) => {
    const px = clientX - rect.left;
    let bestI = 0;
    let bestD = Infinity;
    times.forEach((t, i) => {
      const d = Math.abs(x(t) - px);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    });
    return bestI;
  };

  const a = active !== null ? attempts[active] : null;
  const tipLeft = a ? Math.min(Math.max(x(times[active!]) - 90, 0), W - 180) : 0;
  // Sit the tooltip on the opposite half of the plot from the point it describes.
  const tipTop = a && y(a.score) < H / 2 ? H - 96 : 0;

  return (
    <figure style={{ margin: "1.25rem 0 0" }}>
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
        Overall score by date taken · 0–5
      </figcaption>

      <div ref={wrapRef} style={{ position: "relative", width: "100%" }}>
        {width > 0 && (
          <svg
            width={W}
            height={H}
            role="img"
            aria-label={`Overall score across ${attempts.length} attempts, from ${attempts[0].score.toFixed(1)} to ${attempts[last].score.toFixed(1)}`}
            style={{ display: "block", touchAction: "pan-y" }}
            onPointerMove={(e) => setActive(nearest(e.clientX, e.currentTarget.getBoundingClientRect()))}
            onPointerDown={(e) => setActive(nearest(e.clientX, e.currentTarget.getBoundingClientRect()))}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActive(null);
            }}
          >
            {[0, 1, 2, 3, 4, 5].map((v) => (
              <g key={v}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={y(v)}
                  y2={y(v)}
                  stroke={v === 0 ? "var(--baseline)" : "var(--grid)"}
                  strokeWidth="1"
                />
                <text x={PAD.left - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">
                  {v}
                </text>
              </g>
            ))}

            {active !== null && (
              <line
                x1={x(times[active])}
                x2={x(times[active])}
                y1={PAD.top}
                y2={H - PAD.bottom}
                stroke="var(--baseline)"
                strokeWidth="1"
              />
            )}

            <path
              d={path}
              fill="none"
              stroke="var(--seq-450)"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {attempts.map((p, i) => (
              <g key={p.id}>
                <circle
                  cx={x(times[i])}
                  cy={y(p.score)}
                  r={active === i ? 6 : 4.5}
                  fill="var(--seq-450)"
                  stroke="var(--surface-1)"
                  strokeWidth="2"
                />
                {/* Keyboard users reach each attempt by Tab; the hit area is larger than the dot. */}
                <circle
                  cx={x(times[i])}
                  cy={y(p.score)}
                  r="12"
                  fill="transparent"
                  tabIndex={0}
                  aria-label={`${formatLocal(p.at, DATE_TIME, isClient)}: score ${p.score.toFixed(1)}`}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                />
              </g>
            ))}

            <text
              x={x(times[last]) + 10}
              y={y(attempts[last].score) + 4}
              fontSize="12"
              fontWeight="700"
              fill="var(--text-primary)"
            >
              {attempts[last].score.toFixed(1)}
            </text>

            <text x={x(times[0])} y={H - 9} fontSize="11" fill="var(--text-muted)" textAnchor="start">
              {formatLocal(attempts[0].at, ticks, isClient)}
            </text>
            <text x={x(times[last])} y={H - 9} fontSize="11" fill="var(--text-muted)" textAnchor="end">
              {formatLocal(attempts[last].at, ticks, isClient)}
            </text>
          </svg>
        )}

        {a && (
          <div
            role="status"
            style={{
              position: "absolute",
              top: tipTop,
              left: tipLeft,
              width: 180,
              pointerEvents: "none",
              background: "var(--surface-1)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              boxShadow: "var(--shadow-card)",
              padding: "0.5rem 0.65rem",
              fontSize: "0.75rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span aria-hidden style={{ width: 12, height: 2, background: "var(--seq-450)", borderRadius: 1 }} />
              <strong className="mono" style={{ fontSize: "0.9375rem", color: "var(--text-primary)" }}>
                {a.score.toFixed(1)}
              </strong>
              <span style={{ color: "var(--text-muted)" }}>/ 5 overall</span>
            </div>
            {isOpicLevel(a.level) && (
              <div style={{ color: "var(--text-secondary)", marginTop: 2 }}>
                {a.level} · {LEVEL_NAMES[a.level]}
              </div>
            )}
            <div style={{ color: "var(--text-muted)", marginTop: 2 }}>{formatLocal(a.at, DATE_TIME, isClient)}</div>
            {active! > 0 && (
              <div className="mono" style={{ color: "var(--text-secondary)", marginTop: 2 }}>
                {signed(a.score - attempts[active! - 1].score)} vs previous
              </div>
            )}
          </div>
        )}
      </div>
    </figure>
  );
}

// ---------------------------------------------------------------------------
// One small chart per rubric criterion, all on the same 0–5 scale
// ---------------------------------------------------------------------------

function CriterionTrend({
  label,
  attempts,
  criterion,
}: {
  label: string;
  attempts: ProgressAttempt[];
  criterion: keyof ProgressAttempt["rubric"];
}) {
  const isClient = useIsClient();
  const [wrapRef, width] = useWidth<HTMLDivElement>();
  const points = attempts
    .map((a) => ({ at: a.at, v: a.rubric[criterion] }))
    .filter((p): p is { at: string; v: number } => typeof p.v === "number");

  const firstV = points[0]?.v;
  const lastV = points[points.length - 1]?.v;

  const H = 64;
  const PAD = { top: 6, right: 6, bottom: 6, left: 6 };
  const W = Math.max(width, 120);
  const times = points.map((p) => new Date(p.at).getTime());
  const x = timeScale(times.length ? times : [0], PAD.left, W - PAD.right);
  const y = (v: number) => PAD.top + (H - PAD.top - PAD.bottom) * (1 - v / MAX);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(times[i])},${y(p.v)}`).join(" ");

  return (
    <div className="card" style={{ padding: "0.75rem 0.875rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem" }}>
        <span style={{ fontSize: "0.8125rem", fontWeight: 600 }}>{label}</span>
        <span className="mono" style={{ fontSize: "0.9375rem", fontWeight: 650 }}>
          {lastV !== undefined ? lastV.toFixed(1) : "—"}
        </span>
      </div>
      <div className="mono" style={{ fontSize: "0.6875rem", color: "var(--text-muted)" }}>
        {points.length > 1 ? `${signed(lastV - firstV)} since first` : "Not enough data"}
      </div>
      <div ref={wrapRef} style={{ marginTop: "0.35rem" }}>
        {width > 0 && points.length > 1 && (
          <svg width={W} height={H} role="img" aria-label={`${label}: ${firstV.toFixed(1)} to ${lastV.toFixed(1)}`} style={{ display: "block" }}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(0)} y2={y(0)} stroke="var(--baseline)" strokeWidth="1" />
            <line x1={PAD.left} x2={W - PAD.right} y1={y(MAX)} y2={y(MAX)} stroke="var(--grid)" strokeWidth="1" />
            <path d={path} fill="none" stroke="var(--seq-450)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            {points.map((p, i) => (
              <circle
                key={i}
                cx={x(times[i])}
                cy={y(p.v)}
                r={i === points.length - 1 ? 4 : 2.5}
                fill="var(--seq-450)"
                stroke="var(--surface-1)"
                strokeWidth="1.5"
              >
                <title>{`${formatLocal(p.at, DATE_TIME, isClient)}: ${p.v.toFixed(1)}`}</title>
              </circle>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
