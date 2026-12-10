"use client";

import { useEffect, useState } from "react";

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

interface Props {
  /** Absolute epoch ms when the sitting must end. */
  deadline: number;
  totalSec: number;
  onExpire: () => void;
}

/**
 * Counts down against an absolute deadline rather than accumulating ticks, so
 * background-tab throttling cannot hand the examinee extra time.
 */
export function Timer({ deadline, totalSec, onExpire }: Props) {
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, Math.round((deadline - Date.now()) / 1000)),
  );
  const [fired, setFired] = useState(false);

  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0 && !fired) {
        setFired(true);
        onExpire();
      }
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [deadline, fired, onExpire]);

  const pct = totalSec > 0 ? Math.max(0, Math.min(1, remaining / totalSec)) : 0;
  const critical = remaining <= 120;
  const low = remaining <= 300;

  const fill = critical ? "var(--critical)" : low ? "var(--warning)" : "var(--seq-450)";

  return (
    <div
      style={{ minWidth: 148 }}
      role="timer"
      aria-live="off"
      aria-label={`${formatClock(remaining)} remaining`}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontSize: "0.6875rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--text-muted)",
          }}
        >
          Time left
        </span>
        {low && (
          <span
            style={{
              fontSize: "0.6875rem",
              fontWeight: 700,
              color: critical ? "var(--critical)" : "var(--text-secondary)",
            }}
          >
            {critical ? "⚠ Finishing soon" : "⚠ 5 min"}
          </span>
        )}
      </div>

      <div
        className="mono"
        style={{
          fontSize: "1.5rem",
          fontWeight: 600,
          lineHeight: 1.1,
          color: critical ? "var(--critical)" : "var(--text-primary)",
        }}
      >
        {formatClock(remaining)}
      </div>

      {/* Meter: fill carries severity, track is a light step of the same ramp. */}
      <div
        style={{
          marginTop: 6,
          height: 6,
          borderRadius: 3,
          background: `color-mix(in srgb, ${fill} 18%, var(--surface-1))`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct * 100}%`,
            height: "100%",
            background: fill,
            borderRadius: 3,
            transition: "width 500ms linear",
          }}
        />
      </div>
    </div>
  );
}
