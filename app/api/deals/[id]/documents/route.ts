import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { dealDocuments, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { id } = await params;
  const [created] = await db
    .insert(dealDocuments)
    .values({
      dealId: id,
      title: body.title,
      url: body.url,
      docType: body.docType,
    })
    .returning();

  await db
    .update(deals)
    .set({ lastActivity: new Date(), updatedAt: new Date() })
    .where(eq(deals.id, id));

  return NextResponse.json({ document: created });
}
