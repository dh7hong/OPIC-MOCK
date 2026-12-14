import { redirect } from "next/navigation";

import { AuthForm } from "@/components/AuthForm";
import { getCurrentUser, safeNext } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in — OPIc Mock" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const destination = safeNext(next);
  if (await getCurrentUser()) redirect(destination);
  return <AuthForm mode="login" next={destination} />;
}
