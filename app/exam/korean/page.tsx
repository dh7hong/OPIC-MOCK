import { ExamRunner } from "@/components/ExamRunner";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "OPIc Mock Exam — Korean answers",
};

/** The optional exam: English questions, answered in Korean, graded in translation. */
export default async function KoreanExamPage() {
  const user = await requireUser("/exam/korean");
  return <ExamRunner answerLanguage="ko" studentName={user.name ?? ""} />;
}
