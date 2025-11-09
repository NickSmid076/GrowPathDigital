"use client";

import { motion } from "framer-motion";
import { Rocket, CheckCircle, TrendingUp, ArrowDown } from "lucide-react";
import type { Guide } from "@/lib/guidesData";

type GuideCardProps = {
  guide: Guide;
  onClick: () => void;
};

const iconMap = {
  rocket: Rocket,
  "check-circle": CheckCircle,
  "trending-up": TrendingUp,
};

export function GuideCard({ guide, onClick }: GuideCardProps) {
  const Icon = iconMap[guide.icon];

  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition hover:border-[#00E0C6]/30 hover:bg-white/10 hover:shadow-[0_18px_36px_-20px_rgba(0,224,198,0.4)]"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#00E0C6]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#00E0C6]">
        <Icon className="h-3.5 w-3.5" />
        {guide.type}
      </div>
      <h3 className="text-lg font-semibold text-white">{guide.title}</h3>
      <p className="mt-2 text-sm text-white/60">{guide.description}</p>
      <button className="mt-4 flex items-center gap-1.5 text-sm text-[#00A86B] transition group-hover:text-[#00E0C6]">
        Download Guide <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}
