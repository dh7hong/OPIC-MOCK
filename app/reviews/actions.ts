"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { REVIEW_MAX, REVIEW_MIN, dayInKorea, parseDay, todayInKorea } from "@/lib/reviews";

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

/** The review date the form asks for, "YYYY-MM-DD", or null if it is not usable. */
function readReviewDay(form: FormData): string | null {
  const day = String(form.get("reviewedOn") ?? "");
  return parseDay(day) && day <= todayInKorea() ? day : null;
}

const BAD_REVIEW_DAY = "Choose a review date that is not in the future.";

/** Today keeps the exact time, so new reviews stay in order; another day is stored as noon in Korea. */
function reviewMoment(day: string): Date {
  return day === todayInKorea() ? new Date() : new Date(`${day}T12:00:00+09:00`);
}

/** Posts a student's review of one instructor. They can post more than one. */
export async function createReview(instructorId: string, form: FormData): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to write a review." };
  if (user.role !== "user") return { error: "Only students can write reviews." };
  if (!user.name?.trim()) return { error: "Add your name on the Profile page first." };

  const fields = readFields(form);
  if (typeof fields === "string") return { error: fields };
  const day = readReviewDay(form);
  if (!day) return { error: BAD_REVIEW_DAY };

  const instructor = await prisma.user.findFirst({
    where: { id: String(instructorId), role: { in: ["instructor", "admin"] } },
    select: { id: true },
  });
  if (!instructor) return { error: "That instructor was not found." };

  const key = { userId: user.id, instructorId: instructor.id };
  // The same text again is a repeated submit, not another review.
  const repeat = await prisma.review.findFirst({ where: { ...key, body: fields.body }, select: { id: true } });
  if (repeat) return { error: "You have already posted this review." };

  await prisma.review.create({ data: { ...key, ...fields, createdAt: reviewMoment(day) } });
  revalidatePath("/reviews");
  return {};
}

/**
 * Puts up a review a student sent to the administrator. It has no account
 * behind it, and the page says the administrator added it.
 */
export async function addStudentReview(instructorId: string, form: FormData): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (user?.role !== "admin") return { error: "Only the administrator can do this." };

  const authorName = String(form.get("authorName") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  const day = readReviewDay(form);
  if (!authorName) return { error: "Enter the student's name." };
  if (!day) return { error: BAD_REVIEW_DAY };
  if (form.get("consent") !== "yes") return { error: "Confirm that the student wrote this and agreed to publish it." };
  const fields = readFields(form);
  if (typeof fields === "string") return { error: fields };

  const instructor = await prisma.user.findFirst({
    where: { id: String(instructorId), role: { in: ["instructor", "admin"] } },
    select: { id: true },
  });
  if (!instructor) return { error: "That instructor was not found." };

  await prisma.review.create({
    data: { ...fields, authorName, instructorId: instructor.id, createdAt: reviewMoment(day) },
  });
  revalidatePath("/reviews");
  return {};
}

/** Changes a review: its author or the administrator. */
export async function updateReview(id: string, form: FormData): Promise<ReviewResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in to edit this review." };

  const fields = readFields(form);
  if (typeof fields === "string") return { error: fields };
  const day = readReviewDay(form);
  if (!day) return { error: BAD_REVIEW_DAY };

  const isAdmin = user.role === "admin";
  const where = { id: String(id), ...(isAdmin ? {} : { userId: user.id }) };
  const current = await prisma.review.findFirst({ where, select: { createdAt: true } });
  if (!current) return { error: "That review was not found." };

  const { count } = await prisma.review.updateMany({
    where,
    data: {
      ...fields,
      // An unchanged day keeps its original time, and so its place in the list.
      ...(day === dayInKorea(current.createdAt) ? {} : { createdAt: reviewMoment(day) }),
      ...(isAdmin ? { editedByAdmin: true } : {}),
    },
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
