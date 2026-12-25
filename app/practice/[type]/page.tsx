import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ExamRunner } from "@/components/ExamRunner";
import { requireUser } from "@/lib/auth";
import { getPracticeType } from "@/lib/practice";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const practice = getPracticeType((await params).type);
  return { title: practice ? `${practice.label} practice — OPIc Mock` : "Practice — OPIc Mock" };
}

/** Five questions of one OPIc question type, asked and graded like the real exam. */
export default async function PracticeTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const practice = getPracticeType(type);
  if (!practice) notFound();
  const user = await requireUser(`/practice/${practice.slug}`);
  // Keyed by type, so moving between types from the menu starts afresh.
  return <ExamRunner key={practice.slug} practice={practice} studentName={user.name ?? ""} />;
}
