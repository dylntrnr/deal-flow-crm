import { NextRequest, NextResponse } from "next/server";
import { inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { contacts, deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

function escapeCsv(value: string | null | undefined) {
  if (value === null || value === undefined) return "";
  if (value.includes(",") || value.includes("\"") || value.includes("\n")) {
    return `"${value.replace(/"/g, "\"\"")}"`;
  }
  return value;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dealRows = await db.select().from(deals);
  const dealIds = dealRows.map((deal) => deal.id);
  const contactRows = dealIds.length
    ? await db.select().from(contacts).where(inArray(contacts.dealId, dealIds))
    : [];
  const contactMap = new Map<string, string>();
  for (const contact of contactRows) {
    if (!contactMap.has(contact.dealId) || contact.isPrimary) {
      contactMap.set(contact.dealId, contact.name);
    }
  }

  const headers = [
    "name",
    "website",
    "sector",
    "stage",
    "description",
    "raise_amount",
    "raise_type",
    "score",
    "lead_source",
    "primary_contact",
  ];

  const rows = dealRows.map((deal) =>
    [
      deal.name,
      deal.website,
      deal.sector,
      deal.stage,
      deal.description,
      deal.raiseAmount,
      deal.raiseType,
      deal.score?.toString() ?? "",
      deal.leadSource,
      contactMap.get(deal.id) ?? "",
    ]
      .map(escapeCsv)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=deals.csv",
    },
  });
}
