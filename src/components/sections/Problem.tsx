"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, LineChart, Link2 } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";

const statIcons = [LineChart, Clock, Link2];

const Problem = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.problem;

  return (
    <section className="bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] py-[200px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={stagger()}
        className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
      >
        <motion.span
          variants={fade(10)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(255,107,107,0.08)]"
        >
          {copy.eyebrow}
        </motion.span>

        <motion.h2
          variants={fade(18)}
          className="mt-10 text-balance font-display text-5xl font-bold leading-tight text-white md:text-6xl"
        >
          <span className="block">{copy.heading}</span>
          <span className="block text-[#FF6B6B] drop-shadow-[0_4px_32px_rgba(255,107,107,0.30)]">{copy.accent}</span>
        </motion.h2>

        <motion.p
          variants={fade(26)}
          className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
        >
          {copy.description}
        </motion.p>

        <motion.div variants={stagger(0.16)} className="mt-16 grid gap-6 md:grid-cols-3">
          {copy.stats.map((stat, index) => {
            const Icon = statIcons[index] ?? LineChart;
            const isCenter = index === 1;
            return (
              <motion.div
                key={stat.label}
                variants={fade(24)}
                className="group relative overflow-hidden rounded-[28px] border border-white/15 bg-white/5 p-8 text-left backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 30%, rgba(0,224,198,0.2), transparent 60%)",
                  }}
                />
                <div
                  className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 ${
                    isCenter ? "bg-[#00E0C6]/20" : "bg-white/10"
                  } text-white`
                  }
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="relative mt-6 flex flex-col gap-1">
                  <span className="text-4xl font-semibold text-white md:text-5xl">
                    {stat.value}
                  </span>
                  <span className="text-sm uppercase tracking-[0.22em] text-white/60">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div variants={fade(24)} className="mt-10">
          <Link
            href="#solution"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-colors duration-200 hover:text-[#00A86B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]"
          >
            {copy.link}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Problem;
