"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Calculator, Shield, Lock, CheckCircle, Mail, Calendar } from "lucide-react";
import Chart from "chart.js/auto";
import Link from "next/link";
import CalculatorForm, { CalculatorInputs } from "@/components/calculators/CalculatorForm";
import ModalLeadCapture from "@/components/calculators/ModalLeadCapture";
import EmailReportModal from "@/components/calculators/EmailReportModal";
import ResultsSection, { CalculationResults } from "@/components/calculators/ResultsSection";
import BenchmarkSection from "@/components/calculators/BenchmarkSection";
import DataDisclosure from "@/components/privacy/DataDisclosure";

// Industry-specific benchmarks
const industryBenchmarks: Record<string, { conversion: number; avgValue: number; roi: number; insight: string }> = {
  "Accounting Firm": {
    conversion: 3.2,
    avgValue: 8500,
    roi: 5,
    insight: "Firms with automated lead nurturing see 47% higher conversion rates"
  },
  "Law Firm": {
    conversion: 2.8,
    avgValue: 12000,
    roi: 4,
    insight: "SEO-optimized law firms generate 3x more qualified leads than competitors"
  },
  "Financial Advisory": {
    conversion: 2.5,
    avgValue: 15000,
    roi: 6,
    insight: "Trust-building content increases client lifetime value by 62%"
  },
  "Consulting": {
    conversion: 3.5,
    avgValue: 10000,
    roi: 5,
    insight: "Video case studies boost consultation bookings by 78%"
  },
  "SaaS": {
    conversion: 4.2,
    avgValue: 3500,
    roi: 8,
    insight: "Product-led growth strategies reduce CAC by 58%"
  },
  "E-commerce": {
    conversion: 2.1,
    avgValue: 150,
    roi: 4,
    insight: "AI-powered recommendations increase AOV by 35%"
  },
  "Consumer Products": {
    conversion: 3.0,
    avgValue: 85,
    roi: 4,
    insight: "Omnichannel strategies improve retention by 89%"
  },
  "Other": {
    conversion: 2.8,
    avgValue: 5000,
    roi: 4,
    insight: "Data-driven marketing increases ROI by 5-8x on average"
  }
};

