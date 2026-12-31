import { cookies } from "next/headers";

import { ReminderBanner } from "@/components/reviews/ReminderBanner";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { REMINDER_COOKIE } from "@/lib/reviews";

/**
 * Asks a student to review their instructor, once they have a graded attempt
 * and until they post a review or close the banner.
 */
export async function ReviewReminder() {
  const user = await getCurrentUser().catch(() => null);
  if (user?.role !== "user") return null;
  if ((await cookies()).get(REMINDER_COOKIE)?.value === user.id) return null;

  // A reminder must never take the page down with it.
  const student = await prisma.user
    .findUnique({
      where: { id: user.id },
      select: {
        instructor: { select: { id: true, name: true } },
        reviewsWritten: { select: { instructorId: true } },
        examSessions: { where: { status: "graded" }, take: 1, select: { id: true } },
      },
    })
    .catch(() => null);
  const instructor = student?.instructor;
  if (!instructor || student.examSessions.length === 0) return null;
  if (student.reviewsWritten.some((r) => r.instructorId === instructor.id)) return null;

  return <ReminderBanner userId={user.id} instructorId={instructor.id} instructorName={instructor.name?.trim() || "강사"} />;
}
