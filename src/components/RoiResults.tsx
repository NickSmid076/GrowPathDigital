"use client";

import { motion } from "framer-motion";
import type { RoiResult } from "@/types/roi";

export default function RoiResults({ result }: { result: RoiResult }) {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-[#00E0C6]">{result.roi}%</div>
        <div className="text-white/70 mt-2">ROI (%)</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-[#00A86B]">{result.timeSaved}</div>
        <div className="text-white/70 mt-2">Time Saved (hrs/wk)</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-[#00E0C6]">€{result.netBenefit.toLocaleString()}</div>
        <div className="text-white/70 mt-2">Net Annual Benefit (€)</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-[#00A86B]">{result.paybackMonths}</div>
        <div className="text-white/70 mt-2">Payback Period (months)</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-[#00E0C6]">+{result.productivityGain}%</div>
        <div className="text-white/70 mt-2">Productivity Gain</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-[#00A86B]">{result.readinessScore}%</div>
        <div className="text-white/70 mt-2">Automation Readiness</div>
      </motion.div>
    </div>
  );
}
