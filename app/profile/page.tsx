import type { Metadata } from "next";

import { requireUser } from "@/lib/auth";
import { ProfileForm } from "@/components/ProfileForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Profile — OPIc Mock" };

/** The student name and email. Filled in once before the first sign-in check. */
export default async function ProfilePage() {
  const user = await requireUser("/profile");
  const firstTime = !user.name?.trim();
  return <ProfileForm email={user.email} name={user.name ?? ""} firstTime={firstTime} />;
}
