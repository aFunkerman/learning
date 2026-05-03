"use client";

import { mockUser } from "@/lib/mockData";
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";

const colors = ["#22d3ee", "#818cf8", "#c084fc", "#34d399", "#f59e0b", "#fb7185"];

export default function PointsChart() {
  return (
    <section className="glass-card p-5 h-[320px]">
      <h2 className="text-2xl font-semibold mb-4">Points Breakdown</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={mockUser.breakdown} dataKey="value" nameKey="name" outerRadius={100} label>
            {mockUser.breakdown.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </section>
  );
}
