import type { Metadata } from "next";
import Link from "next/link";

import { CourseStart } from "@/components/learn/CourseStart";
import { requireUser } from "@/lib/auth";
import { COURSE, coreItemIds, getLesson } from "@/lib/learn/content";
import { courseProgress } from "@/lib/learn/progress";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Beginner course — OPIc Mock",
};

export default async function LearnHome() {
  const user = await requireUser("/learn");
  const progress = await courseProgress(user.id).catch(() => new Map<number, { itemId: string; mark: string }[]>());

  // Share of each lesson's core exercises answered right (with or without a hint).
  const percent = new Map<number, number>();
  for (const week of COURSE) {
    for (const l of week.lessons) {
      const lesson = l.available ? getLesson(l.number) : null;
      if (!lesson) continue;
      const core = new Set(coreItemIds(lesson));
      const done = (progress.get(l.number) ?? []).filter(
        (r) => core.has(r.itemId) && (r.mark === "independent" || r.mark === "hint"),
      ).length;
      percent.set(l.number, Math.round((done / core.size) * 100));
    }
  }

  // Whole-course figures for the summary at the top.
  const available = [...percent.keys()];
  const completed = available.filter((n) => (percent.get(n) ?? 0) >= 100).length;
  const started = available.filter((n) => (percent.get(n) ?? 0) > 0).length;
  const overall = available.length
    ? Math.round(available.reduce((sum, n) => sum + (percent.get(n) ?? 0), 0) / available.length)
    : 0;

  const next =
    COURSE.flatMap((w) => w.lessons).find((l) => l.available && (percent.get(l.number) ?? 0) < 100) ??
    COURSE.flatMap((w) => w.lessons).find((l) => l.available);

  return (
    <main style={{ maxWidth: 1040, margin: "0 auto", padding: "3rem 1.25rem 5rem" }}>
      <section style={{ maxWidth: "62ch" }}>
        <p className="learn-kicker">Beginner course · 기초 과정</p>
        <h1 style={{ fontSize: "2.25rem", lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 0.75rem", fontWeight: 650 }}>
          OPIc English from the first sentence
        </h1>
        <p style={{ color: "var(--text-secondary)", margin: "0 0 0.5rem", fontSize: "1.0625rem" }}>
          36 lessons over 12 weeks. Each lesson has five parts: learn the patterns (A), say
          Korean sentences in English (B), listen and answer questions (C), answer OPIc
          questions (D), and fix common mistakes (E).
        </p>
        <p style={{ color: "var(--text-secondary)", margin: "0 0 1.75rem" }}>
          매 수업은 패턴 학습, 순간 영작, 듣기와 회화, 오픽 답변, 오류 교정으로 이루어져
          있어요. 소리 내어 말하고, 틀리면 다시 말하면서 익혀 보세요.
        </p>
        {started > 0 && (
          <div className="card" style={{ padding: "1rem 1.25rem", margin: "0 0 1.5rem" }}>
            <p style={{ margin: "0 0 0.5rem", fontWeight: 650 }}>
              Your progress · <span lang="ko">나의 진도</span>
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span
                className="learn-bar"
                style={{ flex: 1, maxWidth: 320 }}
                role="img"
                aria-label={`${overall}% of the available lessons' core exercises done`}
              >
                <span style={{ width: `${overall}%` }} />
              </span>
              <span className="mono" style={{ fontWeight: 650 }}>{overall}%</span>
            </div>
            <p style={{ margin: "0.5rem 0 0", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
              {completed} of {available.length} lessons completed · {started} started ·{" "}
              <span lang="ko">
                {available.length}개 수업 중 {completed}개 완료, {started}개 시작
              </span>
            </p>
          </div>
        )}
      </section>

      {next && (
        <section style={{ marginTop: "0.25rem", maxWidth: 820 }}>
          <CourseStart
            sessionId={user.sessionId}
            href={`/learn/${next.number}`}
            label={
              (percent.get(next.number) ?? 0) > 0
                ? { en: `Continue lesson ${next.number}: ${next.title}`, ko: `${next.number}강 이어서 하기` }
                : started > 0
                  ? { en: `Start lesson ${next.number}: ${next.title}`, ko: `${next.number}강 시작하기` }
                  : { en: `Start the course: lesson ${next.number}`, ko: "과정 시작하기" }
            }
          />
        </section>
      )}

      <section style={{ marginTop: "3rem", display: "grid", gap: "1rem" }}>
        {COURSE.map((week) => (
          <div key={week.week} className="card" style={{ padding: "1rem 1.25rem" }}>
            <h2 style={{ fontSize: "0.8125rem", margin: "0 0 0.75rem", color: "var(--text-muted)", fontWeight: 650, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Week {week.week}
            </h2>
            <ol className="learn-lessons">
              {week.lessons.map((l) => {
                const pct = percent.get(l.number);
                return (
                  <li key={l.number}>
                    {l.available ? (
                      <Link href={`/learn/${l.number}`} className="learn-lesson">
                        <span className="learn-lesson-no">{String(l.number).padStart(2, "0")}</span>
                        <span style={{ flex: 1 }}>{l.title}</span>
                        <span className="learn-pct" aria-label={`${pct ?? 0}% of core exercises done`}>
                          <span className="learn-bar"><span style={{ width: `${pct ?? 0}%` }} /></span>
                          {pct ?? 0}%
                        </span>
                      </Link>
                    ) : (
                      <span className="learn-lesson learn-lesson-locked">
                        <span className="learn-lesson-no">{String(l.number).padStart(2, "0")}</span>
                        <span style={{ flex: 1 }}>{l.title}</span>
                        <span className="learn-soon">Coming soon</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </section>

      <p style={{ marginTop: "2rem", fontSize: "0.8125rem", color: "var(--text-muted)", maxWidth: "62ch" }}>
        Practice questions are original OPIc-style exercises, not official exam items. A true
        beginner may need more time than the course plan, and no particular rating is promised.
      </p>
    </main>
  );
}
