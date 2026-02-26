"use client";

import useSWR from "swr";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { VelocityChart } from "@/components/dashboard/VelocityChart";
import { SectorPie } from "@/components/dashboard/SectorPie";
import { StageBar } from "@/components/dashboard/StageBar";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell } from "recharts";
import { formatDate } from "@/lib/utils";

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const LEAD_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444"];

export function DashboardView() {
  const { data } = useSWR("/api/analytics", fetcher);

  if (!data) {
    return <div className="text-sm text-gray-400">Loading analytics...</div>;
  }

  const sectorData = Object.entries(data.sectorCounts || {}).map(([name, value]) => ({
    name,
    value: Number(value),
  }));
  const stageData = Object.entries(data.stageCounts || {}).map(([stage, count]) => ({
    stage,
    count: Number(count),
  }));
  const leadData = Object.entries(data.leadSourceCounts || {}).map(([name, value]) => ({
    name,
    value: Number(value),
  }));
  const scoreData = Object.entries(data.scoreBins || {}).map(([range, count]) => ({
    range,
    count: Number(count),
  }));

  const recentlyActive = (data.recentlyActive || []) as Array<{
    id: string;
    name: string;
    lastActivity: string | Date | null;
  }>;
  const needsAttention = (data.needsAttention || []) as Array<{
    id: string;
    name: string;
    stage: string;
  }>;

  return (
    <div className="space-y-6">
      <SummaryCards
        totalDeals={data.summary.totalDeals}
        activeDeals={data.summary.activeDeals}
        dealsThisMonth={data.summary.dealsThisMonth}
        totalCommitted={data.summary.totalCommitted}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <VelocityChart data={data.velocity} />
        <SectorPie data={sectorData} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <StageBar data={stageData} />
        <div className="h-64 w-full rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-semibold text-white mb-2">Score Distribution</div>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scoreData}>
              <XAxis dataKey="range" stroke="#a1a1aa" tick={{ fontSize: 12 }} />
              <YAxis stroke="#a1a1aa" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-64 w-full rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-semibold text-white mb-2">Lead Source</div>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={leadData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                {leadData.map((entry, index) => (
                  <Cell key={entry.name} fill={LEAD_COLORS[index % LEAD_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-semibold text-white mb-2">Recently Active</div>
          <div className="space-y-3">
            {recentlyActive.map((deal) => (
              <div key={deal.id} className="flex items-center justify-between text-sm text-gray-300">
                <span>{deal.name}</span>
                <span className="text-xs text-gray-400">{formatDate(deal.lastActivity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 text-sm font-semibold text-white">Needs Attention</div>
          <div className="mt-3 space-y-3">
            {needsAttention.map((deal) => (
              <div key={deal.id} className="flex items-center justify-between text-sm text-gray-300">
                <span>{deal.name}</span>
                <span className="text-xs text-gray-400">{deal.stage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
