import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
import { getPrimaryContacts } from "@/lib/db/queries";
import { PipelineView } from "@/components/pipeline/PipelineView";

export const dynamic = "force-dynamic";

export default async function PipelinePage() {
  const dealRows = await db.select().from(deals);
  const primaryContacts = await getPrimaryContacts(dealRows.map((deal) => deal.id));
  const contactMap: Record<string, string | null> = {};
  primaryContacts.forEach((value, key) => {
    contactMap[key] = value;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pipeline</h1>
        <p className="text-sm text-gray-400">
          Drag deals across stages to keep momentum visible.
        </p>
      </div>
      <PipelineView deals={dealRows} primaryContacts={contactMap} />
    </div>
  );
}
