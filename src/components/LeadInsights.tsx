"use client";

import { motion } from "framer-motion";
import { LineChart, Bot, SlidersHorizontal } from "lucide-react";

type Props = { insights: string[] };

const cards = [
  { title: "Optimize Paid–Organic Mix", Icon: LineChart, color: "from-[#00A86B] to-[#00E0C6]" },
  { title: "Automate Nurturing Sequences", Icon: Bot, color: "from-[#00E0C6] to-[#4BE1D6]" },
  { title: "Deploy Personalization Engines", Icon: SlidersHorizontal, color: "from-[#24C4A4] to-[#00E0C6]" },
];

export default function LeadInsights({ insights }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <p className="mb-4 text-center text-sm font-semibold text-white/70">GrowPath Digital Insights</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_36px_-20px_rgba(0,224,198,0.2)]"
          >
            <div className={`mb-3 inline-flex rounded-md bg-gradient-to-r ${c.color} p-2 text-[#04121F]`}> 
              <c.Icon className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold text-white">{c.title}</p>
            <p className="mt-1 text-sm text-white/70">{insights[i] ?? "Actionable recommendation based on your inputs."}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
