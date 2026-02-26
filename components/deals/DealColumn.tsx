"use client";

import { useMemo, useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { DealCard } from "@/components/deals/DealCard";
import { DealForm } from "@/components/deals/DealForm";
import { cn, parseRaiseAmount } from "@/lib/utils";
import type { Deal } from "@/lib/types";

type DealColumnProps = {
  stage: { label: string; value: string; slug: string; accent: string };
  deals: Deal[];
  primaryContacts: Record<string, string | null>;
  onCreated?: () => void;
};

export function DealColumn({ stage, deals, primaryContacts, onCreated }: DealColumnProps) {
  const [open, setOpen] = useState(false);
  const totalRaise = useMemo(
    () => deals.reduce((sum, deal) => sum + parseRaiseAmount(deal.raiseAmount), 0),
    [deals]
  );

  return (
    <div
      id={`stage-${stage.slug}`}
      className={cn("w-[280px] shrink-0 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4", stage.accent)}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">{stage.label}</div>
          <div className="text-xs text-gray-400">
            {deals.length} deals • ${Math.round(totalRaise / 1000).toLocaleString()}k
          </div>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="text-gray-300">
              Add
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-zinc-950 border-white/10 text-white">
            <SheetHeader>
              <SheetTitle>New Deal</SheetTitle>
            </SheetHeader>
            <DealForm
              initialStage={stage.value}
              onSuccess={() => {
                setOpen(false);
                onCreated?.();
              }}
            />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex flex-col gap-3">
        {deals.length === 0 && (
          <div className="rounded-lg border border-dashed border-white/10 p-4 text-xs text-gray-500">
            No deals here yet.
          </div>
        )}
        {deals.map((deal) => (
          <SortableDealCard
            key={deal.id}
            deal={deal}
            primaryContact={primaryContacts[deal.id]}
          />
        ))}
      </div>
    </div>
  );
}

function SortableDealCard({
  deal,
  primaryContact,
}: {
  deal: Deal;
  primaryContact?: string | null;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: deal.id,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <DealCard deal={deal} primaryContact={primaryContact} />
    </div>
  );
}
