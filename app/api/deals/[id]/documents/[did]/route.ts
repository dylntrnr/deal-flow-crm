import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { dealDocuments, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; did: string }> }
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, did } = await params;
  await db.delete(dealDocuments).where(eq(dealDocuments.id, did));
  await db
    .update(deals)
    .set({ lastActivity: new Date(), updatedAt: new Date() })
    .where(eq(deals.id, id));

  return NextResponse.json({ ok: true });
}
