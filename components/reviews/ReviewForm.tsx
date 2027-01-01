"use client";

import { useId, useState, useTransition } from "react";

import type { ReviewResult } from "@/app/reviews/actions";
import { REVIEW_MAX, REVIEW_MIN, dayInKorea, type ReviewItem } from "@/lib/reviews";

const label = { display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" } as const;

/** The rating, study dates, review date and text. Used for a new review and for editing one. */
export function ReviewForm({
  initial,
  today,
  save,
  onDone,
  onCancel,
  before,
  after,
}: {
  initial?: ReviewItem;
  today: string;
  save: (form: FormData) => Promise<ReviewResult>;
  onDone?: () => void;
  onCancel?: () => void;
  /** Extra fields above and below the usual ones. */
  before?: React.ReactNode;
  after?: React.ReactNode;
}) {
  const uid = useId();
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [start, setStart] = useState(initial?.startedOn ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setError(null);
    startTransition(async () => {
      try {
        const result = await save(form);
        if (result.error) setError(result.error);
        else onDone?.();
      } catch {
        setError("The review could not be saved. Try again.");
      }
    });
  };

  return (
    <form onSubmit={submit}>
      {before}
      <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
        <legend style={label}>Rating</legend>
        <div className="review-rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= rating ? "review-star-on" : undefined}>
              <input
                type="radio"
                name="rating"
                value={n}
                required
                checked={rating === n}
                onChange={() => setRating(n)}
                className="sr-only"
                aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
              />
              <span aria-hidden>★</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="review-dates">
        <div>
          <label htmlFor={`${uid}-start`} style={label}>Started learning</label>
          <input
            id={`${uid}-start`}
            name="startedOn"
            type="date"
            required
            min="2000-01-01"
            max={today}
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="field-input"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-finish`} style={label}>Finished learning</label>
          <input
            id={`${uid}-finish`}
            name="finishedOn"
            type="date"
            required
            min={start || "2000-01-01"}
            max={today}
            defaultValue={initial?.finishedOn}
            className="field-input"
          />
        </div>
      </div>

      <div className="review-dates">
        <div>
          <label htmlFor={`${uid}-reviewed`} style={label}>Review date</label>
          <input
            id={`${uid}-reviewed`}
            name="reviewedOn"
            type="date"
            required
            min="2000-01-01"
            max={today}
            defaultValue={initial ? dayInKorea(new Date(initial.createdAt)) : today}
            className="field-input"
          />
        </div>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor={`${uid}-body`} style={label}>Review</label>
        <textarea
          id={`${uid}-body`}
          name="body"
          required
          minLength={REVIEW_MIN}
          maxLength={REVIEW_MAX}
          rows={5}
          defaultValue={initial?.body}
          className="field-input"
          style={{ resize: "vertical" }}
        />
      </div>

      {after}

      {error && <p role="alert" className="auth-error">{error}</p>}

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Saving…" : initial ? "Save changes" : "Post review"}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
