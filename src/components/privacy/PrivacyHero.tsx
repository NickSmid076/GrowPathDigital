"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function PrivacyHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-6 mb-16"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-[#00E0C6]">
        <Shield size={16} />
        <span>Privacy & Compliance</span>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
        How We Handle and<br />
        <span className="text-[#00E0C6]">Protect Your Data</span>
      </h1>
      
      <p className="text-xl text-white/70 max-w-2xl mx-auto">
        Built on transparency, privacy, and compliance — worldwide.
      </p>
    </motion.div>
  );
}
