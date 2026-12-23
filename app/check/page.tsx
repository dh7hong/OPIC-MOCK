import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { requireUser } from "@/lib/auth";
import { SignInCheck } from "@/components/SignInCheck";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Speaker and microphone check — OPIc Mock",
};

/** Shown once after signing in: the only speaker and microphone check. */
export default async function CheckPage() {
  const user = await requireUser("/check");
  // The profile page comes first until the student name is filled in.
  if (!user.name?.trim()) redirect("/profile");
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 1.25rem 4rem" }}>
      <SignInCheck />
    </main>
  );
}
