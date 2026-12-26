import { redirect } from "next/navigation";

import { AuthForm } from "@/components/AuthForm";
import { getCurrentUser, safeNext } from "@/lib/auth";
import { listInstructors } from "@/lib/instructors";

export const dynamic = "force-dynamic";
export const metadata = { title: "Create an account — OPIc Mock" };

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const destination = safeNext(next, "/exam");
  if (await getCurrentUser()) redirect("/");
  const instructors = await listInstructors().catch(() => []);
  return <AuthForm mode="signup" next={destination} instructors={instructors} />;
}
