import Link from "next/link";

import { LEVEL_NAMES, bandVarForLevel, isOpicLevel } from "@/lib/opic";

/** Small, server-rendered building blocks of the administrator dashboard. */

export function Kpi({ label, value, unit, note, href }: { label: string; value: string; unit?: string; note?: React.ReactNode; href?: string }) {
  const body = (
    <>
      <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 550 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.3rem", margin: "0.2rem 0 0.15rem" }}>
        <span className="mono" style={{ fontSize: "1.5rem", fontWeight: 650, letterSpacing: "-0.01em" }}>
          {value}
        </span>
        {unit && <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{unit}</span>}
      </div>
      {note && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{note}</div>}
    </>
  );
  const style = { padding: "0.875rem 1rem", color: "inherit", textDecoration: "none" };
  return href ? <Link href={href} className="card kpi-link" style={style}>{body}</Link> : <div className="card" style={style}>{body}</div>;
}

export function LevelChip({ level, withName = false }: { level: string | null | undefined; withName?: boolean }) {
  if (!isOpicLevel(level)) return <span style={{ color: "var(--text-muted)" }}>—</span>;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", whiteSpace: "nowrap" }}>
      <span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: bandVarForLevel(level) }} />
      <span className="mono" style={{ fontWeight: 650 }}>
        {level}
      </span>
      {withName && <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{LEVEL_NAMES[level]}</span>}
    </span>
  );
}

export function signed(n: number | null | undefined, digits = 1): string {
  if (n === null || n === undefined) return "—";
  const r = Math.round(n * 10 ** digits) / 10 ** digits;
  if (r === 0) return `±${(0).toFixed(digits)}`;
  return `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(digits)}`;
}

export function Delta({ value }: { value: number | null }) {
  if (value === null) return <span style={{ color: "var(--text-muted)" }}>—</span>;
  const color = value > 0.05 ? "var(--success-text)" : value < -0.05 ? "var(--serious)" : "var(--text-secondary)";
  return (
    <span className="mono" style={{ color, whiteSpace: "nowrap" }}>
      {value > 0.05 ? "▲ " : value < -0.05 ? "▼ " : ""}
      {signed(value)}
    </span>
  );
}

/** A tiny line of 0–5 scores, oldest first. */
export function Sparkline({ values, width = 96, height = 26, max = 5 }: { values: number[]; width?: number; height?: number; max?: number }) {
  if (values.length < 2) return <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{values.length ? "1 attempt" : "—"}</span>;
  const pad = 3;
  const x = (i: number) => pad + (i / (values.length - 1)) * (width - pad * 2);
  const y = (v: number) => pad + (height - pad * 2) * (1 - Math.min(max, Math.max(0, v)) / max);
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg width={width} height={height} role="img" aria-label={`Scores ${values.map((v) => v.toFixed(1)).join(", ")}`} style={{ display: "block" }}>
      <line x1={pad} x2={width - pad} y1={y(0)} y2={y(0)} stroke="var(--baseline)" strokeWidth="1" />
      <path d={d} fill="none" stroke="var(--seq-450)" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(values.length - 1)} cy={y(values[values.length - 1])} r="2.75" fill="var(--seq-450)" />
    </svg>
  );
}

/** A labelled horizontal bar on a fixed scale. */
export function BarRow({ label, value, max, display, note }: { label: React.ReactNode; value: number; max: number; display: string; note?: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(120px, 1.2fr) 2fr auto", gap: "0.75rem", alignItems: "center", fontSize: "0.875rem" }}>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      <div className="bar-track" aria-hidden>
        <div className="bar-fill" style={{ width: `${max > 0 && value > 0 ? Math.max(2, (value / max) * 100) : 0}%` }} />
      </div>
      <span className="mono" style={{ textAlign: "right", minWidth: "3.5rem" }}>
        {display}
        {note && <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}> {note}</span>}
      </span>
    </div>
  );
}

export function SectionCard({ children, padded = true }: { children: React.ReactNode; padded?: boolean }) {
  return (
    <div className="card" style={{ padding: padded ? "1.125rem 1.25rem" : 0, overflow: "hidden" }}>
      {children}
    </div>
  );
}
