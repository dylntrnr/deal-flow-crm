import Link from "next/link";
import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
import { getPrimaryContacts } from "@/lib/db/queries";
import { DealTable } from "@/components/deals/DealTable";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function DealsPage() {
  const dealRows = await db.select().from(deals);
  const primaryContacts = await getPrimaryContacts(dealRows.map((deal) => deal.id));
  const contactMap: Record<string, string | null> = {};
  primaryContacts.forEach((value, key) => {
    contactMap[key] = value;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">All Deals</h1>
          <p className="text-sm text-gray-400">Sortable list view of the pipeline.</p>
        </div>
        <Button asChild className="bg-indigo-500 hover:bg-indigo-600">
          <Link href="/api/export/csv">Export CSV</Link>
        </Button>
      </div>
      <DealTable deals={dealRows} primaryContacts={contactMap} />
    </div>
  );
}
