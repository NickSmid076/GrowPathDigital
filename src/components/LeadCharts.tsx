"use client";

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, Legend } from "recharts";
import type { LeadResults } from "@/types/lead";
import { motion } from "framer-motion";

type Props = { result: LeadResults };

const formatMonth = (m: number) =>
  new Date(2025, m - 1, 1).toLocaleString("en-US", { month: "short" });

export default function LeadCharts({ result }: Props) {
  const lineData = result.chartData.months.map((m) => ({
    name: formatMonth(m.month),
    baseline: Math.round(m.baseline),
    optimized: Math.round(m.optimized),
  }));

  const funnelData = [
    { name: "Visitors", Baseline: Math.round(result.baseline.visitors), Optimized: Math.round(result.baseline.visitors) },
    { name: "Leads", Baseline: Math.round(result.baseline.leads), Optimized: Math.round(result.optimized.leads) },
    { name: "Clients", Baseline: Math.round(result.baseline.clients), Optimized: Math.round(result.optimized.clients) },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold text-white/70">12-Month Revenue Projection</p>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ left: 0, top: 8, right: 8, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#657086" tick={{ fill: "#94A3B8", fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis stroke="#657086" tick={{ fill: "#94A3B8", fontSize: 12 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }} />
              <Line type="monotone" dataKey="optimized" stroke="#00E0C6" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="baseline" stroke="#5A6473" strokeDasharray="4 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold text-white/70">Funnel Comparison</p>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={funnelData} barCategoryGap={20}>
              <XAxis dataKey="name" stroke="#657086" tick={{ fill: "#94A3B8", fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis stroke="#657086" tick={{ fill: "#94A3B8", fontSize: 12 }} tickLine={false} axisLine={false} />
              <Legend wrapperStyle={{ color: "#cbd5e1" }} />
              <Tooltip contentStyle={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }} />
              <Bar dataKey="Baseline" fill="#5A6473" radius={6} />
              <Bar dataKey="Optimized" fill="#00E0C6" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-xs text-white/40">Baseline Funnel vs GrowPath Optimized Funnel</p>
      </motion.div>
    </div>
  );
}
