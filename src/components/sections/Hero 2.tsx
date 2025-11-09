"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { stats } from "@/types/content";
import { layout } from "@/lib/tokens";
import { useMotionPrefs } from "@/lib/motion";

const paddingY = `${layout.heroPaddingViewport * 100}vh`;
const gridBackground =
  "radial-gradient(circle at top right, rgba(0,224,198,0.32), transparent 58%), radial-gradient(circle at bottom left, rgba(0,168,107,0.28), transparent 55%)";
const meshBackground =
  "radial-gradient(circle at center, rgba(12,35,64,0.06), transparent 70%)";
const gridOverlay =
  "url(\"data:image/svg+xml,%3Csvg width='160' height='160' viewBox='0 0 160 160' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M159.5 0H0V159.5' stroke='%230C2340' stroke-opacity='0.08' stroke-width='0.5'/%3E%3C/svg%3E\")";

const Hero = () => {
  const { fadeInUp, staggerContainer, prefersReducedMotion } = useMotionPrefs();

  return (
    <section
      className="relative isolate flex min-h-screen items-center overflow-hidden"
      style={{ paddingTop: paddingY, paddingBottom: paddingY }}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: gridBackground }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: meshBackground }}
      />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 md:px-12 lg:px-[120px]">
        <motion.div
          className="flex w-full max-w-[800px] flex-col items-center gap-12 text-center md:items-start md:text-left"
          variants={staggerContainer()}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-slate supports-blur:backdrop-blur-xl"
            variants={fadeInUp(12)}
          >
            Integrated Growth Partner
          </motion.span>
          <motion.h1
            className="text-balance text-[clamp(52px,7vw,76px)] font-semibold leading-[1.05] text-gp-navy"
            variants={fadeInUp(20)}
          >
            Growth systems designed to turn momentum into compounding revenue.
          </motion.h1>
          <motion.p
            className="max-w-[720px] text-[22px] leading-[1.55] text-gp-slate"
            variants={fadeInUp(20)}
          >
            We embed with SaaS and digital teams to orchestrate experimentation,
            lifecycle automation, and performance media so leadership can scale what
            actually moves the business.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4 md:justify-start"
            variants={fadeInUp(24)}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gp-emerald to-gp-teal px-8 py-3 text-sm font-semibold text-[#04121F] shadow-[0_30px_80px_-40px_rgba(0,224,198,0.6)] transition duration-200 ease-gp hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-gp-lightgray/60 px-8 py-3 text-sm font-semibold text-gp-navy transition duration-200 ease-gp hover:border-gp-emerald hover:text-gp-emerald focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
            >
              View case studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <motion.div
            className="w-full max-w-[600px] rounded-3xl border border-white/25 bg-white/75 p-6 shadow-gp-card supports-blur:backdrop-blur-2xl"
            variants={fadeInUp(26)}
          >
            <div className="grid gap-6 md:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2 text-left">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-gp-grayLight">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-gp-navy">
                    {stat.value}
                  </p>
                  <p className="text-sm leading-relaxed text-gp-slate/80">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
        {!prefersReducedMotion && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-20 opacity-35"
            style={{ backgroundImage: gridOverlay }}
          />
        )}
      </div>
    </section>
  );
};

export default Hero;

