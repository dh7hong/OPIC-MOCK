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
      if (!res.ok) throw new Error(`삭제하지 못했어요 (${res.status})`);
      startTransition(() => router.refresh());
    } catch (e) {
      setError(e instanceof Error ? e.message : "삭제하지 못했어요");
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
        aria-label={`${label} 삭제`}
      >
        삭제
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
        {pending ? "삭제 중…" : "확인"}
      </button>
      <button
        type="button"
        className="btn btn-ghost"
        style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
        onClick={() => setConfirming(false)}
      >
        취소
      </button>
    </span>
  );
}
