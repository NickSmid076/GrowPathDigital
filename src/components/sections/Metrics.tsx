"use client";

import { motion } from "framer-motion";
import { Clock, LineChart, TrendingUp } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";
import DotGrid from "../fx/DotGrid";

const metricIcons = [TrendingUp, Clock, LineChart];

const Metrics = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.metrics;

  return (
    <section className="fx-host relative isolate overflow-hidden bg-[#040b14] py-[180px]">
      <div className="fx-layer">
        <DotGrid density={22} radius={1} className="opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(12,35,64,0.55)_0%,_rgba(4,11,20,0.95)_75%)]" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -140px" }}
        variants={stagger()}
        className="relative z-10 max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
      >
        <motion.span
          variants={fade(10)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)]"
        >
          {copy.eyebrow}
        </motion.span>

        <motion.p
          variants={fade(18)}
          className="mx-auto mt-7 max-w-3xl text-xl text-white/80"
        >
          {copy.description}
        </motion.p>

        <motion.div
          variants={stagger(0.14)}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {copy.items.map((item, index) => {
            const Icon = metricIcons[index] ?? TrendingUp;
            return (
              <motion.div
                key={item.label}
                variants={fade(22)}
                className="group relative overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.06] p-8 text-left backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 20%, rgba(0,224,198,0.22), transparent 65%)" }} />
                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#00E0C6]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="relative mt-6 flex flex-col gap-3">
                  <span className="text-4xl font-semibold text-white md:text-5xl">
                    {item.value}
                  </span>
                  <span className="text-sm uppercase tracking-[0.24em] text-white/60">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Metrics;
