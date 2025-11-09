"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, ArrowLeft } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";

export default function RevenueGrowthCalculatorPage() {
  const { fade, stagger } = useMotionPrefs();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a2942] via-[#0c1e35] to-[#050c17]">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger()}
        className="mx-auto w-full max-w-[1200px] px-6 py-24 md:px-12 lg:px-[120px]"
      >
        {/* Back Button */}
        <motion.div variants={fade(8)} className="mb-8">
          <Link
            href="/resources/calculators"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-[#00E0C6]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Calculators
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div variants={fade(12)} className="mb-12">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500">
            <TrendingUp className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-display text-5xl font-bold text-white md:text-6xl">
            Revenue Growth Calculator
          </h1>
          <p className="mt-4 text-lg text-white/70">
            See what your next milestone requires.
          </p>
        </motion.div>

        {/* Placeholder Content */}
        <motion.div
          variants={fade(18)}
          className="rounded-3xl border border-white/12 bg-white/5 p-12 backdrop-blur-xl"
        >
          <div className="text-center">
            <h2 className="mb-4 font-display text-2xl font-semibold text-white">
              Calculator Interface Coming Soon
            </h2>
            <p className="text-white/60">
              Interactive calculator interface will be designed and implemented here.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
