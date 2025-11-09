"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2, DollarSign, Users, FileBarChart, Target, TrendingUp } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";

const strategicPillars = [
  {
    icon: DollarSign,
    title: "ROI Elevation",
    description: "Position service around measurable business outcomes, not capabilities.",
  },
  {
    icon: Users,
    title: "Case Storytelling",
    description: "Use real-world success narratives to unlock value-led trust.",
  },
  {
    icon: FileBarChart,
    title: "Self-Qualification",
    description: "Enable visitors to self-assess fit before requesting a consult.",
  },
];

const platformFeatures = [
  {
    icon: CheckCircle2,
    title: "Interactive ROI simulator shows data-input (mockup)",
  },
  {
    icon: CheckCircle2,
    title: "Modular case narratives templates",
  },
  {
    icon: CheckCircle2,
    title: "Auto-qualification questionnaire + discovery call mock",
  },
  {
    icon: CheckCircle2,
    title: "Thought-leadership layout design for authority",
  },
];

const deliverables = [
  {
    icon: Briefcase,
    title: "ROI simulator prototype",
  },
  {
    icon: FileBarChart,
    title: "Service site UX",
  },
  {
    icon: Target,
    title: "Qualification flow",
  },
  {
    icon: Users,
    title: "Case-driven layout components",
  },
];

const projectedOutcomes = [
  {
    metric: "+30%",
    description: "Discovery call rate",
    details: "Projected increase through self-qualification",
  },
  {
    metric: "+15%",
    description: "Lead quality increase",
    details: "Attraction & engagement from pre-vetting UX",
  },
];

