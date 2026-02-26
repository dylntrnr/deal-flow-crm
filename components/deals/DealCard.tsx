"use client";

import Link from "next/link";
import { CalendarClock, FileText, Plus } from "lucide-react";
import { differenceInDays } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, scoreTone } from "@/lib/utils";
import { SECTOR_COLORS } from "@/lib/constants";
import type { Deal } from "@/lib/types";

type DealCardProps = {
  deal: Deal;
  primaryContact?: string | null;
};

export function DealCard({ deal, primaryContact }: DealCardProps) {
  const lastActivity = deal.lastActivity ? new Date(deal.lastActivity) : null;
  const daysInStage = lastActivity ? differenceInDays(new Date(), lastActivity) : 0;
  const stale = daysInStage > 21;

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-white shadow-sm transition hover:border-white/20">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">{deal.name}</div>
          {deal.sector && (
            <Badge
              variant="outline"
              className={cn("mt-2 border text-[11px]", SECTOR_COLORS[deal.sector] ?? SECTOR_COLORS.other)}
            >
              {deal.sector}
            </Badge>
          )}
        </div>
        <Badge className={cn("text-[11px]", scoreTone(deal.score ?? 0))}>
          {deal.score ?? 0}
        </Badge>
      </div>

      <div className="mt-3 text-xs text-gray-300">
        <div>{deal.raiseAmount || "—"} {deal.raiseType ? `• ${deal.raiseType}` : ""}</div>
        <div className="mt-1 flex items-center gap-1">
          <CalendarClock className="h-3 w-3 text-gray-500" />
          <span className={cn(stale ? "text-red-400" : "text-gray-400")}>
            {daysInStage} days in stage
          </span>
        </div>
        {primaryContact && (
          <div className="mt-1 text-gray-400">Primary: {primaryContact}</div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <Plus className="h-4 w-4" />
        </Button>
        <Link href={`/deals/${deal.id}`} className="inline-flex items-center gap-1 text-xs text-indigo-300">
          <FileText className="h-3 w-3" />
          Open deal
        </Link>
      </div>
    </div>
  );
}
