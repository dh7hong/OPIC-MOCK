import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const session = await prisma.examSession.findUnique({
    where: { id },
    include: { answers: { orderBy: { index: "asc" } } },
  });
  if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(session);
}

export async function DELETE(_request: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  try {
    // Answers cascade via the relation's onDelete.
    await prisma.examSession.delete({ where: { id } });
    return NextResponse.json({ deleted: id });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
