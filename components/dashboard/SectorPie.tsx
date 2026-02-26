"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#6366f1", "#8b5cf6", "#14b8a6", "#ec4899", "#f97316", "#6b7280"];

export function SectorPie({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="h-64 w-full rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-semibold text-white mb-2">Sector Breakdown</div>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
