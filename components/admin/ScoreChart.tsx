"use client";

import { useState } from "react";

import { DATE_TIME, formatLocal, useIsClient } from "@/components/LocalTime";
import { useWidth } from "@/components/ProgressPanel";

export interface ScorePoint {
  id: string;
  /** ISO timestamp of the attempt. */
  at: string;
  score: number;
  level: string | null;
}

const MAX = 5;

/**
 * Overall score (0–5) over a student's attempts, oldest first, evenly spaced
 * so attempts taken on one day stay apart. Every point opens its attempt.
 */
export function ScoreChart({ points, name, height = 230 }: { points: ScorePoint[]; name: string; height?: number }) {
  const isClient = useIsClient();
  const [wrapRef, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  if (points.length === 0) return null;

  const W = Math.max(width, 240);
  const PAD = { top: 16, right: 44, bottom: 28, left: 28 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;
  const last = points.length - 1;
  const x = (i: number) => PAD.left + (last === 0 ? innerW / 2 : 10 + (i / last) * (innerW - 10));
  const y = (v: number) => PAD.top + innerH * (1 - v / MAX);
  const date: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const a = active === null ? null : points[active];

  // Dates under the axis: as many as fit without touching, always the last.
  const step = Math.max(1, Math.ceil(points.length / Math.max(2, Math.floor(innerW / 70))));
  const showDate = (i: number) => i === last || (i % step === 0 && last - i >= step);

  const nearest = (e: React.PointerEvent<SVGSVGElement>) => {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
    let best = 0;
    points.forEach((_, i) => {
      if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i;
    });
    setActive(best);
  };

  return (
    <div ref={wrapRef} style={{ position: "relative", width: "100%", minHeight: height }}>
      {width > 0 && (
        <svg
          width={W}
          height={height}
          role="group"
          aria-label={`${name}: ${points.length} graded, from ${points[0].score.toFixed(1)} to ${points[last].score.toFixed(1)} out of 5`}
          style={{ display: "block", touchAction: "pan-y" }}
          onPointerMove={nearest}
          onPointerLeave={() => setActive(null)}
        >
          {[0, 1, 2, 3, 4, 5].map((v) => (
            <g key={v}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke={v === 0 ? "var(--baseline)" : "var(--grid)"} />
              <text x={PAD.left - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">
                {v}
              </text>
            </g>
          ))}
          {active !== null && <line x1={x(active)} x2={x(active)} y1={PAD.top} y2={height - PAD.bottom} stroke="var(--baseline)" />}
          <path
            d={points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.score)}`).join(" ")}
            fill="none"
            stroke="var(--seq-450)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {points.map((p, i) => (
            <a
              key={p.id}
              href={`/results/${p.id}`}
              className="chart-point"
              aria-label={`${formatLocal(p.at, DATE_TIME, isClient)}: ${p.score.toFixed(1)} out of 5${p.level ? `, ${p.level}` : ""}. Open result`}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <circle className="chart-dot" cx={x(i)} cy={y(p.score)} r={active === i ? 6 : 4.5} fill="var(--seq-450)" stroke="var(--surface-1)" strokeWidth="2" />
              <circle cx={x(i)} cy={y(p.score)} r="13" fill="transparent" />
            </a>
          ))}
          <text x={x(last) + 11} y={y(points[last].score) + 4} fontSize="12" fontWeight="700" fill="var(--text-primary)">
            {points[last].score.toFixed(1)}
          </text>
          {points.map((p, i) =>
            showDate(i) ? (
              <text key={p.id} x={x(i)} y={height - 8} fontSize="11" fill="var(--text-muted)" textAnchor="middle">
                {formatLocal(p.at, date, isClient)}
              </text>
            ) : null,
          )}
        </svg>
      )}
      {a && (
        <div
          style={{
            position: "absolute",
            top: y(a.score) < height / 2 ? height - 104 : 0,
            left: Math.min(Math.max(x(active!) - 85, 0), W - 170),
            width: 170,
            pointerEvents: "none",
            background: "var(--surface-1)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            boxShadow: "var(--shadow-card)",
            padding: "0.45rem 0.6rem",
            fontSize: "0.75rem",
          }}
        >
          <strong className="mono" style={{ fontSize: "0.9375rem" }}>{a.score.toFixed(1)}</strong>
          <span style={{ color: "var(--text-muted)" }}> / 5</span>
          {a.level && <span className="mono" style={{ fontWeight: 650 }}> · {a.level}</span>}
          <div style={{ color: "var(--text-secondary)" }}>{formatLocal(a.at, DATE_TIME, isClient)}</div>
          <div style={{ color: "var(--text-muted)" }}>Click the point to open</div>
        </div>
      )}
    </div>
  );
}
