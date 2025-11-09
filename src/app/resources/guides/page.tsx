"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ListChecks, Target, Shield, Lock, CheckCircle } from "lucide-react";
import { GuideCard } from "@/components/GuideCard";
import { guides } from "@/lib/guidesData";
import GuideModal from "./GuideModal";
import type { Guide } from "@/lib/guidesData";

export default function GuidesPage() {
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#00A86B] via-[#00856B] to-[#0C2340] text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute right-0 top-0 h-[500px] w-[700px] rounded-full bg-[#00E0C6]/20 blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-20 text-center md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white"
          >
            <ListChecks className="h-4 w-4" /> Guides
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl font-bold md:text-5xl"
          >
            Guides that turn <span className="text-[#E0F7EE]">strategy into daily execution.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-white/80"
          >
            Step-by-step playbooks and checklists designed for professional services growth.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 rounded-xl bg-white px-8 py-3 font-semibold text-[#00A86B] shadow-lg transition hover:bg-white/95"
          >
            Access All Guides
          </motion.button>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.id} guide={g} onClick={() => setSelectedGuide(g)} />
        ))}
      </section>

      {/* Audit Section */}
      <section className="relative px-6 py-24 text-center md:py-32">
        <div className="mx-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#00E0C6]/10 px-3 py-1.5 text-sm text-[#00E0C6]"
          >
            <Target className="h-4 w-4" /> Quarterly Audit
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#00E0C6]/10"
          >
            <Target className="h-10 w-10 text-[#00E0C6]" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-3 text-2xl font-semibold md:text-3xl"
          >
            Quarterly Growth System Audit
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-6 text-white/70"
          >
            Audit your ecosystem — website, funnel, automation, data — to stay aligned with your
            growth goals.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-8 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20 transition hover:shadow-[#00E0C6]/30"
          >
            Download Audit Checklist
          </motion.button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative bg-gradient-to-b from-transparent to-[#050C18] py-20 text-center md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl px-6"
        >
          <h3 className="mb-3 text-2xl font-semibold">Ready to grow intelligently?</h3>
          <p className="mb-8 text-white/60">
            Join 1,000+ firms receiving tools and insights monthly.
          </p>
          <form className="mx-auto flex max-w-lg gap-3">
            <input
              type="email"
              placeholder="your.email@company.com"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-[#00E0C6] focus:ring-2 focus:ring-[#00E0C6]/20"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-6 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20 transition hover:shadow-[#00E0C6]/30"
            >
              Subscribe Now
            </button>
          </form>
          <p className="mt-4 text-xs text-white/40">We respect your time and inbox.</p>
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

      {selectedGuide && (
        <GuideModal guide={selectedGuide} onClose={() => setSelectedGuide(null)} />
      )}
    </main>
  );
}
