"use client";

import { motion } from "framer-motion";
import { stats } from "@/types/content";
import { useMotionPrefs } from "@/lib/motion";

const Stats = () => {
  const { fadeInUp, staggerContainer } = useMotionPrefs();

  return (
    <section className="py-[180px]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-16 px-6 md:px-12 lg:px-[120px] lg:grid-cols-[0.8fr,1fr]">
        <motion.div
          className="space-y-6"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.span
            className="inline-flex items-center rounded-full border border-white/20 bg-white/65 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-grayLight supports-blur:backdrop-blur-xl"
            variants={fadeInUp(12)}
          >
            Evidence-led impact
          </motion.span>
          <motion.h2
            className="text-[clamp(36px,4vw,48px)] font-semibold leading-tight text-gp-navy"
            variants={fadeInUp(16)}
          >
            Results that compound across pipeline, retention, and lifetime value.
          </motion.h2>
          <motion.p
            className="text-[18px] leading-[1.65] text-gp-slate"
            variants={fadeInUp(16)}
          >
            Growth isn’t a channel problem. It’s an operating-system problem. We
            embed experimentation loops, measurement frameworks, and rituals that
            keep teams shipping with conviction.
          </motion.p>
        </motion.div>
        <motion.div
          className="rounded-[32px] border border-white/20 bg-white/80 p-8 shadow-gp-card supports-blur:backdrop-blur-2xl"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="grid gap-8 md:grid-cols-2">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp(14)} className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.3em] text-gp-grayLight">
                  {stat.label}
                </p>
                <p className="text-3xl font-semibold text-gp-navy">{stat.value}</p>
                <p className="text-sm leading-relaxed text-gp-slate/80">
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;

