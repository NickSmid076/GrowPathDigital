"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
import { ArrowRight, TrendingUp, Target, Users, Zap, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/Button";
import { 
  calculateGrowthROI, 
  generateProjection, 
  generateInsights, 
  generateChartData,
  getCtaMessage,
  type GrowthInputs 
} from "@/lib/growthLogic";

export default function GrowthQuiz() {
  const [firmSize, setFirmSize] = useState("10-25");
  const [goal, setGoal] = useState("Pipeline");
  const [maturity, setMaturity] = useState("Medium");
  const [automation, setAutomation] = useState("Partially automated");
  const [hasCalculated, setHasCalculated] = useState(false);
  const [projection, setProjection] = useState<ReturnType<typeof generateProjection> | null>(null);

  const handleCalculate = () => {
    const inputs: GrowthInputs = { firmSize, goal, maturity, automation };
    const proj = generateProjection(inputs);
    setProjection(proj);
    setHasCalculated(true);
  };

  const insights = projection 
    ? generateInsights({ firmSize, goal, maturity, automation })
    : [];

  const chartData = projection ? generateChartData(projection) : [];
  const ctaMessage = projection ? getCtaMessage(projection.percentageIncrease) : null;

  const firmSizeOptions = [
    { value: "1-10", label: "1–10 employees", icon: Users },
    { value: "10-25", label: "10–25 employees", icon: Users },
    { value: "25-50", label: "25–50 employees", icon: Users },
    { value: "50+", label: "50+ employees", icon: Users },
  ];

  const goalOptions = [
    { value: "Pipeline", label: "New Client Pipeline", icon: Target },
    { value: "Retention", label: "Client Retention", icon: TrendingUp },
    { value: "Upsell", label: "Revenue Expansion", icon: ArrowRight },
    { value: "Capacity", label: "Team Capacity", icon: Zap },
  ];

  const maturityOptions = [
    { value: "Low", label: "Early Stage", description: "Mostly manual processes" },
    { value: "Medium", label: "Building Systems", description: "Some automation in place" },
    { value: "High", label: "Advanced", description: "Data-driven operations" },
  ];

  const automationOptions = [
    { value: "Manual", label: "Mostly Manual" },
    { value: "Partially automated", label: "Partially Automated" },
    { value: "Fully automated", label: "Fully Automated" },
  ];

  return (
    <section className="relative py-[160px] bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,224,198,0.08),transparent_70%)]" />
      
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12 lg:px-[120px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">
            Interactive Growth Model
          </span>
          <h2 className="mt-8 font-display text-[clamp(36px,5vw,52px)] font-bold leading-[1.1] text-white">
            See How a Growth System <span className="text-[#00E0C6]">Works</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[720px] text-lg text-white/70">
            Discover how automation, analytics, and smart design combine to deliver measurable growth for firms like yours.
          </p>
        </motion.div>

        {/* Interactive Quiz Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 md:p-12 shadow-[0_48px_140px_-60px_rgba(0,0,0,0.7)]"
        >
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column: Input Fields */}
            <div className="space-y-6">
              {/* Firm Size */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">
                  Firm Size
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {firmSizeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setFirmSize(option.value)}
                      className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                        firmSize === option.value
                          ? "border-gp-teal bg-gp-teal/10 text-white"
                          : "border-white/20 bg-white/5 text-white/70 hover:border-white/40"
                      }`}
                    >
                      <option.icon className="h-5 w-5 mb-2" />
                      <div className="text-sm font-medium">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Goal */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">
                  Primary Growth Goal
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {goalOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setGoal(option.value)}
                      className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                        goal === option.value
                          ? "border-gp-teal bg-gp-teal/10 text-white"
                          : "border-white/20 bg-white/5 text-white/70 hover:border-white/40"
                      }`}
                    >
                      <option.icon className="h-5 w-5 mb-2" />
                      <div className="text-sm font-medium">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Marketing Maturity */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">
                  Marketing Maturity
                </label>
                <div className="space-y-2">
                  {maturityOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setMaturity(option.value)}
                      className={`w-full p-4 rounded-xl border transition-all duration-300 text-left ${
                        maturity === option.value
                          ? "border-gp-teal bg-gp-teal/10 text-white"
                          : "border-white/20 bg-white/5 text-white/70 hover:border-white/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">{option.label}</div>
                          <div className="text-xs text-white/60 mt-1">{option.description}</div>
                        </div>
                        {maturity === option.value && (
                          <CheckCircle2 className="h-5 w-5 text-gp-teal" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Automation Level */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">
                  Current Automation Level
                </label>
                <select
                  value={automation}
                  onChange={(e) => setAutomation(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/20 rounded-xl text-white focus:border-gp-teal focus:outline-none transition-colors"
                >
                  {automationOptions.map((option) => (
                    <option key={option.value} value={option.value} className="bg-[#0c1e35]">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Calculate Button */}
              <Button
                onClick={handleCalculate}
                variant="primary"
                size="lg"
                fullWidth
                icon={<TrendingUp className="h-5 w-5" />}
                data-cta="calculate-growth"
                data-location="growth-quiz"
              >
                Calculate My Growth Potential
              </Button>
            </div>

            {/* Right Column: Visualization & Results */}
            <div className="flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!hasCalculated ? (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-12"
                  >
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gp-emerald/20 to-gp-teal/20 flex items-center justify-center mb-6">
                      <TrendingUp className="h-12 w-12 text-gp-teal" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Ready to see your potential?
                    </h3>
                    <p className="text-white/60 max-w-sm">
                      Answer the questions and calculate to reveal strategic insights tailored to your firm.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Chart */}
                    <div className="bg-white/5 rounded-2xl p-6 mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Growth Projection</h3>
                        <span className="text-sm text-white/60">
                          {projection?.timelineMonths} months
                        </span>
                      </div>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={chartData}>
                          <XAxis 
                            dataKey="name" 
                            stroke="#9AA5B1" 
                            tick={{ fill: '#9AA5B1' }}
                            axisLine={{ stroke: '#374151' }}
                          />
                          <YAxis 
                            hide 
                          />
                          <Bar 
                            dataKey="value" 
                            radius={[12, 12, 0, 0]}
                            animationDuration={1000}
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                      <div className="text-center mt-4">
                        <span className="text-3xl font-bold text-gp-teal">
                          +{projection?.percentageIncrease}%
                        </span>
                        <p className="text-sm text-white/60 mt-1">Projected Growth</p>
                      </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="text-2xl font-bold text-white">
                          {projection?.currentState}
                        </div>
                        <div className="text-xs text-white/60 mt-1">Current Baseline</div>
                      </div>
                      <div className="bg-gradient-to-br from-gp-emerald/20 to-gp-teal/20 rounded-xl p-4 border border-gp-teal/30">
                        <div className="text-2xl font-bold text-white">
                          {projection?.projectedGrowth.toFixed(0)}
                        </div>
                        <div className="text-xs text-gp-teal mt-1">Projected State</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Insights Section */}
          <AnimatePresence>
            {hasCalculated && insights.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-12 pt-12 border-t border-white/10"
              >
                <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                  Your Strategic Insights
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {insights.slice(0, 4).map((insight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      className="bg-white/5 border border-white/10 rounded-xl p-6"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gp-teal/20 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="h-5 w-5 text-gp-teal" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-white mb-2">
                            {insight.category}
                          </h4>
                          <p className="text-sm text-white/70 mb-2">
                            {insight.impact}
                          </p>
                          <p className="text-xs text-gp-teal/80">
                            {insight.benchmark}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA Section */}
          <AnimatePresence>
            {hasCalculated && ctaMessage && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-12 text-center bg-gradient-to-br from-gp-emerald/10 to-gp-teal/10 border border-gp-teal/30 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {ctaMessage.title}
                </h3>
                <p className="text-white/70 mb-8 max-w-2xl mx-auto">
                  {ctaMessage.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-5 w-5" />}
                    data-cta="start-growth-audit"
                    data-location="growth-quiz-results"
                  >
                    Start My Growth Audit
                  </Button>
                  <Button
                    href="/services"
                    variant="outline"
                    size="lg"
                    data-cta="explore-systems"
                    data-location="growth-quiz-results"
                  >
                    Explore Growth Systems
                  </Button>
                </div>
                <p className="text-xs text-white/50 mt-6">
                  All projections are estimates. <a href="/privacy" className="underline hover:text-gp-teal transition">Privacy policy</a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
