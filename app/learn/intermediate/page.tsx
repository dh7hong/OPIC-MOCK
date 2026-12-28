import type { Metadata } from "next";
import Link from "next/link";

import { CourseHome } from "@/components/learn/CourseHome";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OPIc English Intermediate Course — OPIc Mock",
};

export default function IntermediateHome() {
  return (
    <CourseHome
      id="intermediate"
      kicker="OPIc English Intermediate Course · 중급 과정"
      heading="From IM1–IM2 to IM3–IH"
      footnote="Practice questions are original OPIc-style exercises, not official exam items. The course trains what IM3 and IH are rated on, but no particular rating is promised."
    >
      <p style={{ color: "var(--text-secondary)", margin: "0 0 0.5rem", fontSize: "1.0625rem" }}>
        36 lessons over 12 weeks, between the Novice and Advanced courses and in the same five
        parts: patterns (A), translation (B), listening and conversation (C), OPIc answers (D), and
        mistakes (E). You learn to join short sentences, keep your tenses straight, and tell a whole
        story in about a minute. Questions are audio only, there are no hints, and answers are
        marked against IM3–IH. Lessons 32 and 35 open with a 15-question mock exam.
      </p>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 0.5rem" }}>
        짧은 문장은 말할 수 있지만 길게 이어 말하기 어려운 학습자(IM1–IM2)를 위한 과정이에요.
        문장을 자연스럽게 연결하고, 이유와 구체적인 내용을 넣어 한 가지 질문에 1분 정도 답하는
        연습을 해요.
      </p>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 1.75rem", fontSize: "0.9375rem" }}>
        Still building basic sentences? Start with the{" "}
        <Link href="/learn" style={{ color: "var(--seq-550)", fontWeight: 600 }}>Novice Course</Link>. Already at IM3? Go to the{" "}
        <Link href="/learn/advanced" style={{ color: "var(--seq-550)", fontWeight: 600 }}>Advanced Full Course</Link>.
      </p>
    </CourseHome>
  );
}
