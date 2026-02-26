"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function StageBar({ data }: { data: { stage: string; count: number }[] }) {
  return (
    <div className="h-64 w-full rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-semibold text-white mb-2">Stage Distribution</div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis type="number" stroke="#a1a1aa" tick={{ fontSize: 12 }} />
          <YAxis dataKey="stage" type="category" stroke="#a1a1aa" tick={{ fontSize: 12 }} width={100} />
          <Tooltip />
          <Bar dataKey="count" fill="#f59e0b" radius={[4, 4, 4, 4]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
