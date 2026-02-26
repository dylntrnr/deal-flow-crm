import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { dealNotes, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; nid: string }> }
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const now = new Date();
  const { id, nid } = await params;
  const [updated] = await db
    .update(dealNotes)
    .set({
      content: body.content,
      noteType: body.noteType,
      updatedAt: now,
    })
    .where(eq(dealNotes.id, nid))
    .returning();

  await db
    .update(deals)
    .set({ lastActivity: now, updatedAt: now })
    .where(eq(deals.id, id));

  return NextResponse.json({ note: updated });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; nid: string }> }
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, nid } = await params;
  await db.delete(dealNotes).where(eq(dealNotes.id, nid));
  await db
    .update(deals)
    .set({ lastActivity: new Date(), updatedAt: new Date() })
    .where(eq(deals.id, id));
  return NextResponse.json({ ok: true });
}
