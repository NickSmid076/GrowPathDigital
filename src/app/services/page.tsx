"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code, Target, Zap, ChartLine, Search, Rocket, Gauge } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";

const approachItems = [
  { label: "Audience" },
  { label: "Media" },
  { label: "Build" },
];

const engines = [
  {
    icon: Code,
    title: "Full-Stack + SEO",
    description:
      "Modern web platforms that aren't just beautiful—they're optimized to attract, engage, and convert the right prospects.",
    gradient: "from-[#00A86B] to-[#00E0C6]",
  },
  {
    icon: Target,
    title: "Lead Generation",
    description:
      "AI-powered systems that identify, capture, and nurture healthcare leads—turning site visits into qualified consultations.",
    gradient: "from-[#00E0C6] to-[#0FA]",
  },
  {
    icon: Zap,
    title: "AI & Automation",
    description:
      "Smart workflows that handle intake, routing, follow-up, and reporting—so your team focuses on high-value interactions.",
    gradient: "from-[#0FA] to-[#00E0C6]",
  },
];

const partnershipPhases = [
  {
    icon: Search,
    title: "Discover",
    description:
      "We audit your current systems, identify growth gaps, and map the exact path to measurable results.",
  },
  {
    icon: Rocket,
    title: "Design",
    description:
      "Blueprint your custom growth system—from site architecture and strategy to automation and analytics.",
  },
  {
    icon: Code,
    title: "Deploy",
    description:
      "Implement, integrate, and launch. Everything synced—from your website to CRM to lead nurture workflows.",
  },
  {
    icon: Gauge,
    title: "Optimize",
    description:
      "Monitor, experiment, and continuously improve—ensuring your system compounds returns month over month.",
  },
];

const results = [
  { value: "+147%", label: "Lead Gen" },
  { value: "-31%", label: "Cost" },
  { value: "$2.2M", label: "Revenue" },
];

