import type { Metadata } from "next";

import { requireUser } from "@/lib/auth";
import { SignInCheck } from "@/components/SignInCheck";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Speaker and microphone check — OPIc Mock",
};

/** Shown once after signing in: the only speaker and microphone check. */
export default async function CheckPage() {
  await requireUser("/check");
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 1.25rem 4rem" }}>
      <SignInCheck />
    </main>
  );
}
