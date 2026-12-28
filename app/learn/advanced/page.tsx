import type { Metadata } from "next";
import Link from "next/link";

import { CourseHome } from "@/components/learn/CourseHome";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OPIc English Advanced Full Course — OPIc Mock",
};

export default function AdvancedHome() {
  return (
    <CourseHome
      id="advanced"
      kicker="OPIc English Advanced Full Course · 심화 과정"
      heading="From IM3–IH to AL"
      footnote="Practice questions are original OPIc-style exercises, not official exam items. The course trains what AL is rated on, but no particular rating is promised."
    >
      <p style={{ color: "var(--text-secondary)", margin: "0 0 0.5rem", fontSize: "1.0625rem" }}>
        36 lessons over 12 weeks, in the same five parts as the Novice Course: patterns (A),
        translation (B), listening and conversation (C), OPIc answers (D), and mistakes (E). The
        sentences are longer, questions are audio only, there are no hints, and answers are
        marked against AL. Lessons 32 and 35 open with a 15-question mock exam.
      </p>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 0.5rem" }}>
        AL을 목표로 하는 학습자(IM3–IH)를 위한 과정이에요. 한 가지 질문에 90초 이상, 문단으로
        묘사하고, 이야기하고, 비교하고, 근거를 들어 의견을 말하는 연습을 해요.
      </p>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 1.75rem", fontSize: "0.9375rem" }}>
        Too hard for now? The{" "}
        <Link href="/learn/intermediate" style={{ color: "var(--seq-550)", fontWeight: 600 }}>Intermediate Course</Link>{" "}
        leads up to this one.
      </p>
    </CourseHome>
  );
}
