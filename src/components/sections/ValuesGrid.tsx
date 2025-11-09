"use client";

import { motion } from "framer-motion";
import { Activity, Radar, ShieldCheck, Users } from "lucide-react";
import { values } from "@/types/content";
import { useMotionPrefs } from "@/lib/motion";

const iconMap = {
  users: Users,
  radar: Radar,
  activity: Activity,
  "shield-check": ShieldCheck,
} as const;

const ValuesGrid = () => {
  const { fadeInUp, staggerContainer } = useMotionPrefs();

  return (
    <section className="py-[180px]">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[120px]">
        <motion.div
          className="mb-16 max-w-[640px] space-y-6"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="inline-flex items-center rounded-full border border-white/20 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-grayLight supports-blur:backdrop-blur-xl"
            variants={fadeInUp(12)}
          >
            Principles
          </motion.span>
          <motion.h2
            className="text-[clamp(36px,4vw,48px)] font-semibold leading-tight text-gp-navy"
            variants={fadeInUp(16)}
          >
            The values that shape how we operate inside your organisation.
          </motion.h2>
          <motion.p
            className="text-[18px] leading-[1.65] text-gp-slate"
            variants={fadeInUp(16)}
          >
            These commitments ensure we build trust quickly, deliver clarity, and leave
            teams stronger than we found them.
          </motion.p>
        </motion.div>
        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {values.map((value) => {
            const Icon =
              iconMap[
                value.icon as keyof typeof iconMap
              ] ?? iconMap.activity;
            return (
              <motion.article
                key={value.title}
                variants={fadeInUp(16)}
                className="group relative overflow-hidden rounded-[32px] border border-white/20 bg-white/75 p-8 shadow-gp-soft transition duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_48px_120px_-64px_rgba(12,35,64,0.55)] supports-blur:backdrop-blur-2xl"
              >
                <div className="absolute inset-0 opacity-0 transition duration-300 ease-gp group-hover:opacity-100">
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-br from-gp-emerald/22 to-gp-teal/18" />
                </div>
                <div className="relative z-10 flex flex-col gap-5">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gp-emerald/15 to-gp-teal/15 text-gp-emerald shadow-[0_20px_60px_-32px_rgba(0,224,198,0.6)]">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-xl font-semibold text-gp-navy">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gp-slate">
                    {value.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesGrid;