const ServicesPage = () => {
  const { fade, stagger } = useMotionPrefs();

  return (
    <>
      {/* Hero Section */}
      <section className="fx-host relative isolate overflow-hidden min-h-screen bg-gradient-to-b from-[#051326] via-[#071d33] to-[#050c17] py-[180px] flex items-center">
        {/* Animated backgrounds */}
        <div className="fx-layer pointer-events-none absolute inset-0 z-0">
          <OrbField className="opacity-90" intensity={1.2} count={12} />
          <DotGrid className="opacity-60" density={32} radius={1.1} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,224,198,0.10)_0%,_rgba(5,12,23,0.8)_70%,_rgba(5,12,23,1)_100%)]" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger()}
          className="relative z-10 flex flex-col w-full items-center justify-center"
        >
          <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white">
            <motion.div
              variants={fade(12)}
              className="inline-flex items-center gap-2 mb-8"
            >
              <span className="h-2 w-2 rounded-full bg-[#00E0C6] animate-pulse" />
              <span className="text-[12px] font-semibold tracking-[0.28em] text-[#00E0C6] uppercase">
                Intelligent Growth Systems for Growth
              </span>
            </motion.div>

            <motion.h1
              variants={fade(20)}
              className="font-display text-[clamp(52px,7vw,76px)] font-bold leading-[1.05] text-white drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
            >
              Every system starts{" "}
              <span className="text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">
                with strategy.
              </span>
            </motion.h1>

            <motion.p
              variants={fade(28)}
              className="mx-auto mt-7 max-w-[820px] text-lg text-white/80 md:text-xl"
            >
              We build connected solutions — from front-end experience to back-end intelligence —
              so your digital presence becomes a measurable growth engine.
            </motion.p>

            <motion.div
              variants={fade(32)}
              className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                  "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-10 py-4 text-lg font-semibold text-[#041224]",
                  "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
                )}
              >
                Build my Growth Strategy
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </Link>

              <Link
                href="#approach"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-10 py-4 text-lg font-semibold text-white",
                  "bg-white/5 backdrop-blur-xl transition-all duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/10"
                )}
              >
                Book a Strategy Call
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Approach Section */}
      <section
        id="approach"
        className="bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] py-[200px]"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
        >
          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold leading-tight text-white md:text-6xl"
          >
            Our approach turns marketing into an{" "}
            <span className="text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">
              integrated system.
            </span>
          </motion.h2>

          <motion.p
            variants={fade(26)}
            className="mx-auto mt-8 max-w-3xl text-lg text-white/70"
          >
            Each service we offer is a component of one connected growth framework. When
            combined, they align your brand, technology, and acquisition — transforming how
            you attract, convert, and retain clients.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="mt-20 flex flex-wrap items-center justify-center gap-8"
          >
            {approachItems.map((item, index) => (
              <motion.div
                key={item.label}
                variants={fade(24)}
                className="flex flex-col items-center gap-4"
              >
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#00E0C6]/40 bg-gradient-to-br from-[#00E0C6]/20 to-transparent backdrop-blur-xl shadow-[0_24px_64px_-32px_rgba(0,224,198,0.6)]">
                  <div className="absolute inset-0 rounded-full bg-[#00E0C6]/10 blur-xl" />
                  <span className="relative text-2xl font-bold text-white">
                    {item.label}
                  </span>
                </div>
                {index < approachItems.length - 1 && (
                  <div className="hidden md:block absolute h-0.5 w-16 bg-gradient-to-r from-[#00E0C6] to-transparent" />
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            variants={fade(28)}
            className="mx-auto mt-16 max-w-2xl text-base text-[#00E0C6] font-medium"
          >
            Strategy and execution in one partnership.
          </motion.p>
        </motion.div>
      </section>

      {/* Three Engines Section */}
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
            The three engines that power{" "}
            <span className="text-[#00E0C6]">your growth.</span>
          </motion.h2>

          <motion.div
            variants={stagger(0.18)}
            className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {engines.map((engine, index) => {
              const Icon = engine.icon;
              return (
                <motion.article
                  key={engine.title}
                  variants={fade(20)}
                  className="group relative overflow-hidden rounded-[28px] border border-white/12 bg-white/5 p-10 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 20%, rgba(0,224,198,0.16), transparent 60%)",
                    }}
                  />
                  <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#00E0C6]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative mt-6 font-display text-2xl font-semibold text-white">
                    {engine.title}
                  </h3>
                  <p className="relative mt-4 text-base text-white/70">
                    {engine.description}
                  </p>
                  <Link
                    href="#engines"
                    className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-colors duration-200 hover:text-[#00A86B]"
                  >
                    View Service →
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Partnership Process Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#071d33] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.h2
            variants={fade(12)}
            className="text-center font-display text-5xl font-bold text-white md:text-6xl mb-6"
          >
            How we partner with our clients.
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            We work like consultants and build like engineers. Every engagement starts with a
            deep understanding of your goals — then we design the systems that deliver them.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {partnershipPhases.map((phase, index) => {
              const Icon = phase.icon;
              return (
                <motion.article
                  key={phase.title}
                  variants={fade(20)}
                  className="relative flex flex-col items-center text-center rounded-[28px] border border-white/12 bg-white/5 p-8 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#00E0C6]/40 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6]">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-4 text-sm text-white/70">{phase.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Results Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
        >
          <motion.h2
            variants={fade(12)}
            className="font-display text-5xl font-bold text-white md:text-6xl"
          >
            Results that prove the{" "}
            <span className="text-[#00E0C6]">system works.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
          >
            Our clients see measurable transformations from day one. Here are client-reported
            metrics after better decisions.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="mt-16 flex flex-wrap items-center justify-center gap-12"
          >
            {results.map((result) => (
              <motion.div
                key={result.label}
                variants={fade(24)}
                className="flex flex-col items-center gap-2 min-w-[180px]"
              >
                <div className="rounded-[24px] border border-white/12 bg-white/5 px-8 py-6 backdrop-blur-xl shadow-[0_24px_64px_-32px_rgba(0,224,198,0.4)]">
                  <span className="block text-5xl font-bold text-[#00E0C6] md:text-6xl">
                    {result.value}
                  </span>
                  <span className="mt-2 block text-sm uppercase tracking-[0.22em] text-white/60">
                    {result.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#071d33] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
        >
          <motion.div
            variants={fade(12)}
            className="inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#00E0C6]/40 bg-gradient-to-br from-[#00E0C6]/20 to-transparent backdrop-blur-xl shadow-[0_24px_64px_-32px_rgba(0,224,198,0.6)] mb-8"
          >
            <Target className="h-10 w-10 text-[#00E0C6]" />
          </motion.div>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl"
          >
            Let's design your{" "}
            <span className="text-[#00E0C6]">growth system.</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
          >
            Tell us about your goals and we'll show you how strategy, technology, and AI can
            accelerate them.
          </motion.p>

          <motion.div
            variants={fade(28)}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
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
              Schedule Free Consultation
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
              Explore Case Studies
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
};

export default ServicesPage;

