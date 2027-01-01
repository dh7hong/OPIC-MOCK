"use client";

import { useState, useTransition } from "react";

import { deleteReview, updateReview } from "@/app/reviews/actions";
import { LocalTime } from "@/components/LocalTime";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { Stars } from "@/components/reviews/Stars";
import type { ReviewItem } from "@/lib/reviews";

const small = { padding: "0.25rem 0.5rem", fontSize: "0.75rem" } as const;
const day = (iso: string) => iso.replaceAll("-", ".");

/** One review. Its author and the administrator also get Edit and Delete. */
export function ReviewCard({ review, today }: { review: ReviewItem; today: string }) {
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const remove = () =>
    startTransition(async () => {
      setError(null);
      try {
        const result = await deleteReview(review.id);
        if (result.error) setError(result.error);
      } catch {
        setError("The review could not be deleted. Try again.");
      }
      setMode("view");
    });

  if (mode === "edit") {
    return (
      <li className="card review-card">
        <ReviewForm
          initial={review}
          today={today}
          save={(form) => updateReview(review.id, form)}
          onDone={() => setMode("view")}
          onCancel={() => setMode("view")}
        />
      </li>
    );
  }

  return (
    <li className="card review-card">
      <div className="review-head">
        <strong>{review.author}</strong>
        <Stars rating={review.rating} />
        <span className="review-meta" style={{ marginLeft: "auto" }}>
          <LocalTime iso={review.createdAt} options={{ dateStyle: "medium", timeZone: "Asia/Seoul" }} />
          {review.editedByAdmin && " · Edited by admin"}
        </span>
      </div>
      <p className="review-meta" style={{ margin: "0.3rem 0 0.75rem" }}>
        <span lang="ko">수강기간</span> {day(review.startedOn)} – {day(review.finishedOn)}
      </p>
      <p className="review-body">{review.body}</p>
      {review.addedByAdmin && <p lang="ko" className="review-meta" style={{ margin: "0.6rem 0 0" }}>수강생 동의 후 관리자가 등록</p>}

      {review.canManage && (
        <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", marginTop: "0.75rem" }}>
          {mode === "delete" ? (
            <>
              <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>Delete this review?</span>
              <button type="button" className="btn btn-danger" style={small} disabled={pending} onClick={remove}>
                {pending ? "Deleting…" : "Delete"}
              </button>
              <button type="button" className="btn btn-ghost" style={small} onClick={() => setMode("view")}>Cancel</button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn-secondary" style={small} onClick={() => setMode("edit")}>Edit</button>
              <button type="button" className="btn btn-ghost" style={small} onClick={() => setMode("delete")}>Delete</button>
            </>
          )}
        </div>
      )}
      {error && <p role="alert" style={{ margin: "0.5rem 0 0", fontSize: "0.8125rem", color: "var(--critical)" }}>{error}</p>}
    </li>
  );
}
