"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export type ExamineeOption = { value: string; label: string };

/** Administrator-only picker that switches the history page between examinees. */
export function ExamineeFilter({ options, value }: { options: ExamineeOption[]; value: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", maxWidth: 420 }}>
      <span style={{ fontSize: "0.75rem", fontWeight: 650, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
        Examinee
      </span>
      <select
        className="field-input"
        value={value}
        disabled={pending}
        onChange={(e) => {
          const v = e.target.value;
          startTransition(() => router.push(v === "all" ? "/history" : `/history?user=${encodeURIComponent(v)}`));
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
