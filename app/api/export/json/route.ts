import { NextRequest, NextResponse } from "next/server";
import { inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { contacts, dealDocuments, dealEmails, dealNotes, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dealRows = await db.select().from(deals);
  const dealIds = dealRows.map((deal) => deal.id);
  const [contactRows, noteRows, docRows, emailRows] = await Promise.all([
    dealIds.length ? db.select().from(contacts).where(inArray(contacts.dealId, dealIds)) : [],
    dealIds.length ? db.select().from(dealNotes).where(inArray(dealNotes.dealId, dealIds)) : [],
    dealIds.length ? db.select().from(dealDocuments).where(inArray(dealDocuments.dealId, dealIds)) : [],
    dealIds.length ? db.select().from(dealEmails).where(inArray(dealEmails.dealId, dealIds)) : [],
  ]);

  return NextResponse.json({
    deals: dealRows,
    contacts: contactRows,
    notes: noteRows,
    documents: docRows,
    emails: emailRows,
  });
}
