"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChartBar, Link2, Zap } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";

const cardIcons = [ChartBar, Link2, Zap];

const DOT_POSITIONS = [
  ["18%", "22%"],
  ["30%", "68%"],
  ["52%", "36%"],
  ["68%", "18%"],
  ["74%", "62%"],
  ["40%", "82%"],
  ["86%", "42%"],
  ["12%", "76%"],
];

const Engines = () => {
  const { fade, stagger, prefersReducedMotion } = useMotionPrefs();
  const copy = homepageCopy.engines;

  return (
    <section className="bg-gradient-to-b from-[#050c17] via-[#04101f] to-[#050c17] py-[200px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={stagger()}
        className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
      >
        <motion.h2
          variants={fade(12)}
          className="text-center font-display text-5xl font-bold text-white md:text-6xl drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
        >
          {copy.headline}
        </motion.h2>

        <motion.div
          variants={stagger(0.18)}
          className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {copy.cards.map((card, index) => {
            const Icon = cardIcons[index] ?? ChartBar;
            return (
              <motion.article
                key={card.title}
                variants={fade(20)}
                className="group relative overflow-hidden rounded-[28px] border border-white/12 bg-white/5 p-10 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100" style={{ background: "radial-gradient(circle at 30% 20%, rgba(0,224,198,0.16), transparent 60%)" }} />
                <div className="pointer-events-none absolute inset-0">
                  {DOT_POSITIONS.map(([top, left], dotIndex) => (
                    <span
                      key={`${card.title}-${dotIndex}`}
                      className={cn(
                        "absolute h-2 w-2 rounded-full bg-[#00E0C6]/30 blur-[1px]",
                        !prefersReducedMotion && "animate-pulse",
                      )}
                      style={{
                        top,
                        left,
                        animationDelay: `${dotIndex * 0.45}s`,
                        animationDuration: `${3.8 + dotIndex * 0.18}s`,
                      }}
                    />
                  ))}
                </div>

                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#00E0C6]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative mt-6 font-display text-2xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="relative mt-4 text-base text-white/70">
                  {card.description}
                </p>
                <Link
                  href="#engines"
                  className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-colors duration-200 hover:text-[#00A86B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]"
                >
                  {copy.cta}
                </Link>
              </motion.article>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Engines;