export default function CFOAsAServicePage() {
  const { fade, stagger } = useMotionPrefs();

  return (
    <>
      {/* Hero Section */}
      <section className="fx-host relative isolate overflow-hidden min-h-screen bg-gradient-to-b from-[#0a3d3d] via-[#0a2942] to-[#050c17] py-[180px] flex items-center">
        <div className="fx-layer pointer-events-none absolute inset-0 z-0">
          <OrbField className="opacity-90" intensity={1.2} count={12} />
          <DotGrid className="opacity-60" density={32} radius={1.1} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,224,198,0.12)_0%,_rgba(5,12,23,0.8)_70%,_rgba(5,12,23,1)_100%)]" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger()}
          className="relative z-10 flex flex-col w-full items-center justify-center"
        >
          <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white w-full">
            <motion.div variants={fade(12)}>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp hover:gap-3 mb-8"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Case Studies
              </Link>
            </motion.div>

            <motion.div
              variants={fade(18)}
              className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-8"
            >
              <Briefcase className="h-10 w-10" />
            </motion.div>

            <motion.span
              variants={fade(24)}
              className="inline-block mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#00E0C6]"
            >
              CFO Advisory
            </motion.span>

            <motion.h1
              variants={fade(28)}
              className="font-display text-[clamp(48px,6vw,72px)] font-bold leading-[1.05] text-white mb-6"
            >
              CFO-as-a-Service Growth Site Concept
            </motion.h1>

            <motion.p
              variants={fade(32)}
              className="text-xl text-white/80 max-w-3xl mb-8"
            >
              Communicating ROI for{" "}
              <span className="text-[#00E0C6]">digital-era CFO firms.</span>
            </motion.p>

            <motion.div
              variants={fade(36)}
              className="flex flex-wrap gap-3"
            >
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl">
                CFO-Focus
              </span>
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl">
                Lead-Gen
              </span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Challenge Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6"
          >
            The Challenge
          </motion.span>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-6 leading-tight"
          >
            CFO-as-a-Service providers struggle to quantify their value{" "}
            <span className="text-[#00E0C6]">online.</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="text-lg text-white/70 max-w-3xl leading-relaxed"
          >
            Without tangible ROI demonstrations, prospects can't self-assess value fit, leading to misdirected discovery calls and wasted consulting time.
          </motion.p>
        </motion.div>
      </section>

      {/* Strategic Insight Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#04101f] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6"
          >
            Strategic Insight
          </motion.span>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-16"
          >
            Key strategic pillars
          </motion.h2>

          <motion.div
            variants={stagger(0.18)}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            {strategicPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  variants={fade(20)}
                  className="rounded-[28px] border border-white/12 bg-white/5 p-8 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Design Solution Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#071d33] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6"
          >
            Design Solution
          </motion.span>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-16"
          >
            An ROI-first advisory platform
          </motion.h2>

          <motion.div
            variants={stagger(0.14)}
            className="space-y-4"
          >
            {platformFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={fade(20)}
                  className="flex items-start gap-4 rounded-[24px] border border-white/12 bg-white/5 p-6 backdrop-blur-xl shadow-[0_24px_80px_-40px_rgba(5,12,23,0.9)]"
                >
                  <div className="flex-shrink-0 mt-1">
                    <Icon className="h-5 w-5 text-[#00E0C6]" />
                  </div>
                  <p className="text-base text-white/90 leading-relaxed">
                    {feature.title}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Deliverables Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6"
          >
            Deliverables
          </motion.span>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-16"
          >
            What we created
          </motion.h2>

          <motion.div
            variants={stagger(0.14)}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {deliverables.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fade(20)}
                  className="rounded-[24px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/30 to-white/5 p-8 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Projected Outcomes Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#04101f] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6"
          >
            Design-Led KPIs (Modeled Impact)
          </motion.span>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-16"
          >
            Projected outcomes
          </motion.h2>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2"
          >
            {projectedOutcomes.map((outcome) => (
              <motion.div
                key={outcome.metric}
                variants={fade(20)}
                className="rounded-[28px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/30 to-white/5 p-8 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
              >
                <div className="mb-6">
                  <div className="text-6xl font-bold text-[#00E0C6] mb-2">
                    {outcome.metric}
                  </div>
                  <div className="text-lg font-semibold text-white mb-2">
                    {outcome.description}
                  </div>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  {outcome.details}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Design Toolkit Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#071d33] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6"
          >
            Tools & Approach
          </motion.span>

          <motion.h2
            variants={fade(18)}
            className="font-display text-4xl font-bold text-white md:text-5xl mb-6"
          >
            Our design toolkit
          </motion.h2>

          <motion.div
            variants={fade(24)}
            className="flex flex-wrap gap-3 mb-12"
          >
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl">
              Figma
            </span>
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl">
              Notion prototypes
            </span>
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl">
              UX wires
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0a3d3d] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <motion.div
            variants={fade(12)}
            className="rounded-[32px] border border-[#00E0C6]/20 bg-gradient-to-br from-[#0a3d3d]/40 to-white/5 p-12 md:p-16 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(0,224,198,0.3)]"
          >
            <motion.span
              variants={fade(18)}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-[#00E0C6] shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-8"
            >
              Client Feedback
            </motion.span>

            <motion.blockquote
              variants={fade(24)}
              className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-8"
            >
              "Proving that clarity and ROI visualization drive B2B conversions more effectively than broad marketing claims."
            </motion.blockquote>

            <motion.div
              variants={fade(28)}
              className="flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#00E0C6]/30 to-[#00A86B]/30 border border-[#00E0C6]/40" />
              <div>
                <div className="font-semibold text-white">Jennifer Park</div>
                <div className="text-sm text-white/70">CEO, Executive Finance Partners</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0a3d3d] to-[#000000] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
        >
          <motion.h2
            variants={fade(12)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-12"
          >
            Need a{" "}
            <span className="text-[#00E0C6]">conversion platform?</span>
          </motion.h2>

          <motion.div
            variants={fade(18)}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-10 py-4 text-lg font-semibold text-[#041224]",
                "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                "hover:-translate-y-1 hover:scale-[1.01]"
              )}
            >
              Book a Demo Call
              <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
            </Link>

            <Link
              href="/case-studies"
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-10 py-4 text-lg font-semibold text-white",
                "bg-white/5 backdrop-blur-xl transition-all duration-300 ease-gp",
                "hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/10"
              )}
            >
              View More Case Studies
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
