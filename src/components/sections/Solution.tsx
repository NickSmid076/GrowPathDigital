"use client";

import { motion } from "framer-motion";
import { Bolt, LineChart, Sparkles } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";

const tileIcons = [Sparkles, Bolt, LineChart];

const Solution = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.solution;

  return (
    <section className="bg-[#050c17] py-[180px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={stagger()}
        className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
      >
        <motion.span
          variants={fade(10)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)]"
        >
          {copy.eyebrow}
        </motion.span>

        <motion.h2
          variants={fade(18)}
          className="mt-10 text-balance font-display text-5xl font-bold leading-tight text-white md:text-6xl"
        >
          <span className="block">{copy.headline}</span>
          <span className="block text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">{copy.accent}</span>
        </motion.h2>

        <motion.p
          variants={fade(26)}
          className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
        >
          {copy.description}
        </motion.p>

        <motion.div
          variants={stagger(0.12)}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {copy.tiles.map((tile, index) => {
            const Icon = tileIcons[index] ?? Sparkles;
            return (
              <motion.div
                key={tile.title}
                variants={fade(24)}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-8 text-left backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#00E0C6]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-5 font-display text-xl font-semibold text-white">
                  {tile.title}
                </h3>
                <p className="relative mt-3 text-sm text-white/70">
                  {tile.description}
                </p>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 translate-y-12 bg-[radial-gradient(circle_at_bottom,_rgba(0,224,198,0.18)_0%,_transparent_68%)] opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Solution;
