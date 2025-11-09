"use client";

import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Shield } from "lucide-react";

interface VatInsightsProps {
  insights: string[];
}

const ICONS = [Lightbulb, TrendingUp, Shield];

export default function VatInsights({ insights }: VatInsightsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-white mb-6">
        Prioritized Improvement Recommendations
      </h3>
      
      <div className="grid gap-4">
        {insights.map((insight, index) => {
          const Icon = ICONS[index % ICONS.length];
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.5 }}
              className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#00E0C6]/30 transition-all duration-300"
            >
              {/* Gradient accent on hover */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00A86B] to-[#00E0C6] flex items-center justify-center shadow-lg shadow-[#00E0C6]/25">
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h4 className="text-lg font-semibold text-white">
                      Recommendation {index + 1}
                    </h4>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#00E0C6] bg-[#00E0C6]/10 px-3 py-1 rounded-full whitespace-nowrap">
                      Priority {index + 1}
                    </span>
                  </div>
                  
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
