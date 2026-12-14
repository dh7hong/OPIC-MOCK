import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { canView, getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

/**
 * Both handlers answer 404 rather than 403 for someone else's attempt, so an
 * id cannot be used to probe which attempts exist.
 */
export async function GET(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const { id } = await ctx.params;
  const session = await prisma.examSession.findUnique({
    where: { id },
    include: { answers: { orderBy: { index: "asc" } } },
  });
  if (!session || !canView(user, session.userId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(session);
}

export async function DELETE(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const { id } = await ctx.params;
  const row = await prisma.examSession.findUnique({ where: { id }, select: { userId: true } });
  if (!row || !canView(user, row.userId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  // Answers cascade via the relation's onDelete.
  await prisma.examSession.delete({ where: { id } });
  return NextResponse.json({ deleted: id });
}
