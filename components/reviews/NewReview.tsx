"use client";

import { useState } from "react";

import { createReview } from "@/app/reviews/actions";
import { ReviewForm } from "@/components/reviews/ReviewForm";

/** A student's review form. Once they have posted one, a button opens it for another. */
export function NewReview({
  instructorId,
  instructorName,
  shownAs,
  hasReviewed,
  today,
}: {
  instructorId: string;
  instructorName: string;
  /** The student's masked name. */
  shownAs: string;
  hasReviewed: boolean;
  today: string;
}) {
  const [open, setOpen] = useState(false);

  if (hasReviewed && !open) {
    return (
      <button type="button" className="btn btn-secondary" style={{ marginBottom: "1.25rem" }} onClick={() => setOpen(true)}>
        Write another review
      </button>
    );
  }

  return (
    <section className="card review-card" style={{ marginBottom: "1.25rem" }}>
      <h2 style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.25rem" }}>
        Write {hasReviewed ? "another" : "a"} review of {instructorName}
      </h2>
      <p className="review-meta" style={{ margin: "0 0 1rem" }}>Your name appears as {shownAs}.</p>
      <ReviewForm
        today={today}
        save={(form) => createReview(instructorId, form)}
        onDone={() => setOpen(false)}
        onCancel={hasReviewed ? () => setOpen(false) : undefined}
      />
    </section>
  );
}
