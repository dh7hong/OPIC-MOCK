"use client";

import { useEffect, useRef, useState } from "react";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WIDTH = 300;

/* Days are "YYYY-MM-DD" strings, which sort as dates do. */
const pad = (n: number) => String(n).padStart(2, "0");
const daysIn = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();
const clamp = (day: string, min: string, max: string) => (day < min ? min : day > max ? max : day);
const split = (day: string) => day.split("-").map(Number) as [number, number, number];

function addDays(day: string, n: number): string {
  const [y, m, d] = split(day);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** The same day in another month, or that month's last day if it is shorter. */
function inMonth(day: string, year: number, month: number): string {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const [y, m] = [first.getUTCFullYear(), first.getUTCMonth() + 1];
  return `${y}-${pad(m)}-${pad(Math.min(split(day)[2], daysIn(y, m)))}`;
}

function spoken(day: string): string {
  const [y, m, d] = split(day);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/**
 * A date field with its own calendar. It shows one whole month at a time, and
 * scrolling or swiping over it changes the month, which the browser's own
 * calendar does not do clearly. The value is posted under `name`.
 */
export function DatePicker({
  id,
  name,
  label,
  value,
  onChange,
  min,
  max,
}: {
  id: string;
  name: string;
  label: string;
  /** "YYYY-MM-DD", or "" when nothing is chosen. */
  value: string;
  onChange: (day: string) => void;
  min: string;
  max: string;
}) {
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  /** The day the keyboard is on; its month is the one shown. */
  const [cursor, setCursor] = useState(max);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const focusDay = useRef(false);
  const touchY = useRef<number | null>(null);

  const [year, month] = split(cursor);
  const shown = cursor.slice(0, 7);
  const [minYear] = split(min);
  const [maxYear] = split(max);

  const show = () => {
    const left = trigger.current?.getBoundingClientRect().left ?? 0;
    setAlignRight(left + WIDTH > document.documentElement.clientWidth);
    setCursor(clamp(value || max, min, max));
    focusDay.current = true;
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const goTo = (y: number, m: number) => setCursor((c) => clamp(inMonth(c, y, m), min, max));
  const step = (n: number) => setCursor((c) => clamp(inMonth(c, split(c)[0], split(c)[1] + n), min, max));

  // Focus follows the cursor on opening and for the keyboard, not for scrolling.
  useEffect(() => {
    if (!open || !focusDay.current) return;
    focusDay.current = false;
    popup.current?.querySelector<HTMLElement>('[tabindex="0"][data-day]')?.focus();
  }, [open, cursor]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  // React's onWheel cannot stop the page from scrolling, so listen directly.
  useEffect(() => {
    const el = popup.current;
    if (!open || !el) return;
    let moved = 0;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // Zooming.
      e.preventDefault();
      // One month per notch; the pause keeps a trackpad from racing through years.
      if (e.timeStamp - last < 150) return;
      moved += e.deltaMode === 0 ? e.deltaY : e.deltaY * 40;
      if (Math.abs(moved) < 30) return;
      const n = Math.sign(moved);
      setCursor((c) => clamp(inMonth(c, split(c)[0], split(c)[1] + n), min, max));
      moved = 0;
      last = e.timeStamp;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open, min, max]);

  const onGridKey = (e: React.KeyboardEvent) => {
    const days: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in days) setCursor(clamp(addDays(cursor, days[e.key]), min, max));
    else if (e.key === "PageUp") step(-1);
    else if (e.key === "PageDown") step(1);
    else return;
    e.preventDefault();
    focusDay.current = true;
  };

  const blanks = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();

  return (
    <div
      ref={root}
      style={{ position: "relative" }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.preventDefault();
        close();
      }}
    >
      <input type="hidden" name={name} value={value} />
      <button
        ref={trigger}
        id={id}
        type="button"
        className="field-input date-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${label}: ${value ? spoken(value) : "choose a date"}`}
        onClick={() => (open ? close() : show())}
      >
        <span style={value ? undefined : { color: "var(--text-secondary)" }}>{value ? spoken(value) : "Choose a date"}</span>
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="1.7" y="2.7" width="12.6" height="11.6" rx="2" />
          <path d="M1.7 6.3h12.6M5 1v3M11 1v3" />
        </svg>
      </button>

      {open && (
        <div
          ref={popup}
          role="dialog"
          aria-label={label}
          className="date-popup"
          style={alignRight ? { right: 0 } : { left: 0 }}
        >
          <div className="date-head">
            <button type="button" className="date-step" aria-label="Previous month" disabled={shown <= min.slice(0, 7)} onClick={() => step(-1)}>‹</button>
            <select aria-label="Month" value={month} onChange={(e) => goTo(year, Number(e.target.value))}>
              {MONTHS.map((m, i) => {
                const key = `${year}-${pad(i + 1)}`;
                return <option key={m} value={i + 1} disabled={key < min.slice(0, 7) || key > max.slice(0, 7)}>{m}</option>;
              })}
            </select>
            <select aria-label="Year" value={year} onChange={(e) => goTo(Number(e.target.value), month)}>
              {Array.from({ length: maxYear - minYear + 1 }, (_, i) => maxYear - i).map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <button type="button" className="date-step" aria-label="Next month" disabled={shown >= max.slice(0, 7)} onClick={() => step(1)}>›</button>
          </div>
          <span className="sr-only" aria-live="polite">{MONTHS[month - 1]} {year}</span>

          <div
            className="date-grid"
            onKeyDown={onGridKey}
            onTouchStart={(e) => { touchY.current = e.touches[0].clientY; }}
            onTouchEnd={(e) => {
              const moved = touchY.current === null ? 0 : touchY.current - e.changedTouches[0].clientY;
              touchY.current = null;
              if (Math.abs(moved) > 40) step(Math.sign(moved));
            }}
          >
            {WEEKDAYS.map((d) => <span key={d} aria-hidden className="date-weekday">{d}</span>)}
            {Array.from({ length: daysIn(year, month) }, (_, i) => {
              const day = `${shown}-${pad(i + 1)}`;
              return (
                <button
                  key={i}
                  type="button"
                  data-day={day}
                  className="date-day"
                  style={i === 0 ? { gridColumnStart: blanks + 1 } : undefined}
                  disabled={day < min || day > max}
                  tabIndex={day === cursor ? 0 : -1}
                  aria-label={spoken(day)}
                  aria-pressed={day === value}
                  onClick={() => {
                    onChange(day);
                    close();
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
