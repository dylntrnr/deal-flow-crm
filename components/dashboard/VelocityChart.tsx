"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function VelocityChart({ data }: { data: { label: string; count: number }[] }) {
  return (
    <div className="h-64 w-full rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-semibold text-white mb-2">Pipeline Velocity</div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis dataKey="label" stroke="#a1a1aa" tick={{ fontSize: 12 }} />
          <YAxis stroke="#a1a1aa" tick={{ fontSize: 12 }} />
          <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} />
          <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
