import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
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
  const [updated] = await db
    .update(deals)
    .set({
      stage: body.stage,
      updatedAt: now,
      lastActivity: now,
    })
    .where(eq(deals.id, id))
    .returning();

  return NextResponse.json({ deal: updated });
}
