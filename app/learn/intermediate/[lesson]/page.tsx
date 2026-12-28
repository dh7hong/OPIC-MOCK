import type { Metadata } from "next";

import { LessonScreen, lessonTitle } from "@/components/learn/LessonScreen";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ lesson: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: lessonTitle("intermediate", (await params).lesson) };
}

export default async function IntermediateLessonPage({ params }: Props) {
  return <LessonScreen course="intermediate" raw={(await params).lesson} />;
}
