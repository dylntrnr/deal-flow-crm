import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { contacts, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = request.nextUrl;
  const stage = searchParams.get("stage") || undefined;
  const sector = searchParams.get("sector") || undefined;
  const search = searchParams.get("search") || undefined;
  const archived = searchParams.get("archived") === "true";

  const conditions = [];
  if (stage) conditions.push(eq(deals.stage, stage));
  if (sector) conditions.push(eq(deals.sector, sector));
  if (!archived) conditions.push(eq(deals.archived, false));
  const whereClause = conditions.length ? and(...conditions) : undefined;
  const dealRows = await db
    .select()
    .from(deals)
    .where(whereClause)
    .orderBy(desc(deals.lastActivity));

  const dealIds = dealRows.map((deal) => deal.id);
  const contactRows = dealIds.length
    ? await db
        .select()
        .from(contacts)
        .where(inArray(contacts.dealId, dealIds))
    : [];

  const contactMap = new Map<string, string>();
  for (const contact of contactRows) {
    if (!contactMap.has(contact.dealId) || contact.isPrimary) {
      contactMap.set(contact.dealId, contact.name);
    }
  }

  const searchLower = search?.toLowerCase();
  const result = dealRows
    .filter((deal) => {
      if (!searchLower) return true;
      const contactName = contactMap.get(deal.id);
      return (
        deal.name.toLowerCase().includes(searchLower) ||
        (deal.description?.toLowerCase().includes(searchLower) ?? false) ||
        (contactName ? contactName.toLowerCase().includes(searchLower) : false)
      );
    })
    .map((deal) => ({
      ...deal,
      primaryContact: contactMap.get(deal.id) ?? null,
    }));

  return NextResponse.json({ deals: result });
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const now = new Date();

  const [created] = await db
    .insert(deals)
    .values({
      name: body.name,
      stage: body.stage,
      sector: body.sector,
      description: body.description,
      website: body.website,
      linkedinUrl: body.linkedinUrl,
      foundedYear: body.foundedYear ?? null,
      hqCity: body.hqCity,
      hqState: body.hqState,
      teamSizeEst: body.teamSizeEst ?? null,
      arrEst: body.arrEst,
      raiseAmount: body.raiseAmount,
      raiseType: body.raiseType,
      leadSource: body.leadSource,
      score: body.score ?? null,
      decision: body.decision,
      updatedAt: now,
      lastActivity: now,
      archived: false,
      ddChecklist: body.ddChecklist ?? {},
    })
    .returning();

  if (body.primaryContact?.name) {
    await db.insert(contacts).values({
      dealId: created.id,
      name: body.primaryContact.name,
      title: body.primaryContact.title,
      email: body.primaryContact.email,
      linkedinUrl: body.primaryContact.linkedinUrl,
      isPrimary: true,
    });
  }

  return NextResponse.json({ deal: created });
}
