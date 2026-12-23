import { ExamRunner } from "@/components/ExamRunner";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "OPIc Mock Exam — in progress",
};

export default async function ExamPage() {
  const user = await requireUser("/exam");
  return <ExamRunner studentName={user.name ?? ""} />;
}
