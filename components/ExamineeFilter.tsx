"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export type ExamineeOption = { value: string; label: string };

/** Administrator-only picker that switches the history page between examinees. */
export function ExamineeFilter({
  options,
  value,
  mode = "en",
}: {
  options: ExamineeOption[];
  value: string;
  /** Kept when switching examinee, so the English/Korean tab stays put. */
  mode?: "en" | "ko" | "practice";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", maxWidth: 420 }}>
      <span style={{ fontSize: "0.75rem", fontWeight: 650, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
        응시자
      </span>
      <select
        className="field-input"
        value={value}
        disabled={pending}
        onChange={(e) => {
          const v = e.target.value;
          const q = new URLSearchParams();
          if (v !== "all") q.set("user", v);
          if (mode !== "en") q.set("mode", mode);
          const qs = q.toString();
          startTransition(() => router.push(qs ? `/history?${qs}` : "/history"));
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
