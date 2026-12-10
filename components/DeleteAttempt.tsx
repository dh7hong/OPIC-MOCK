"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function DeleteAttempt({ id, label }: { id: string; label: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const remove = async () => {
    setError(null);
    try {
      const res = await fetch(`/api/sessions/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Delete failed (${res.status})`);
      startTransition(() => router.refresh());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
      setConfirming(false);
    }
  };

  if (error) {
    return (
      <span style={{ fontSize: "0.75rem", color: "var(--critical)" }}>{error}</span>
    );
  }

  if (!confirming) {
    return (
      <button
        type="button"
        className="btn btn-ghost"
        style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
        onClick={() => setConfirming(true)}
        aria-label={`Delete ${label}`}
      >
        Delete
      </button>
    );
  }

  return (
    <span style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center" }}>
      <button
        type="button"
        className="btn btn-danger"
        style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
        onClick={remove}
        disabled={pending}
      >
        {pending ? "Deleting…" : "Confirm"}
      </button>
      <button
        type="button"
        className="btn btn-ghost"
        style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
        onClick={() => setConfirming(false)}
      >
        Cancel
      </button>
    </span>
  );
}
