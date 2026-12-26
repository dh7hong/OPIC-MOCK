import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { canDelete, canView, getCurrentUser } from "@/lib/auth";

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
    include: { answers: { orderBy: { index: "asc" } }, user: { select: { id: true, instructorId: true } } },
  });
  if (!session || !canView(user, session.user)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const { user: _owner, ...body } = session;
  return NextResponse.json(body);
}

export async function DELETE(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const { id } = await ctx.params;
  const row = await prisma.examSession.findUnique({ where: { id }, select: { userId: true } });
  if (!row || !canDelete(user, row.userId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  // Answers cascade via the relation's onDelete.
  await prisma.examSession.delete({ where: { id } });
  return NextResponse.json({ deleted: id });
}
