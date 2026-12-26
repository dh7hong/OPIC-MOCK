"use client";

import { useEffect, useRef, useState } from "react";

import { Flag } from "@/components/Flag";

export type InstructorOption = { id: string; name: string; flag: string | null };

/**
 * A dropdown that shows each instructor's flag, which a native <select>
 * cannot. Focus stays on the button; the arrow keys move the highlighted option.
 */
export function InstructorSelect({ options, error }: { options: InstructorOption[]; error?: string }) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.id === value);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`instructor-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function show() {
    setActive(Math.max(0, options.findIndex((o) => o.id === value)));
    setOpen(true);
  }

  function choose(i: number) {
    if (options[i]) setValue(options[i].id);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "ArrowDown") setActive(Math.min(last, active + 1));
    else if (e.key === "ArrowUp") setActive(Math.max(0, active - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else if (e.key === "Escape") setOpen(false);
    else if (e.key.length === 1) {
      const i = options.findIndex((o) => o.name.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setActive(i);
    } else return;
    e.preventDefault();
  }

  return (
    <div ref={root} style={{ position: "relative", marginBottom: "1rem" }}>
      <span id="instructor-label" style={{ display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" }}>
        Instructor
      </span>
      <input type="hidden" name="instructor" value={value} />
      <div style={{ position: "relative" }}>
        <button
          id="instructor"
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls="instructor-list"
          aria-activedescendant={open ? `instructor-option-${active}` : undefined}
          aria-labelledby="instructor-label instructor"
          aria-describedby={error ? "instructor-error" : undefined}
          aria-invalid={Boolean(error)}
          className="field-input instructor-select"
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
        >
          {selected ? (
            <>
              <Flag code={selected.flag} /> {selected.name}
            </>
          ) : (
            <span style={{ color: "var(--text-muted)" }}>Choose your instructor</span>
          )}
          <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" style={{ marginLeft: "auto", flex: "none" }}>
            <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <ul id="instructor-list" role="listbox" aria-labelledby="instructor-label" hidden={!open} className="instructor-list">
          {options.map((o, i) => (
            <li
              key={o.id}
              id={`instructor-option-${i}`}
              role="option"
              aria-selected={o.id === value}
              className="instructor-option"
              data-active={i === active}
              onPointerMove={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <Flag code={o.flag} /> {o.name}
            </li>
          ))}
        </ul>
      </div>
      {error && (
        <p id="instructor-error" style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--critical)" }}>
          {error}
        </p>
      )}
    </div>
  );
}