export default function RevenueGrowthCalculatorPage() {
  const [showModal, setShowModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [calculatorInputs, setCalculatorInputs] = useState<CalculatorInputs | null>(null);
  const [leadInfo, setLeadInfo] = useState<{ firstName: string; email: string } | null>(null);
  const [results, setResults] = useState<CalculationResults | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Calculate growth projections
  // Function to generate chart images
  const calculateGrowth = (inputs: CalculatorInputs) => {
    const benchmark = industryBenchmarks[inputs.industry] || industryBenchmarks["Other"];
    
    // Base calculations
    const currentMonthlyLeads = inputs.monthlyVisitors * (inputs.conversionRate / 100);
    const currentMonthlyRevenue = currentMonthlyLeads * inputs.avgClientValue;
    const currentAnnualRevenue = currentMonthlyRevenue * 12;
    
    // Growth multipliers based on selected systems
    let trafficMultiplier = 1;
    let conversionMultiplier = 1;
    let efficiencyGain = 0;
    
    if (inputs.systemInterest.includes("fullstack")) {
      trafficMultiplier += 0.45; // 45% traffic increase
      conversionMultiplier += 0.25; // 25% conversion boost
    }
    if (inputs.systemInterest.includes("leadgen")) {
      trafficMultiplier += 0.35; // 35% more qualified traffic
      conversionMultiplier += 0.40; // 40% conversion improvement
    }
    if (inputs.systemInterest.includes("ai")) {
      conversionMultiplier += 0.20; // 20% from automation
      efficiencyGain += 15; // 15 hours saved per week
    }
    
    // Projected metrics
    const projectedTrafficGrowth = Math.round((trafficMultiplier - 1) * 100);
    const projectedConversionUplift = Math.round((conversionMultiplier - 1) * 100);
    const projectedMonthlyVisitors = inputs.monthlyVisitors * trafficMultiplier;
    const projectedConversionRate = inputs.conversionRate * conversionMultiplier;
    const projectedMonthlyLeads = projectedMonthlyVisitors * (projectedConversionRate / 100);
    const projectedMonthlyRevenue = projectedMonthlyLeads * inputs.avgClientValue;
    const projectedAnnualRevenue = projectedMonthlyRevenue * 12;
    
    const revenueIncrease = Math.round(projectedAnnualRevenue - currentAnnualRevenue);
    const roi = Math.round((revenueIncrease / (inputs.marketingSpend * 12)) * 100);
    
    // Generate 12-month chart data
    const chartData = [];
    for (let i = 1; i <= 12; i++) {
      const growthFactor = i / 12; // Gradual growth over time
      chartData.push({
        month: `Month ${i}`,
        current: Math.round(currentMonthlyRevenue * i),
        projected: Math.round(currentMonthlyRevenue * i + (revenueIncrease / 12) * i * growthFactor)
      });
    }
    
    return {
      revenueIncrease,
      roi,
      trafficGrowth: projectedTrafficGrowth,
      conversionUplift: projectedConversionUplift,
      timeSavings: efficiencyGain,
      chartData
    };
  };

  const handleCalculate = (inputs: CalculatorInputs) => {
    setCalculatorInputs(inputs);
    setShowModal(true);
  };

  const handleModalSubmit = (data: { firstName: string; email: string }) => {
    setLeadInfo(data);
    setShowModal(false);
    
    // Calculate results
    if (calculatorInputs) {
      const calculatedResults = calculateGrowth(calculatorInputs);
      setResults(calculatedResults);
      setShowResults(true);
      
      // Scroll to results after a brief delay
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  };

  const handleDownloadPDF = async () => {
    // Open email modal instead of direct download
    setShowEmailModal(true);
  };

  const handleEmailSubmit = async (data: { name: string; business: string; role: string; email: string }) => {
    if (!calculatorInputs || !results) {
      console.error("Missing calculator data");
      return;
    }

    try {
      // Here you would typically send the data to your backend API
      // For now, we'll just log it
      console.log("Email report request:", {
        ...data,
        calculatorData: calculatorInputs,
        results: results,
      });

      // TODO: Send to backend API endpoint
      // await fetch("/api/send-report-email", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     recipient: data,
      //     calculatorData: calculatorInputs,
      //     results: results,
      //   }),
      // });

    } catch (error) {
      console.error("Error submitting email request:", error);
    }
  };

  const getBenchmarkData = () => {
    if (!calculatorInputs) return null;
    const benchmark = industryBenchmarks[calculatorInputs.industry] || industryBenchmarks["Other"];
    return {
      industryConversion: benchmark.conversion,
      avgClientValue: benchmark.avgValue,
      marketingROI: benchmark.roi,
      aiInsight: benchmark.insight
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#0C2340] relative overflow-hidden">
      {/* Particle overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
            <Calculator className="text-white" size={40} />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Quantify your{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              growth potential.
            </span>
          </h1>
          
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Interactive calculator that reveals insights into revenue, risk, automation, and lead performance.
          </p>

          {/* Sub-icons */}
          <div className="flex items-center justify-center gap-8 pt-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Shield size={16} className="text-emerald-400" />
              <span>GDPR Compliance</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Lock size={16} className="text-teal-400" />
              <span>Data Confidentiality</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <CheckCircle size={16} className="text-blue-400" />
              <span>Secure Calculation</span>
            </div>
          </div>
        </motion.div>

        {/* Calculator Form */}
        <CalculatorForm onCalculate={handleCalculate} />
        
        {/* Privacy Notice */}
        <DataDisclosure variant="inline" className="mt-8" />

        {/* Results Section */}
        {showResults && results && (
          <div ref={resultsRef} className="space-y-16 pt-16">
            <ResultsSection results={results} userFirstName={leadInfo?.firstName} />
            
            {/* Benchmark Section */}
            {calculatorInputs && getBenchmarkData() && (
              <BenchmarkSection
                industry={calculatorInputs.industry}
                benchmarks={getBenchmarkData()!}
              />
            )}

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-12 text-center"
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to unlock this growth?
              </h2>
              <p className="text-white/70 mb-8 max-w-2xl mx-auto">
                Your inputs are used only to calculate estimates. We never store personal data without consent.
              </p>
              
              <DataDisclosure variant="small" className="mb-8" />
              
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 hover:scale-105 inline-flex items-center gap-2"
                >
                  <Calendar size={20} />
                  Book a Growth Audit
                </Link>
                
                <button
                  onClick={handleDownloadPDF}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all duration-300 inline-flex items-center gap-2"
                >
                  <Mail size={20} />
                  Email Me My Report
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Back to calculators link at bottom */}
        {!showResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center pt-8"
          >
            <Link
              href="/resources/calculators"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              ← Back to all calculators
            </Link>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <ModalLeadCapture
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleModalSubmit}
      />

      {/* Email Report Modal */}
      <EmailReportModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        onSubmit={handleEmailSubmit}
      />
    </div>
  );
}
