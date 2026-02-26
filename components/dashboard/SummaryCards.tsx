"use client";

import { Card, CardContent } from "@/components/ui/card";

export function SummaryCards({
  totalDeals,
  activeDeals,
  dealsThisMonth,
  totalCommitted,
}: {
  totalDeals: number;
  activeDeals: number;
  dealsThisMonth: number;
  totalCommitted: number;
}) {
  const cards = [
    { label: "Total deals", value: totalDeals },
    { label: "Active deals", value: activeDeals },
    { label: "Deals this month", value: dealsThisMonth },
    { label: "Committed capital", value: `$${Math.round(totalCommitted / 1000).toLocaleString()}k` },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="border-white/10 bg-white/5 text-white">
          <CardContent className="p-4">
            <div className="text-xs text-gray-400">{card.label}</div>
            <div className="text-2xl font-semibold">{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
