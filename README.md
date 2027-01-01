# OPIc Mock Exam — Difficulty 6 of 6

A full-length OPIc mock exam that runs in the browser: a 40-minute countdown, 15 questions built
from a background survey, prompts read aloud and playable **exactly twice**, spoken answers
captured through the microphone, and a certified-rater-style evaluation that estimates an ACTFL
level from Novice Low through Advanced Low.

## What it does

| | |
|---|---|
| **Clock** | One global 40:00 countdown for the whole sitting. Auto-submits at zero. Counts down against an absolute deadline, so backgrounding the tab doesn't buy extra time. |
| **Questions** | 15 items at self-assessment level 6: self-introduction → three topic combos drawn from your survey → a three-part role play (ask → request → negotiate an alternative) → a closing abstract + hypothetical pair. Forward-only, as in the real exam. |
| **Prompt audio** | Read aloud with the browser's speech synthesizer, capped at two plays. The prompt text is hidden by default (the real exam is audio only); there's an accessibility toggle to show it. |
| **Answering** | `MediaRecorder` captures the audio while the Web Speech API shows a live transcript. Each answer is sent for Whisper transcription in the background as you move on. |
| **Grading** | `claude-opus-5` rates the sitting against five rubric criteria, assigns a level with a stated confidence, and returns per-answer feedback plus corrections quoted verbatim from your own speech. |
| **Metrics** | Speech rate, lexical variety, filler/hedge density, sentence complexity, connective use, and paragraph-length rate are computed locally from the transcripts and fed to the grader as hard anchors. |
| **Storage** | Every sitting persists to Postgres — transcripts, scores, and metrics — with a history view and a level-over-attempts trend. |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Prisma 7 + Postgres · Anthropic SDK · OpenAI
Whisper · Tailwind v4 (tokens only; components are hand-styled)

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | **Yes** | Postgres connection string. Results cannot be saved without it. |
| `ANTHROPIC_API_KEY` | **Yes** | The rubric evaluation and level estimate. [Get one](https://console.anthropic.com/settings/keys). |
| `OPENAI_API_KEY` | No | Whisper transcription. Without it the app falls back to the browser's live transcript. [Get one](https://platform.openai.com/api-keys). |
| `OPIC_GRADER_MODEL` | No | Overrides the grader model. Defaults to `claude-opus-5`. |

Copy `.env.example` to `.env` and fill it in.

## Running locally

```bash
npm install
cp .env.example .env     # then edit it
npm run db:push          # create the tables
npm run dev              # http://localhost:3000
```

Use **Chrome or Edge** for the live on-screen transcript — the Web Speech API is not available in
Firefox. Recording and Whisper transcription work in any browser that supports `MediaRecorder`.

## Deploying to Vercel

1. **Push to GitHub**, then import the repo at [vercel.com/new](https://vercel.com/new).
2. **Add a database.** In the Vercel dashboard: *Storage → Create Database → Neon*. Vercel injects
   `DATABASE_URL` automatically. (Any Postgres works — Supabase, RDS, self-hosted — just set
   `DATABASE_URL` yourself.)
3. **Add the remaining environment variables** under *Settings → Environment Variables*:
   `ANTHROPIC_API_KEY`, and `OPENAI_API_KEY` if you want Whisper.
4. **Create the tables** against the production database:
   ```bash
   vercel env pull .env.production.local
   DATABASE_URL="<the production URL>" npx prisma db push
   ```
5. **Deploy.** The `build` script runs `prisma generate` before `next build`, so no extra
   configuration is needed.

The grading route declares `maxDuration = 300`, which Vercel's Hobby plan allows. A full 15-answer
rubric pass typically takes 60–120 seconds.

## Notes and limitations

- **Audio is not stored.** Transcripts, scores, and metrics persist; the raw recordings are
  discarded after transcription. Keeping 15 audio blobs per sitting would exhaust a free-tier
  database quickly, and the grader only ever reads text. Add a blob store if you want replay.
- **Pronunciation is not scored.** The grader works from transcripts, so it is explicitly
  instructed not to judge accent, intonation, or pronunciation — and not to treat transcription
  punctuation or spelling as errors.
- **These are estimates.** The level is a mock result from a machine rater, not an official OPIc
  score. It is deliberately calibrated to be strict at the Intermediate High / Advanced Low
  boundary rather than flattering.
- **Grading degrades gracefully.** If the Claude call fails, the sitting is still saved with its
  transcripts and metrics, and the results page says what went wrong.
- `npm audit` reports advisories in `effect`, a transitive dependency of the **`prisma` CLI**.
  It is a `devDependency` and ships in no runtime bundle. `npm audit fix --force` would pull in
  Prisma 8, whose client API differs; the fix is to wait for a patched `@prisma/config`.

## Project layout

```
app/
  page.tsx               landing + environment setup check
  exam/                  the sitting (renders the client runner)
  results/[id]/          score report
  history/               past attempts + level trend
  api/transcribe/        Whisper, with a graceful empty-string fallback
  api/evaluate/          metrics → persist → grade → persist
  api/sessions/[id]/     fetch / delete one attempt
components/
  ExamRunner.tsx         survey → briefing → exam → submit orchestration
  useRecorder.ts         MediaRecorder + Web Speech, one mic stream reused
  QuestionAudio.tsx      speech synthesis with the two-play cap
  Timer.tsx              absolute-deadline countdown
  ResultsView.tsx        hero level, rubric meters, metric tiles, per-answer cards
  LevelTrend.tsx         level across attempts
lib/
  questions.ts           the level-6 question bank and form assembly
  survey.ts              background survey definition
  grader.ts              Claude rater: system prompt + JSON schema
  metrics.ts             local speech metrics
  opic.ts                the ACTFL scale, bands, rubric criteria
```

## Accounts and privacy

Examinees sign up with an email and password (hashed with scrypt, sessions in
an httpOnly cookie). Each attempt belongs to the account that sat it: a user
sees only their own results, statistics and progress chart. Each student chooses
an instructor at sign-up; that instructor sees the student's results under
`/admin`, and no other instructor can. The administrator (`ADMIN_EMAIL`) sees
every student, adds instructors at `/admin/instructors`, and manages accounts at
`/admin/accounts`. That page can show a student's password: a second copy is kept,
encrypted with `PASSWORD_VIEW_KEY`, and the sign-up page tells students so. The admin account is created on the first sign-in with
`ADMIN_EMAIL` + `ADMIN_PASSWORD`; set both in Vercel before deploying.
Attempts saved before accounts existed are visible to the administrator only.

`/reviews` is public, with a tab for each instructor. A signed-in student can post
reviews of any instructor (stars, study dates, review date, text) and edit or delete them; the
administrator can edit or delete any review; an edit is recorded in the database but not
shown. The administrator can also add a review a student sent in, with their consent;
it is labelled as added by the administrator. Names are masked (강*훈) for everyone except the administrator.

## The courses

Both courses have 12 weeks of 3 lessons, in the same five parts (patterns, translation, listening
and conversation, OPIc answers, mistakes), with a mock exam in lessons 32 and 35.

- **Novice Course** (`/learn`): from the first sentence. Data in `lib/learn/data`, generated from the
  Word curriculum by `scripts/import-curriculum.py`.
- **Intermediate Course** (`/learn/intermediate`): for students around IM1-IM2 aiming for IM3-IH. The
  same rules as the advanced course, with shorter sentences and marking against IM3-IH. Hand-written in
  `lib/learn/intermediate/lesson-NN.ts`; after editing, run `node scripts/check-course.mjs intermediate`.
  Its lessons are saved as 201-236.
- **Advanced Full Course** (`/learn/advanced`): for students around IM3-IH aiming for AL. No hints,
  audio-only questions, and marking against AL (`lib/learn/check.ts`). Hand-written in
  `lib/learn/advanced/lesson-NN.ts`; after editing, run `node scripts/check-course.mjs advanced`.
  Its lessons are shown as 1-36 but saved as 101-136 in `LearnProgress`, so the courses'
  progress stays apart.

## No repeated questions

Every question a user is given is recorded (`IssuedQuestion`). For each new
sitting, the bank in `lib/questions.ts` decides the form's shape, and Claude
(`OPIC_QUESTION_MODEL`, default `claude-opus-5-5`) writes a new variation of
every slot. Each draft is checked against that user's full history, both
lexically (`lib/novelty.ts`) and by a second Claude pass that catches
paraphrases. Repeats are rewritten, and a set containing one is never
handed out.

## Optional Korean-answer exam

`/exam/korean` is a separate practice test; the standard English exam at `/exam` is unchanged.
Everything else is the same (survey, never-repeated questions, English audio prompts, the 40-minute
clock), but the examinee answers each question aloud in Korean:

- Speech is transcribed as Korean (browser `ko-KR` recognition; Whisper with `language: "ko"`).
- On submit, `lib/translate.ts` has Claude translate every answer into English faithfully, adding,
  improving or cutting nothing. `OPIC_TRANSLATION_MODEL` overrides the model (default `claude-opus-5-5`).
- The standard grader then rates the English, told that it is a translation. It grades content,
  detail, organization and task completion, and ignores the speed and filler figures, which were
  measured on the translation.
- The report shows each Korean answer next to the English that was graded. Saved attempts carry
  `answerLanguage = "ko"`, and My results shows them on their own tab, so the progress chart never
  mixes the two exams.
