"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Shield, Lock, CheckCircle } from "lucide-react";
import { ReportCard } from "@/components/ReportCard";
import { reports } from "@/lib/reportsData";
import ReportModal from "./ReportModal";
import type { Report } from "@/lib/reportsData";

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#050C17] text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#00E0C6]/20 blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-20 text-center md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-[#00E0C6]"
          >
            <FileText className="h-4 w-4" /> Reports
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl font-bold md:text-5xl"
          >
            Research and frameworks that <br />
            <span className="bg-gradient-to-r from-[#00A86B] to-[#00E0C6] bg-clip-text text-transparent">
              shape smarter strategy.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-white/60"
          >
            Reports built on Harvard-MBA-level insight — designed for professional firms planning
            digital transformation.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-8 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20 transition hover:shadow-[#00E0C6]/30"
          >
            Download All Reports
          </motion.button>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-3">
        {reports.map((r) => (
          <ReportCard key={r.id} report={r} onClick={() => setSelectedReport(r)} />
        ))}
      </section>

      {/* Featured Template */}
      <section className="relative mx-auto mt-32 mb-20 grid max-w-5xl items-center gap-10 px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="aspect-video rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg"
        >
          {/* Placeholder for template preview */}
          <div className="flex h-full items-center justify-center">
            <div className="grid grid-cols-3 gap-3 p-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-lg border border-white/10 bg-white/5"
                />
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-[#00E0C6]">
            Template
          </span>
          <h3 className="mt-3 text-2xl font-semibold">Client Onboarding Automation Blueprint</h3>
          <p className="mt-3 text-white/70">
            A Figma + Sheets framework mapping onboarding stages, responsibilities, and automation
            triggers.
          </p>
          <form className="mt-5 flex gap-3">
            <input
              type="email"
              placeholder="your.email@company.com"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder:text-white/40 outline-none transition focus:border-[#00E0C6] focus:ring-2 focus:ring-[#00E0C6]/20"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-6 py-2 font-semibold text-white shadow-lg shadow-[#00E0C6]/20 transition hover:shadow-[#00E0C6]/30"
            >
              Access Template
            </button>
          </form>
        </motion.div>
      </section>

      {/* Footer with compliance badges */}
      <footer className="relative py-16 text-center text-sm text-white/50">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-4">
          <span className="inline-flex items-center gap-2">
            <Shield className="h-4 w-4 text-[#00A86B]" /> GDPR Compliant
          </span>
          <span className="inline-flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#00E0C6]" /> ISO27001
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-blue-400" /> SOC 2 Type II
          </span>
        </div>
        <p>© {new Date().getFullYear()} GrowPath Digital. All rights reserved.</p>
      </footer>

      {selectedReport && (
        <ReportModal report={selectedReport} onClose={() => setSelectedReport(null)} />
      )}
    </main>
  );
}
