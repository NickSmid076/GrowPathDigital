"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";

const particlePositions = [
  ["18%", "24%"],
  ["32%", "68%"],
  ["48%", "16%"],
  ["60%", "54%"],
  ["78%", "30%"],
  ["86%", "72%"],
];

const FinalCTA = () => {
  const { fade, prefersReducedMotion } = useMotionPrefs();
  const copy = homepageCopy.finalCta;

  return (
    <section className="fx-host relative isolate overflow-hidden bg-gradient-to-b from-[#03070d] via-[#02050a] to-[#03070d] py-[180px]">
      <div className="fx-layer">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,224,198,0.12),_transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(12,35,64,0.4),_rgba(2,5,10,0.95)_70%)]" />
        <div className="absolute inset-0">
          {particlePositions.map(([top, left], index) => (
            <span
              key={`${top}-${left}`}
              className={cn(
                "absolute h-3 w-3 rounded-full bg-[#00E0C6]/30 blur-[1px]",
                !prefersReducedMotion && "animate-pulse",
              )}
              style={{
                top,
                left,
                animationDuration: `${4.5 + index * 0.35}s`,
                animationDelay: `${index * 0.4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={fade(12)}
        className="relative z-10"
      >
        <div className="mx-auto max-w-[960px] rounded-[36px] border border-white/10 bg-white/5 p-16 text-center text-white backdrop-blur-2xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]">
          <span className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
            {copy.eyebrow}
          </span>
          <h3 className="mt-6 font-display text-4xl font-semibold text-white md:text-5xl">
            {copy.headline}
          </h3>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-white/70">
            {copy.description}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#start"
              className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-3 text-base font-semibold text-[#041224]",
                "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                "hover:-translate-y-1 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02050a]",
              )}
            >
              {copy.primary}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
            </Link>
            <Link
              href="#systems"
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-3 text-base font-semibold text-white",
                "bg-white/5 backdrop-blur-xl transition-all duration-300 ease-gp",
                "hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02050a]",
              )}
            >
              {copy.secondary}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
