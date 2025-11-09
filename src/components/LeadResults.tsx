"use client";

import { motion } from "framer-motion";
import { TrendingUp, BarChart3, Euro, Target, Gauge, Zap } from "lucide-react";
import type { LeadResults } from "@/types/lead";

const kpi = [
  { title: "Projected Lead Growth", icon: TrendingUp },
  { title: "Projected ROI", icon: BarChart3 },
  { title: "Annual Revenue Potential", icon: Euro },
  { title: "CPL Reduction", icon: Target },
  { title: "CAC Reduction", icon: Gauge },
  { title: "Pipeline Acceleration", icon: Zap },
];

type Props = { result: LeadResults };

const fmtPct = (n: number) => `${Math.round(n)}%`;
const fmtMoney = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(
    Math.max(0, n)
  );

export default function LeadResults({ result }: Props) {
  const values = [
    fmtPct(result.leadGrowth),
    fmtPct(result.roi),
    fmtMoney(result.annualRevenue),
    fmtPct(result.cplImprovement * -1),
    fmtPct(result.cacImprovement * -1),
    fmtPct(result.pipelineSpeed * -1),
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {kpi.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * i }}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-br from-[#00A86B]/20 to-[#00E0C6]/20 p-2 text-[#00E0C6]">
              <card.icon className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-white/60">{card.title}</span>
              <span className="text-2xl font-semibold text-white">{values[i]}</span>
            </div>
          </div>
          <div className="mt-2 text-xs text-white/40">
            {i === 0 && "Versus current baseline"}
            {i === 1 && "Return on marketing investment"}
            {i === 2 && "Total projected revenue"}
            {i === 3 && "Cost per lead improvement"}
            {i === 4 && "Cost per acquisition improvement"}
            {i === 5 && "Faster lead-to-client conversion"}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
