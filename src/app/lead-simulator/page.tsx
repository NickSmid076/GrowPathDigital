"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LeadForm from "@/components/LeadForm";
import LeadResults from "@/components/LeadResults";
import LeadCharts from "@/components/LeadCharts";
import LeadInsights from "@/components/LeadInsights";
import { Shield, Lock, Sparkles, Mail } from "lucide-react";
import Link from "next/link";
import type { LeadResults as LeadResultsType, LeadInput } from "@/types/lead";

export default function LeadSimulatorPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LeadResultsType | null>(null);
  const [insights, setInsights] = useState<string[]>([]);

  const handleSubmit = async (data: LeadInput) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/lead-simulator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      setResult(json);
      setInsights(json.insights || []);
      // scroll to results
      setTimeout(() => {
        document.getElementById("lead-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (e) {
      console.error(e);
      alert("Error running simulation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#050C17]">
      {/* radial glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-[#00E0C6]/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mb-4 flex items-center justify-center gap-2 text-xs text-white/60">
            <Sparkles className="h-4 w-4 text-[#00E0C6]" /> Lead Generation Simulator
          </div>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold text-white md:text-5xl">
            Predict your lead growth and ROI with AI-driven funnel optimization.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/70">
            Simulate how organic, paid, and automated campaigns combine to accelerate your firm’s growth.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-sm text-white/70">
            <span className="inline-flex items-center gap-2"><Shield className="h-4 w-4 text-[#00A86B]" /> GDPR Compliant</span>
            <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-[#00E0C6]" /> Data Confidentiality</span>
            <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-teal-300" /> Predictive AI Insights</span>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <button onClick={() => document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" })} className="rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-6 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20">Start Simulation</button>
            <Link href="/resources" className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white">Learn About Hybrid Funnels</Link>
          </div>
        </motion.div>

        {/* Form */}
        <div id="lead-form" className="mt-10"><LeadForm onSubmit={handleSubmit} loading={loading} /></div>

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div id="lead-results" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.5 }} className="mt-12 space-y-8">
              <LeadResults result={result} />
              <LeadCharts result={result} />
              <LeadInsights insights={insights} />

              {/* CTA */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-lg">
                <h3 className="text-2xl font-bold text-white">Turn your simulated growth into real results.</h3>
                <p className="mx-auto mt-1 max-w-xl text-white/70">Get a personalized audit and report delivered securely.</p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-5 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20"><Mail className="h-4 w-4" /> Email Me My Report</button>
                  <Link href="/contact" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white">Book a Funnel Strategy Session</Link>
                </div>
                <div className="mt-2 text-xs text-white/60">All projections are anonymized. <Link href="/privacy" className="underline decoration-[#00E0C6] decoration-2 underline-offset-2">View our data policy →</Link></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Privacy & Compliance */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-xs text-white/50">
          <span className="inline-flex items-center gap-2"><Shield className="h-3.5 w-3.5 text-[#00A86B]" /> GDPR</span>
          <span className="inline-flex items-center gap-2"><Lock className="h-3.5 w-3.5 text-[#00E0C6]" /> ISO27001</span>
          <span className="inline-flex items-center gap-2"><Shield className="h-3.5 w-3.5 text-blue-400" /> SOC 2 Type II</span>
        </div>
      </div>
    </div>
  );
}
