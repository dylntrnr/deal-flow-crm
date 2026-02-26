import { DealForm } from "@/components/deals/DealForm";

export default function NewDealPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">New Deal</h1>
        <p className="text-sm text-gray-400">Capture a new inbound opportunity.</p>
      </div>
      <DealForm />
    </div>
  );
}
