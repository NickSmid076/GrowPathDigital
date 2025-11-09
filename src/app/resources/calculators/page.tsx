"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Shield, Zap, Users, ArrowRight } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";

const calculators = [
  {
    icon: TrendingUp,
    title: "Revenue Growth Calculator",
    tagline: "See what your next milestone requires.",
    description: "Input your revenue, clients, and conversion rates to project your next target.",
    href: "/resources/calculators/revenue-growth",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconBg: "from-emerald-500 to-teal-500",
  },
  {
    icon: Shield,
    title: "VAT Risk Assessment Tool",
    tagline: "Evaluate your exposure and compliance readiness.",
    description: "Assess risk factors and receive a sample VAT readiness report.",
    href: "/resources/calculators/vat-risk",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconBg: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Automation ROI Estimator",
    tagline: "Measure the value of automation.",
    description: "Estimate cost savings and ROI from automating workflows.",
    href: "/resources/calculators/automation-roi",
    gradient: "from-violet-500/20 to-purple-500/20",
    iconBg: "from-violet-500 to-purple-500",
  },
  {
    icon: Users,
    title: "Lead Generation Simulator",
    tagline: "Simulate your marketing funnel performance.",
    description: "Adjust inputs — leads, conversion, spend — to model outcomes.",
    href: "/resources/calculators/lead-generation",
    gradient: "from-pink-500/20 to-rose-500/20",
    iconBg: "from-pink-500 to-rose-500",
  },
];

export default function CalculatorsPage() {
  const { fade, stagger } = useMotionPrefs();

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#0a2942] via-[#0c1e35] to-[#050c17] py-[140px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,224,198,0.12),transparent_70%)]" />
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger()}
          className="relative z-10 mx-auto w-full max-w-[1040px] px-6 md:px-12 lg:px-[120px]"
        >
          <motion.div
            variants={fade(8)}
            className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent"
          >
            <Calculator className="h-7 w-7 text-[#00E0C6]" />
          </motion.div>

          <motion.h1
            variants={fade(14)}
            className="font-display text-[clamp(42px,5.5vw,64px)] font-bold leading-[1.05] text-white"
          >
            Quantify your{" "}
            <span className="text-[#00E0C6]">growth potential.</span>
          </motion.h1>

          <motion.p
            variants={fade(20)}
            className="mt-6 max-w-[720px] text-lg leading-relaxed text-white/70"
          >
            Interactive calculators that reveal insights into revenue, risk, automation, and lead performance.
          </motion.p>

          <motion.button
            variants={fade(26)}
            className={cn(
              "group mt-10 inline-flex items-center justify-center gap-2 rounded-full",
              "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-3.5 text-base font-semibold text-[#032321]",
              "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.6)] transition-transform duration-200",
              "hover:-translate-y-1 hover:brightness-110"
            )}
          >
            Unlock Full Access
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </section>

      {/* Disclaimer Section */}
      <section className="bg-[#050c17] py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fade(12)}
          className="mx-auto w-full max-w-[1040px] px-6 md:px-12 lg:px-[120px]"
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 px-8 py-6 backdrop-blur-xl">
            <p className="text-center text-sm italic text-white/60">
              "These tools are prototypes built to demonstrate how data and automation can guide smarter business decisions."
            </p>
          </div>
        </motion.div>
      </section>

      {/* Calculators Grid */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0a1929] to-[#050c17] py-[120px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px" }}
          variants={stagger(0.15)}
          className="mx-auto w-full max-w-[1040px] px-6 md:px-12 lg:px-[120px]"
        >
          <div className="grid gap-8 md:grid-cols-2">
            {calculators.map((calc) => {
              const Icon = calc.icon;
              return (
                <motion.article
                  key={calc.title}
                  variants={fade(18)}
                  className="group relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-8 backdrop-blur-xl transition-all duration-300 hover:border-[#00E0C6]/40 hover:-translate-y-2"
                >
                  {/* Background Gradient */}
                  <div className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    calc.gradient
                  )} />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={cn(
                      "mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br",
                      calc.iconBg
                    )}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="mb-2 font-display text-2xl font-bold text-white">
                      {calc.title}
                    </h3>

                    {/* Tagline */}
                    <p className="mb-4 text-sm font-medium text-[#00E0C6]">
                      {calc.tagline}
                    </p>

                    {/* Description */}
                    <p className="mb-6 text-base leading-relaxed text-white/70">
                      {calc.description}
                    </p>

                    {/* CTA */}
                    <Link
                      href={calc.href}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border border-[#00E0C6]/30 bg-[#00E0C6]/10 px-6 py-2.5 text-sm font-semibold text-[#00E0C6]",
                        "transition-all duration-200 hover:border-[#00E0C6]/50 hover:bg-[#00E0C6]/20"
                      )}
                    >
                      Launch Calculator
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Custom Calculator CTA */}
      <section className="bg-gradient-to-b from-[#050c17] to-[#000000] py-[140px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger()}
          className="mx-auto w-full max-w-[1040px] px-6 text-center md:px-12 lg:px-[120px]"
        >
          <motion.h2
            variants={fade(12)}
            className="font-display text-4xl font-bold text-white md:text-5xl"
          >
            Want a custom calculator built for{" "}
            <span className="text-[#00E0C6]">your firm?</span>
          </motion.h2>

          <motion.button
            variants={fade(18)}
            className={cn(
              "group mt-10 inline-flex items-center justify-center gap-2 rounded-full",
              "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-4 text-lg font-semibold text-[#032321]",
              "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.6)] transition-transform duration-200",
              "hover:-translate-y-1 hover:brightness-110"
            )}
          >
            Book a Prototype Call
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </section>
    </>
  );
}
