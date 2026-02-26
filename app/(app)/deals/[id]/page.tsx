import { getDealDetail } from "@/lib/db/queries";
import { DealDetail } from "@/components/deals/DealDetail";

export const dynamic = "force-dynamic";

export default async function DealDetailPage({ params }: { params: { id: string } }) {
  const detail = await getDealDetail(params.id);
  if (!detail) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-gray-300">
        Deal not found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DealDetail initial={detail} />
    </div>
  );
}
