"use client";

import { useEffect, useMemo, useState } from "react";
import { DndContext, DragEndEvent, closestCenter, useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { toast } from "sonner";
import { DealColumn } from "@/components/deals/DealColumn";
import type { Deal } from "@/lib/types";
import { STAGES } from "@/lib/constants";

type KanbanBoardProps = {
  deals: Deal[];
  primaryContacts: Record<string, string | null>;
};

function ColumnDroppable({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const { setNodeRef } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className="h-full">
      {children}
    </div>
  );
}

export function KanbanBoard({ deals, primaryContacts }: KanbanBoardProps) {
  const [items, setItems] = useState(deals);

  useEffect(() => {
    setItems(deals);
  }, [deals]);

  const grouped = useMemo(() => {
    const map: Record<string, Deal[]> = {};
    STAGES.forEach((stage) => {
      map[stage.value] = [];
    });
    items.forEach((deal) => {
      map[deal.stage] = map[deal.stage] || [];
      map[deal.stage].push(deal);
    });
    return map;
  }, [items]);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const dealId = active.id as string;
    const overId = String(over.id);
    const overStage = overId.startsWith("stage:")
      ? overId.replace("stage:", "")
      : items.find((deal) => deal.id === overId)?.stage;
    if (!overStage) return;
    const current = items.find((deal) => deal.id === dealId);
    if (!current || current.stage === overStage) return;

    setItems((prev) =>
      prev.map((deal) => (deal.id === dealId ? { ...deal, stage: overStage } : deal))
    );

    const res = await fetch(`/api/deals/${dealId}/stage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: overStage }),
    });

    if (!res.ok) {
      toast.error("Stage update failed");
      setItems((prev) =>
        prev.map((deal) => (deal.id === dealId ? { ...deal, stage: current.stage } : deal))
      );
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-6">
        {STAGES.map((stage) => (
          <ColumnDroppable key={stage.value} id={`stage:${stage.value}`}>
            <SortableContext
              items={grouped[stage.value].map((deal) => deal.id)}
              strategy={verticalListSortingStrategy}
            >
              <DealColumn
                stage={stage}
                deals={grouped[stage.value]}
                primaryContacts={primaryContacts}
              />
            </SortableContext>
          </ColumnDroppable>
        ))}
      </div>
    </DndContext>
  );
}
