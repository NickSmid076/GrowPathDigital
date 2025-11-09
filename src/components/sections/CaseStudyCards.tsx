"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/types/content";
import { useMotionPrefs } from "@/lib/motion";

const CaseStudyCards = () => {
  const { fadeInUp, staggerContainer } = useMotionPrefs();

  return (
    <section className="py-[180px]">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[120px]">
        <motion.div
          className="mb-16 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div className="space-y-4" variants={fadeInUp(16)}>
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-grayLight supports-blur:backdrop-blur-xl">
              Case studies
            </span>
            <h2 className="text-[clamp(36px,4vw,48px)] font-semibold leading-tight text-gp-navy">
              Global teams that trusted us to build compounding revenue engines.
            </h2>
          </motion.div>
          <motion.div variants={fadeInUp(12)}>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-gp-lightgray/60 px-5 py-2.5 text-sm font-semibold text-gp-navy transition duration-200 ease-gp hover:border-gp-emerald hover:text-gp-emerald focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
            >
              View all work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
        <motion.div
          className="grid gap-8 lg:grid-cols-3"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {caseStudies.slice(0, 3).map((study) => (
            <motion.article
              key={study.client}
              variants={fadeInUp(18)}
              className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-[32px] border border-white/20 bg-white/80 p-8 shadow-gp-card transition duration-300 ease-gp hover:-translate-y-2 hover:shadow-[0_56px_120px_-60px_rgba(12,35,64,0.55)] supports-blur:backdrop-blur-2xl"
            >
              <div className="absolute inset-0 opacity-0 transition duration-300 ease-gp group-hover:opacity-100">
                <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-br from-gp-emerald/20 to-gp-teal/16" />
              </div>
              <div className="relative z-10 flex flex-col gap-5">
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-grayLight">
                    {study.sector}
                  </p>
                  <h3 className="text-xl font-semibold text-gp-navy">
                    {study.client}
                  </h3>
                  <p className="text-sm font-medium text-gp-emerald">
                    {study.outcome}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-gp-slate">
                  {study.description}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs font-medium text-gp-slate/75">
                  {study.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="rounded-full border border-white/20 bg-white/75 px-3 py-1"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
                <Link
                  href={study.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gp-emerald transition duration-200 hover:text-gp-teal focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
                >
                  Read the story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudyCards;

