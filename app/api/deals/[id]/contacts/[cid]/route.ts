import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { contacts, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; cid: string }> }
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, cid } = await params;
  await db.delete(contacts).where(eq(contacts.id, cid));
  await db
    .update(deals)
    .set({ lastActivity: new Date(), updatedAt: new Date() })
    .where(eq(deals.id, id));
  return NextResponse.json({ ok: true });
}
