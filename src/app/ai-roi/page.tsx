"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RoiForm from "@/components/RoiForm";
import RoiResults from "@/components/RoiResults";
import RoiChart from "@/components/RoiChart";
import RoiInsights from "@/components/RoiInsights";
import type { RoiInput } from "@/types/roi";
import { Shield, Lock, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CTASchema } from "@/components/schema/ActionSchema";

export default function AiRoiPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [insights, setInsights] = useState<string[]>([]);

  const handleSubmit = async (data: RoiInput) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/ai-roi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      setResult(json);
      setInsights(json.insights);
    } catch (e) {
      alert("Error calculating ROI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#050C17] relative overflow-hidden">
      {/* Animated orb background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[400px] bg-[#00E0C6]/20 rounded-full blur-3xl"
        />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Hero Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-[#00E0C6] text-sm font-semibold uppercase tracking-wider">AI Automation ROI Calculator</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight">
            Quantify the impact of automation and AI on your firm’s efficiency.
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Estimate time saved, productivity gains, and ROI from automating client workflows and repetitive processes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Shield size={16} className="text-[#00A86B]" />
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Lock size={16} className="text-[#00E0C6]" />
              <span>Data Confidentiality</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <CheckCircle size={16} className="text-blue-400" />
              <span>EU 2025 AI Transparency Ready</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => document.getElementById("roi-form")?.scrollIntoView({ behavior: "smooth" })}
              variant="primary"
              size="lg"
              data-cta="start-roi-assessment"
              data-location="hero"
            >
              Start ROI Assessment
            </Button>
            <Button
              href="/services/ai-automation"
              variant="secondary"
              size="lg"
              data-cta="learn-ai-efficiency"
              data-location="hero"
            >
              Learn About AI Efficiency
            </Button>
          </div>
        </motion.div>
        {/* ROI Form Section */}
        <motion.div id="roi-form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12">
          <RoiForm onSubmit={handleSubmit} loading={loading} />
        </motion.div>
        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }} className="space-y-12">
              <RoiResults result={result} />
              <RoiChart result={result} />
              <RoiInsights insights={insights} />
              {/* CTA Section */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-12 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Turn your automation insights into action.</h2>
                <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
                  <Button
                    variant="primary"
                    size="lg"
                    data-cta="email-roi-report"
                    data-location="results-cta"
                  >
                    Email Me My Report
                  </Button>
                  <Button
                    href="/contact"
                    variant="outline"
                    size="lg"
                    icon={<ArrowRight className="h-5 w-5" />}
                    data-cta="book-strategy-session"
                    data-location="results-cta"
                  >
                    Book a Strategy Session
                  </Button>
                </div>
                <div className="text-white/60 text-xs">
                  All calculations are anonymized. Data never stored. <a href="/privacy" className="underline hover:text-[#00E0C6]">Read full privacy policy →</a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Schema Markup */}
      <CTASchema ctas={[
        { name: "Calculate Automation ROI", href: "/ai-roi", description: "Calculate the return on investment for AI automation" },
        { name: "Book Strategy Session", href: "/contact", description: "Schedule a consultation to discuss automation opportunities" },
      ]} />
    </div>
  );
}
