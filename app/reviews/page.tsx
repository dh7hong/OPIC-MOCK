import type { Metadata } from "next";
import Link from "next/link";

import { Flag } from "@/components/Flag";
import { AddStudentReview } from "@/components/reviews/AddStudentReview";
import { DannyIntro } from "@/components/reviews/DannyIntro";
import { NewReview } from "@/components/reviews/NewReview";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { ScoreResults } from "@/components/reviews/ScoreResults";
import { Stars } from "@/components/reviews/Stars";
import { getCurrentUser } from "@/lib/auth";
import { listInstructors } from "@/lib/instructors";
import { prisma } from "@/lib/prisma";
import { maskName, todayInKorea, type ReviewItem } from "@/lib/reviews";
import { SCORE_RESULTS } from "@/lib/score-results";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Reviews — OPIc Mock" };

/** Student reviews, one tab per instructor. Anyone can read them; students can write one. */
export default async function ReviewsPage({ searchParams }: { searchParams: Promise<{ instructor?: string }> }) {
  const [{ instructor: wanted }, user, instructors] = await Promise.all([searchParams, getCurrentUser(), listInstructors()]);
  const chosen = instructors.find((i) => i.id === wanted) ?? instructors[0];

  const rows = chosen
    ? await prisma.review.findMany({
        where: { instructorId: chosen.id },
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true } } },
      })
    : [];

  const isAdmin = user?.role === "admin";
  const reviews: ReviewItem[] = rows.map((r) => ({
    id: r.id,
    author: isAdmin ? (r.user?.name ?? r.authorName)?.trim() || "Student" : maskName(r.user?.name ?? r.authorName),
    rating: r.rating,
    body: r.body,
    startedOn: r.startedOn.toISOString().slice(0, 10),
    finishedOn: r.finishedOn.toISOString().slice(0, 10),
    createdAt: r.createdAt.toISOString(),
    editedByAdmin: r.editedByAdmin,
    addedByAdmin: r.userId === null,
    canManage: isAdmin || r.userId === user?.id,
  }));
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  const today = todayInKorea();
  const scores = chosen ? SCORE_RESULTS[chosen.name] : undefined;

  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 1rem" }}>Reviews</h1>

      {!chosen ? (
        <p style={{ color: "var(--text-secondary)" }}>There are no instructors to review yet.</p>
      ) : (
        <>
          <nav className="mode-tabs" aria-label="Instructor">
            {instructors.map((i) => (
              <Link
                key={i.id}
                href={`/reviews?instructor=${i.id}`}
                className="mode-tab"
                aria-current={i.id === chosen.id ? "page" : undefined}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", whiteSpace: "nowrap" }}
              >
                <Flag code={i.flag} height={16} /> {i.name}
              </Link>
            ))}
          </nav>

          {chosen.name === "Danny Hong" && <DannyIntro results={scores ?? []} />}
          {scores && <ScoreResults results={scores} />}
          {scores && <h2 style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.75rem" }}>Student reviews</h2>}

          {reviews.length > 0 && (
            <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "0 0 1.25rem" }}>
              <strong className="mono" style={{ fontSize: "1.5rem" }}>{average.toFixed(1)}</strong>
              <Stars rating={Number(average.toFixed(1))} size={22} />
              <span className="review-meta">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span>
            </p>
          )}

          {!user ? (
            <p className="card review-card" style={{ margin: "0 0 1.25rem" }}>
              <Link href="/signup" style={{ color: "var(--seq-550)" }}>Sign up</Link> or{" "}
              <Link href="/login" style={{ color: "var(--seq-550)" }}>sign in</Link> to write a review.
            </p>
          ) : user.role === "user" && !rows.some((r) => r.userId === user.id) ? (
            <section className="card review-card" style={{ marginBottom: "1.25rem" }}>
              <h2 style={{ fontSize: "1.0625rem", fontWeight: 650, margin: "0 0 0.25rem" }}>Write a review of {chosen.name}</h2>
              <p className="review-meta" style={{ margin: "0 0 1rem" }}>Your name appears as {maskName(user.name)}.</p>
              <NewReview key={chosen.id} instructorId={chosen.id} today={today} />
            </section>
          ) : isAdmin ? (
            <AddStudentReview key={chosen.id} instructorId={chosen.id} instructorName={chosen.name} today={today} />
          ) : null}

          {reviews.length === 0 ? (
            <p style={{ color: "var(--text-secondary)" }}>No reviews of {chosen.name} yet.</p>
          ) : (
            <ul className="review-list">
              {reviews.map((r) => <ReviewCard key={r.id} review={r} today={today} />)}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
