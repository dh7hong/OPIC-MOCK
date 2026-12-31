"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { REVIEW_MAX, REVIEW_MIN, parseDay, todayInKorea } from "@/lib/reviews";

/**
 * Every action checks who is asking: a server action can be called directly,
 * without going through the page.
 */

export type ReviewResult = { error?: string };

type Fields = { rating: number; body: string; startedOn: Date; finishedOn: Date };

function readFields(form: FormData): Fields | string {
  const rating = Number(form.get("rating"));
  const body = String(form.get("body") ?? "").trim();
  const start = String(form.get("startedOn") ?? "");
  const finish = String(form.get("finishedOn") ?? "");
  const startedOn = parseDay(start);
  const finishedOn = parseDay(finish);

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return "Choose a rating from 1 to 5 stars.";
  if (!startedOn) return "Choose the date you started learning.";
  if (!finishedOn) return "Choose the date you finished learning.";
  if (finish < start) return "The finish date cannot be before the start date.";
  if (finish > todayInKorea()) return "The finish date cannot be in the future.";
  if (body.length < REVIEW_MIN) return `Write at least ${REVIEW_MIN} characters.`;
  if (body.length > REVIEW_MAX) return `Keep the review under ${REVIEW_MAX} characters.`;
  return { rating, body, startedOn, finishedOn };
}

/** Posts a student's review of one instructor. One review per instructor. */
export async function createReview(instructorId: string, form: FormData): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to write a review." };
  if (user.role !== "user") return { error: "Only students can write reviews." };
  if (!user.name?.trim()) return { error: "Add your name on the Profile page first." };

  const fields = readFields(form);
  if (typeof fields === "string") return { error: fields };

  const instructor = await prisma.user.findFirst({
    where: { id: String(instructorId), role: { in: ["instructor", "admin"] } },
    select: { id: true },
  });
  if (!instructor) return { error: "That instructor was not found." };

  const key = { userId: user.id, instructorId: instructor.id };
  // skipDuplicates makes a double submit harmless.
  const { count } = await prisma.review.createMany({ data: [{ ...key, ...fields }], skipDuplicates: true });
  revalidatePath("/reviews");
  return count === 0 ? { error: "You have already reviewed this instructor. Edit that review instead." } : {};
}

/** Changes a review: its author or the administrator. */
export async function updateReview(id: string, form: FormData): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to edit this review." };

  const fields = readFields(form);
  if (typeof fields === "string") return { error: fields };

  const isAdmin = user.role === "admin";
  const { count } = await prisma.review.updateMany({
    where: { id: String(id), ...(isAdmin ? {} : { userId: user.id }) },
    data: { ...fields, ...(isAdmin ? { editedByAdmin: true } : {}) },
  });
  revalidatePath("/reviews");
  return count === 0 ? { error: "That review was not found." } : {};
}

/** Deletes a review: its author or the administrator. */
export async function deleteReview(id: string): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to delete this review." };
  const { count } = await prisma.review.deleteMany({
    where: { id: String(id), ...(user.role === "admin" ? {} : { userId: user.id }) },
  });
  revalidatePath("/reviews");
  return count === 0 ? { error: "That review was not found." } : {};
}
