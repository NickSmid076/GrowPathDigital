"use client";

import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Percent, MousePointer, ArrowUpRight, Clock } from "lucide-react";

export interface CalculationResults {
  revenueIncrease: number;
  roi: number;
  trafficGrowth: number;
  conversionUplift: number;
  timeSavings: number;
  chartData: Array<{ month: string; current: number; projected: number }>;
}

interface ResultsSectionProps {
  results: CalculationResults;
  userFirstName?: string;
}

export default function ResultsSection({ results, userFirstName }: ResultsSectionProps) {
  const metrics = [
    {
      icon: TrendingUp,
      label: "Estimated Revenue Increase",
      value: `€${results.revenueIncrease.toLocaleString()}`,
      suffix: "/year",
      color: "from-emerald-500 to-teal-500",
      iconColor: "text-emerald-400"
    },
    {
      icon: Percent,
      label: "Projected ROI",
      value: `${results.roi}%`,
      suffix: "",
      color: "from-blue-500 to-cyan-500",
      iconColor: "text-blue-400"
    },
    {
      icon: MousePointer,
      label: "Traffic Growth",
      value: `${results.trafficGrowth}%`,
      suffix: "",
      color: "from-purple-500 to-pink-500",
      iconColor: "text-purple-400"
    },
    {
      icon: ArrowUpRight,
      label: "Conversion Uplift",
      value: `${results.conversionUplift}%`,
      suffix: "",
      color: "from-orange-500 to-red-500",
      iconColor: "text-orange-400"
    },
    {
      icon: Clock,
      label: "Automation Time Savings",
      value: `${results.timeSavings}`,
      suffix: "hrs/week",
      color: "from-violet-500 to-purple-500",
      iconColor: "text-violet-400"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      {/* Header */}
      <div className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          {userFirstName ? `${userFirstName}'s ` : "Your "}Growth Projection
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-white/70 text-lg"
        >
          Based on your inputs and industry benchmarks.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left Column - Metrics */}
        <div className="lg:col-span-2 space-y-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={metric.iconColor} size={20} />
                      <h3 className="text-sm text-white/70">{metric.label}</h3>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-3xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                        {metric.value}
                      </span>
                      {metric.suffix && (
                        <span className="text-white/50 text-sm">{metric.suffix}</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column - Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="lg:col-span-3 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6">12-Month Revenue Projection</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={results.chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="month"
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `€${value / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(12, 35, 64, 0.9)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#fff'
                }}
                formatter={(value: number) => [`€${value.toLocaleString()}`, '']}
              />
              <Legend
                wrapperStyle={{ color: '#fff' }}
                iconType="line"
              />
              <Line
                type="monotone"
                dataKey="current"
                stroke="#94a3b8"
                strokeWidth={2}
                dot={{ fill: '#94a3b8', r: 4 }}
                name="Current Trajectory"
              />
              <Line
                type="monotone"
                dataKey="projected"
                stroke="#00E0C6"
                strokeWidth={3}
                dot={{ fill: '#00E0C6', r: 5 }}
                name="With GrowPath"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );
}
