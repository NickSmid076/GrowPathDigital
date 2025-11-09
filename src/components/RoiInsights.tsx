"use client";

import { motion } from "framer-motion";
import { FileText, Users, ShieldCheck } from "lucide-react";

const ICONS = [FileText, Users, ShieldCheck];

export default function RoiInsights({ insights }: { insights: string[] }) {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-white mb-6">
        AI-Generated Insights
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        {insights.map((insight, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * i, duration: 0.5 }}
              className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#00E0C6]/30 transition-all duration-300 group"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00A86B] to-[#00E0C6] flex items-center justify-center shadow-lg shadow-[#00E0C6]/25">
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {insight.split(" ")[0]}...{/* Headline from first word */}
                  </h4>
                  <p className="text-white/70 leading-relaxed">
                    {insight}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
