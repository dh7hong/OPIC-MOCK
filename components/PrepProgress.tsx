"use client";

import { useEffect, useState } from "react";

/**
 * Seconds a set of questions usually takes to prepare. Production runs take
 * about 8–20 s, occasionally up to 40 s.
 */
const EXPECTED_SEC = 15;

/**
 * The questions arrive in one response, so the bar is paced by time since
 * the request started: about 85% at the usual time, then creeping toward 95%,
 * and 100% when the questions are ready.
 */
export function PrepProgress({
  startedAt,
  done,
  label = "Preparing your new questions",
}: {
  startedAt: number;
  done: boolean;
  label?: string;
}) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(t);
  }, [done]);

  const t = Math.max(0, (now - startedAt) / 1000);
  const progress = done ? 100 : 95 * (1 - Math.exp((-1.9 * t) / EXPECTED_SEC));
  const percent = Math.floor(progress);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      style={{ marginTop: "1rem", maxWidth: 420 }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.8125rem",
          color: "var(--text-secondary)",
          marginBottom: "0.375rem",
        }}
      >
        <span>{label}…</span>
        <span className="mono" style={{ fontWeight: 650 }}>
          {percent}%
        </span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: "var(--grid)", overflow: "hidden" }}>
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            borderRadius: 4,
            background: "var(--seq-450)",
            transition: "width 200ms linear",
          }}
        />
      </div>
    </div>
  );
}
