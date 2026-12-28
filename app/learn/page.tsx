import type { Metadata } from "next";
import Link from "next/link";

import { CourseHome } from "@/components/learn/CourseHome";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OPIc English Novice Course — OPIc Mock",
};

export default function LearnHome() {
  return (
    <CourseHome
      id="full"
      kicker="OPIc English Novice Course · 기초 과정"
      heading="OPIc English from the first sentence"
      footnote="Practice questions are original OPIc-style exercises, not official exam items. A true beginner may need more time than the course plan, and no particular rating is promised."
    >
      <p style={{ color: "var(--text-secondary)", margin: "0 0 0.5rem", fontSize: "1.0625rem" }}>
        36 lessons over 12 weeks. Each lesson has five parts: learn the patterns (A), say
        Korean sentences in English (B), listen and answer questions (C), answer OPIc
        questions (D), and fix common mistakes (E).
      </p>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 1.75rem" }}>
        매 수업은 패턴 학습, 순간 영작, 듣기와 회화, 오픽 답변, 오류 교정으로 이루어져
        있어요. 소리 내어 말하고, 틀리면 다시 말하면서 익혀 보세요.
      </p>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 1.75rem", fontSize: "0.9375rem" }}>
        Already comfortable at this level? The{" "}
        <Link href="/learn/intermediate" style={{ color: "var(--seq-550)", fontWeight: 600 }}>Intermediate Course</Link>{" "}
        comes next, in the same format, and takes you to IM3–IH.
      </p>
    </CourseHome>
  );
}
