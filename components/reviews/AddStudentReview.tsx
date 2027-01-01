"use client";

import { useState } from "react";

import { addStudentReview } from "@/app/reviews/actions";
import { ReviewForm } from "@/components/reviews/ReviewForm";

const label = { display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" } as const;

/** Administrator only: puts up a review a student sent in, with their consent. */
export function AddStudentReview({ instructorId, instructorName, today }: { instructorId: string; instructorName: string; today: string }) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button type="button" className="btn btn-secondary" style={{ marginBottom: "1.25rem" }} onClick={() => setOpen(true)}>
        Add a student&apos;s review
      </button>
    );
  }

  return (
    <section className="card review-card" style={{ marginBottom: "1.25rem" }}>
      <h2 style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.25rem" }}>Add a student&apos;s review of {instructorName}</h2>
      <p className="review-meta" style={{ margin: "0 0 1rem" }}>
        For a review a student sent you. Use their own words and the rating they chose. The page masks the name and says you added it.
      </p>
      <ReviewForm
        today={today}
        save={(form) => addStudentReview(instructorId, form)}
        onDone={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        before={
          <div className="review-dates">
            <div>
              <label htmlFor="student-name" style={label}>Student&apos;s name</label>
              <input id="student-name" name="authorName" type="text" required maxLength={80} autoComplete="off" className="field-input" />
            </div>
          </div>
        }
        after={
          <label style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start", marginBottom: "1rem", fontSize: "0.875rem" }}>
            <input type="checkbox" name="consent" value="yes" required style={{ marginTop: "0.25rem" }} />
            <span>This student wrote this review, chose this rating, and agreed to have it published here.</span>
          </label>
        }
      />
    </section>
  );
}
