"use client";

import { createReview } from "@/app/reviews/actions";
import { ReviewForm } from "@/components/reviews/ReviewForm";

export function NewReview({ instructorId, today }: { instructorId: string; today: string }) {
  return <ReviewForm today={today} save={(form) => createReview(instructorId, form)} />;
}
