import { NextRequest, NextResponse } from "next/server";
import { endOfMonth, format, startOfMonth, subMonths, differenceInDays } from "date-fns";
import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";
import { parseRaiseAmount } from "@/lib/utils";

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dealRows = await db.select().from(deals);
  const now = new Date();

  const totalDeals = dealRows.length;
  const activeDeals = dealRows.filter(
    (deal) => deal.stage !== "Closed Won" && deal.stage !== "Closed Lost"
  ).length;

  const thisMonthStart = startOfMonth(now);
  const thisMonthEnd = endOfMonth(now);
  const dealsThisMonth = dealRows.filter((deal) => {
    if (!deal.createdAt) return false;
    return deal.createdAt >= thisMonthStart && deal.createdAt <= thisMonthEnd;
  }).length;

  const totalCommitted = dealRows
    .filter((deal) => deal.stage === "Closed Won")
    .reduce((sum, deal) => sum + parseRaiseAmount(deal.raiseAmount), 0);

  const stageCounts: Record<string, number> = {};
  const sectorCounts: Record<string, number> = {};
  const leadSourceCounts: Record<string, number> = {};
  const scoreBins = { "0-20": 0, "21-40": 0, "41-60": 0, "61-80": 0, "81-100": 0 };

  dealRows.forEach((deal) => {
    stageCounts[deal.stage] = (stageCounts[deal.stage] ?? 0) + 1;
    if (deal.sector) {
      sectorCounts[deal.sector] = (sectorCounts[deal.sector] ?? 0) + 1;
    }
    if (deal.leadSource) {
      leadSourceCounts[deal.leadSource] = (leadSourceCounts[deal.leadSource] ?? 0) + 1;
    }
    const score = deal.score ?? 0;
    if (score <= 20) scoreBins["0-20"] += 1;
    else if (score <= 40) scoreBins["21-40"] += 1;
    else if (score <= 60) scoreBins["41-60"] += 1;
    else if (score <= 80) scoreBins["61-80"] += 1;
    else scoreBins["81-100"] += 1;
  });

  const velocity = Array.from({ length: 6 }, (_, index) => {
    const month = subMonths(now, 5 - index);
    const monthStart = startOfMonth(month);
    const monthEnd = endOfMonth(month);
    const count = dealRows.filter((deal) => {
      if (!deal.createdAt) return false;
      return deal.createdAt >= monthStart && deal.createdAt <= monthEnd;
    }).length;
    return { label: format(month, "MMM yyyy"), count };
  });

  const recentlyActive = dealRows
    .filter((deal) => {
      if (!deal.lastActivity) return false;
      return differenceInDays(now, deal.lastActivity) <= 7;
    })
    .sort((a, b) => (b.lastActivity?.getTime() || 0) - (a.lastActivity?.getTime() || 0))
    .slice(0, 5);

  const needsAttention = dealRows
    .filter((deal) => {
      if (!deal.lastActivity) return false;
      if (deal.stage === "Closed Won" || deal.stage === "Closed Lost") return false;
      return differenceInDays(now, deal.lastActivity) > 30;
    })
    .slice(0, 5);

  return NextResponse.json({
    summary: {
      totalDeals,
      activeDeals,
      dealsThisMonth,
      totalCommitted,
    },
    stageCounts,
    sectorCounts,
    leadSourceCounts,
    scoreBins,
    velocity,
    recentlyActive,
    needsAttention,
  });
}
