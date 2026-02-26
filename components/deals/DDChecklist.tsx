"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { DD_CHECKLIST_ITEMS } from "@/lib/constants";

export function DDChecklist({
  dealId,
  checklist,
  onChanged,
}: {
  dealId: string;
  checklist: Record<string, boolean> | null;
  onChanged?: () => void;
}) {
  const [state, setState] = useState<Record<string, boolean>>(checklist || {});

  const toggle = async (item: string) => {
    const next = { ...state, [item]: !state[item] };
    setState(next);
    const res = await fetch(`/api/deals/${dealId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ddChecklist: next }),
    });
    if (!res.ok) {
      toast.error("Failed to update checklist");
      return;
    }
    onChanged?.();
  };

  return (
    <div className="space-y-3">
      {DD_CHECKLIST_ITEMS.map((item) => (
        <label key={item} className="flex items-center gap-3 text-sm text-gray-200">
          <Checkbox checked={!!state[item]} onCheckedChange={() => toggle(item)} />
          {item}
        </label>
      ))}
    </div>
  );
}
