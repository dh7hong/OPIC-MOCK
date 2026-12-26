import "server-only";

import { prisma } from "@/lib/prisma";

/** Everyone a student can choose at sign-up: the administrator first, then instructors as added. */
export async function listInstructors(): Promise<{ id: string; name: string; flag: string | null }[]> {
  if (!process.env.DATABASE_URL) return [];
  const rows = await prisma.user.findMany({
    where: { role: { in: ["instructor", "admin"] } },
    orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    select: { id: true, name: true, flag: true },
  });
  return rows.map((r) => ({ id: r.id, name: r.name?.trim() || "Instructor", flag: r.flag }));
}
