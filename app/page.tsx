import Link from "next/link";
import { EXAM_QUESTION_COUNT } from "@/lib/questions";
import { getCurrentUser } from "@/lib/auth";
import { ReviewReminder } from "@/components/reviews/ReviewReminder";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getCurrentUser().catch(() => null);
  const checks = [
    {
      key: "DATABASE_URL",
      ok: Boolean(process.env.DATABASE_URL),
      why: "Required. Results are saved to Postgres; without it the exam cannot be submitted.",
    },
    {
      key: "ANTHROPIC_API_KEY",
      ok: Boolean(process.env.ANTHROPIC_API_KEY),
      why: "Required for the rubric evaluation and the estimated OPIc level.",
    },
    {
      key: "OPENAI_API_KEY",
      ok: Boolean(process.env.OPENAI_API_KEY),
      why: "Optional. Enables Whisper transcription; without it the browser's live transcript is used.",
      optional: true,
    },
  ];

  const blocking = checks.filter((c) => !c.ok && !c.optional);

  return (
    <main style={{ maxWidth: 1040, margin: "0 auto", padding: "3.5rem 1.25rem 5rem" }}>
      <ReviewReminder />
      <section style={{ maxWidth: "58ch" }}>
        <p
          style={{
            margin: "0 0 0.75rem",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--text-muted)",
            fontWeight: 650,
          }}
        >
          Self-assessment levels 1–6
        </p>
        <h1
          style={{
            fontSize: "2.5rem",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            margin: "0 0 1rem",
            fontWeight: 650,
          }}
        >
          A full-length OPIc mock exam at the difficulty you choose.
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", margin: "0 0 2rem" }}>
          Pick a difficulty from 1 to 6 after hearing a sample question at each level, then pick
          again before question 7, as in the real exam. Forty minutes on the clock,{" "}
          {EXAM_QUESTION_COUNT} questions built from your background survey, two plays per prompt, and spoken answers captured through your microphone. When
          the clock stops, every answer is transcribed and rated against the ACTFL criteria for an
          estimated level from Novice Low through Advanced Low.
        </p>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {user ? (
            <>
              <Link href="/exam" className="btn btn-primary" style={{ padding: "0.7rem 1.4rem" }}>
                OPIc Mock Exam (ENG)
              </Link>
              <Link href="/exam/korean" className="btn btn-secondary" style={{ padding: "0.7rem 1.4rem" }}>
                OPIc Mock Exam (KOR)
              </Link>
              <Link href="/learn" className="btn btn-secondary" style={{ padding: "0.7rem 1.4rem" }}>
                OPIc English Novice Course
              </Link>
              <Link href="/learn/intermediate" className="btn btn-secondary" style={{ padding: "0.7rem 1.4rem" }}>
                OPIc English Intermediate Course
              </Link>
              <Link href="/learn/advanced" className="btn btn-secondary" style={{ padding: "0.7rem 1.4rem" }}>
                OPIc English Advanced Full Course
              </Link>
              <Link href="/history" className="btn btn-secondary" style={{ padding: "0.7rem 1.4rem" }}>
                {user.role === "admin" ? "View all results" : "View my results"}
              </Link>
            </>
          ) : (
            <>
              <Link href="/signup?next=%2Fexam" className="btn btn-primary" style={{ padding: "0.7rem 1.4rem" }}>
                Sign up and start
              </Link>
              <Link href="/login" className="btn btn-secondary" style={{ padding: "0.7rem 1.4rem" }}>
                Sign in
              </Link>
            </>
          )}
        </div>
      </section>

      {blocking.length > 0 && (
        <section
          className="card"
          style={{
            marginTop: "2.5rem",
            padding: "1.25rem 1.5rem",
            borderColor: "var(--critical)",
          }}
        >
          <h2 style={{ fontSize: "0.9375rem", margin: "0 0 0.5rem", color: "var(--critical)" }}>
            Setup incomplete
          </h2>
          <p style={{ margin: "0 0 0.875rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
            The exam will run, but submitting it will fail until these environment variables are
            set. See <code>.env.example</code> and the README.
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "0.875rem" }}>
            {blocking.map((c) => (
              <li key={c.key} style={{ marginBottom: "0.35rem" }}>
                <code style={{ fontWeight: 650 }}>{c.key}</code> — {c.why}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        style={{
          marginTop: "3.5rem",
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
        }}
      >
        {[
          {
            title: "Built like the real form",
            body: "Self-introduction, three topic combos drawn from your survey, a three-part role play, and a closing abstract pair — the shape a real OPIc form takes, pitched at the level you choose.",
          },
          {
            title: "Two plays, then it's gone",
            body: "Each prompt is read aloud and can be heard exactly twice. The text stays hidden unless you turn it on, as in the real audio-only exam.",
          },
          {
            title: "Graded on what you said",
            body: "Five rubric criteria, a level estimate with a stated confidence, per-answer corrections quoted from your own speech, and the measurable numbers behind them.",
          },
          {
            title: "Optional: answer in Korean",
            body: "A separate practice exam with the same English questions, answered in Korean. Your answers are translated into English and graded on what you said, with the translation shown as a model to study.",
          },
          {
            title: "New to English? Start with the OPIc English Novice Course",
            body: "A 36-lesson course for complete beginners, with Korean explanations: sentence patterns, speaking drills, listening, OPIc-style answers, and common mistakes, each answer checked as you speak. Sign up to open it.",
          },
          {
            title: "Ready for longer answers? Take the Intermediate Course",
            body: "36 lessons over 12 weeks in the same format, for students around IM1 to IM2 who want IM3 or IH: joining sentences, telling a story, comparing, solving problems in role plays and giving reasons. Includes two 15-question mock exams.",
          },
          {
            title: "Aiming for AL? Take the Advanced Full Course",
            body: "36 harder lessons over 12 weeks in the same format, for students around IM3 to IH: paragraph-length answers, narration in every time frame, comparisons, role plays and opinions, marked against AL. Includes two 15-question mock exams.",
          },
          {
            title: "Every sitting saved, privately",
            body: "Transcripts, scores, and speech metrics are saved to your account so you can compare attempts and watch the level move. Only you can see them.",
          },
        ].map((f) => (
          <article key={f.title} className="card" style={{ padding: "1.25rem 1.375rem" }}>
            <h2 style={{ fontSize: "0.9375rem", margin: "0 0 0.5rem", fontWeight: 650 }}>
              {f.title}
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: "0.875rem",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}
            >
              {f.body}
            </p>
          </article>
        ))}
      </section>

      <section style={{ marginTop: "3.5rem", maxWidth: "62ch" }}>
        <h2 style={{ fontSize: "1.125rem", margin: "0 0 1rem", fontWeight: 650 }}>
          What level 6 actually demands
        </h2>
        <p style={{ color: "var(--text-secondary)", margin: "0 0 1rem" }}>
          At this difficulty the interviewer stops asking what you like and starts asking you to
          narrate, compare, and defend. Expect to be asked how something has changed over twenty
          years, to talk your way out of a cancelled booking, and to argue a position on an
          abstract social question — all in paragraphs, not sentences.
        </p>
        <p style={{ color: "var(--text-secondary)", margin: 0 }}>
          The grader weighs those closing items heavily, because that is where the line between
          Intermediate High and Advanced Low is actually drawn. Strong descriptions followed by a
          collapse on the abstract pair will be scored as Intermediate High, and the report will
          tell you so.
        </p>
      </section>
    </main>
  );
}
