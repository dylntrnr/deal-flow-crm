import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { dealNotes, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const now = new Date();
  const { id } = await params;
  const [created] = await db
    .insert(dealNotes)
    .values({
      dealId: id,
      content: body.content,
      noteType: body.noteType ?? "general",
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  await db
    .update(deals)
    .set({ lastActivity: now, updatedAt: now })
    .where(eq(deals.id, id));

  return NextResponse.json({ note: created });
}
