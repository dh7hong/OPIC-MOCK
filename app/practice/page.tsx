import type { Metadata } from "next";
import Link from "next/link";

import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LEVEL_NAMES, bandVarForLevel, isOpicLevel } from "@/lib/opic";
import { PRACTICE_TYPES } from "@/lib/practice";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Practice by question type — OPIc Mock" };

/** The question types to practise, each with this student's record on it. */
export default async function PracticeHome() {
  const user = await requireUser("/practice");

  const rows = process.env.DATABASE_URL
    ? await prisma.examSession
        .findMany({
          where: { userId: user.id, practiceType: { not: null } },
          orderBy: { createdAt: "asc" },
          select: { practiceType: true, overallScore: true, estimatedLevel: true, createdAt: true },
        })
        .catch(() => [])
    : [];

  const stats = new Map<string, { count: number; latest: (typeof rows)[number] | null; best: number | null }>();
  for (const r of rows) {
    const s = stats.get(r.practiceType!) ?? { count: 0, latest: null, best: null };
    s.count += 1;
    if (r.overallScore !== null) {
      s.latest = r;
      s.best = s.best === null ? r.overallScore : Math.max(s.best, r.overallScore);
    }
    stats.set(r.practiceType!, s);
  }

  return (
    <main style={{ maxWidth: 1040, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 650, margin: "0 0 0.35rem" }}>Practice by question type</h1>
      <p style={{ margin: "0 0 0.35rem", color: "var(--text-secondary)", maxWidth: "66ch" }}>
        Pick one OPIc question type and answer five new questions of that type, with the real
        exam&apos;s rules: audio prompts played at most twice, no going back, and a clock. Your
        answers are graded the way an OPIc rater grades that type.
      </p>
      <p style={{ margin: "0 0 1.75rem", color: "var(--text-secondary)", maxWidth: "66ch", wordBreak: "keep-all" }}>
        유형을 하나 골라 새 문제 다섯 개를 실제 시험처럼 풀어 보세요. 유형별로 등급과 점수를 받아요.
      </p>

      <div className="practice-grid">
        {PRACTICE_TYPES.map((p) => {
          const s = stats.get(p.slug);
          const level = s?.latest && isOpicLevel(s.latest.estimatedLevel) ? s.latest.estimatedLevel : null;
          return (
            <Link key={p.slug} href={`/practice/${p.slug}`} className="card practice-card">
              <span className="practice-card-title">{p.label}</span>
              <span className="practice-card-ko">{p.labelKo}</span>
              <p className="practice-card-blurb">{p.blurbKo}</p>
              {s ? (
                <div className="practice-card-stats">
                  <span>Practices</span>
                  <strong className="mono">{s.count}</strong>
                  {level && (
                    <>
                      <span>Latest</span>
                      <span>
                        <strong className="mono">{level}</strong>{" "}
                        <span className="hide-narrow" style={{ color: "var(--text-muted)" }}>{LEVEL_NAMES[level]}</span>
                        <span
                          aria-hidden
                          style={{
                            display: "inline-block",
                            width: 8,
                            height: 8,
                            marginLeft: "0.4rem",
                            borderRadius: 2,
                            background: bandVarForLevel(level),
                          }}
                        />
                      </span>
                    </>
                  )}
                  {s.best !== null && (
                    <>
                      <span>Best</span>
                      <span>
                        <strong className="mono">{s.best.toFixed(1)}</strong> / 5
                      </span>
                    </>
                  )}
                </div>
              ) : (
                <div className="practice-card-empty">Not practised yet</div>
              )}
              <span className="btn btn-primary practice-card-start">Start 5 questions</span>
            </Link>
          );
        })}
      </div>

      <p style={{ marginTop: "1.5rem", fontSize: "0.875rem" }}>
        <Link href="/history?mode=practice" style={{ color: "var(--seq-550)", fontWeight: 600 }}>
          View practice results →
        </Link>
      </p>
    </main>
  );
}
