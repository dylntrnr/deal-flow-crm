import { and, desc, eq, inArray, or, ilike } from "drizzle-orm";
import { db } from "@/lib/db";
import { contacts, dealDocuments, dealEmails, dealNotes, deals } from "@/lib/db/schema";

export async function listDeals(options?: {
  stage?: string;
  sector?: string;
  search?: string;
  includeArchived?: boolean;
}) {
  const conditions = [];
  if (options?.stage) conditions.push(eq(deals.stage, options.stage));
  if (options?.sector) conditions.push(eq(deals.sector, options.sector));
  if (!options?.includeArchived) conditions.push(eq(deals.archived, false));

  if (options?.search) {
    const term = `%${options.search}%`;
    conditions.push(
      or(ilike(deals.name, term), ilike(deals.description, term))
    );
  }

  const whereClause = conditions.length ? and(...conditions) : undefined;
  return db.select().from(deals).where(whereClause).orderBy(desc(deals.lastActivity));
}

export async function getPrimaryContacts(dealIds: string[]) {
  if (!dealIds.length) return new Map<string, string>();
  const rows = await db
    .select()
    .from(contacts)
    .where(inArray(contacts.dealId, dealIds));
  const map = new Map<string, string>();
  for (const row of rows) {
    if (!map.has(row.dealId) || row.isPrimary) {
      map.set(row.dealId, row.name);
    }
  }
  return map;
}

export async function getDealDetail(id: string) {
  const deal = await db.select().from(deals).where(eq(deals.id, id)).limit(1);
  if (!deal.length) return null;
  const [contactsRows, notesRows, docsRows, emailsRows] = await Promise.all([
    db.select().from(contacts).where(eq(contacts.dealId, id)),
    db.select().from(dealNotes).where(eq(dealNotes.dealId, id)).orderBy(desc(dealNotes.createdAt)),
    db.select().from(dealDocuments).where(eq(dealDocuments.dealId, id)),
    db.select().from(dealEmails).where(eq(dealEmails.dealId, id)).orderBy(desc(dealEmails.receivedAt)),
  ]);

  return {
    deal: deal[0],
    contacts: contactsRows,
    notes: notesRows,
    documents: docsRows,
    emails: emailsRows,
  };
}
