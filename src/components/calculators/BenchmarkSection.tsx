"use client";

import { motion } from "framer-motion";
import { Target, Euro, TrendingUp, Sparkles } from "lucide-react";

interface BenchmarkData {
  industryConversion: number;
  avgClientValue: number;
  marketingROI: number;
  aiInsight: string;
}

interface BenchmarkSectionProps {
  industry: string;
  benchmarks: BenchmarkData;
}

export default function BenchmarkSection({ industry, benchmarks }: BenchmarkSectionProps) {
  const cards = [
    {
      icon: Target,
      label: "Industry Conversion Rate",
      value: `${benchmarks.industryConversion}%`,
      description: `Average for ${industry}`,
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Euro,
      label: "Average Client Value",
      value: `€${benchmarks.avgClientValue.toLocaleString()}`,
      description: "Industry benchmark",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: TrendingUp,
      label: "Marketing ROI",
      value: `${benchmarks.marketingROI}:1`,
      description: "Expected return ratio",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Sparkles,
      label: "AI Insight",
      value: benchmarks.aiInsight,
      description: `Specific to ${industry}`,
      color: "from-orange-500 to-red-500",
      isText: true
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      className="max-w-7xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Industry Benchmarks
        </h2>
        <p className="text-white/70">
          See how your inputs compare to {industry} standards
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + index * 0.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                <Icon className="text-white" size={24} />
              </div>
              
              <h3 className="text-sm text-white/70 mb-2">{card.label}</h3>
              
              {card.isText ? (
                <p className="text-lg font-semibold text-white leading-relaxed">
                  {card.value}
                </p>
              ) : (
                <p className={`text-3xl font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent mb-1`}>
                  {card.value}
                </p>
              )}
              
              <p className="text-xs text-white/50 mt-2">{card.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
