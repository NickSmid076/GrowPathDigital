"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Zap, Clock, Database, BarChart3, Cog, MessageSquare, CheckCircle2, TrendingUp } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";

const automationCapabilities = [
  {
    icon: Brain,
    title: "AI Agent Systems",
    description:
      "Deploy intelligent agents that handle complex workflows autonomously — from lead qualification to customer support.",
  },
  {
    icon: Database,
    title: "Process Automation",
    description:
      "Connect your tech stack with smart workflows that reduce manual work and eliminate repetitive tasks.",
  },
  {
    icon: BarChart3,
    title: "Dynamic Dashboards",
    description:
      "Real-time performance tracking with AI-powered insights that surface opportunities and flag anomalies.",
  },
];

const automationProcess = [
  {
    icon: Cog,
    title: "Map",
    description:
      "Audit your operations to identify bottlenecks, repetitive processes, and automation opportunities.",
  },
  {
    icon: Brain,
    title: "Model",
    description:
      "Design AI agents and automation workflows tailored to your business rules and customer journeys.",
  },
  {
    icon: Zap,
    title: "Integrate",
    description:
      "Connect systems, deploy agents, and activate automation across your marketing and sales stack.",
  },
  {
    icon: TrendingUp,
    title: "Optimize",
    description:
      "Monitor performance, refine AI models, and scale what delivers measurable business impact.",
  },
];

const aiCapabilities = [
  {
    icon: MessageSquare,
    title: "Conversational AI",
    description:
      "Smart chatbots and virtual assistants that qualify leads, answer questions, and book meetings 24/7.",
  },
  {
    icon: Brain,
    title: "Intelligent Decisioning",
    description:
      "AI models that route leads, personalize content, and optimize campaigns based on real-time behavior.",
  },
  {
    icon: Database,
    title: "Revenue Insights",
    description:
      "Predictive analytics that forecast pipeline health, identify churn risk, and surface expansion opportunities.",
  },
  {
    icon: Cog,
    title: "Business Intelligence",
    description:
      "Automated reporting and anomaly detection that keeps teams informed without manual data pulls.",
  },
  {
    icon: Zap,
    title: "Lead Enrichment",
    description:
      "Automatically enhance prospect records with firmographic data, intent signals, and behavioral insights.",
  },
  {
    icon: BarChart3,
    title: "Smart Segmentation",
    description:
      "AI-driven audience clustering that identifies high-value segments and personalizes messaging at scale.",
  },
];

const trustReasons = [
  {
    icon: CheckCircle2,
    title: "Seamless Integration",
    description:
      "We work with your existing tech stack — from CRMs to marketing automation platforms.",
  },
  {
    icon: Clock,
    title: "Fast Time-to-Value",
    description:
      "Get working automation in weeks, not months. We prioritize quick wins that deliver immediate ROI.",
  },
  {
    icon: Brain,
    title: "Custom-Built AI",
    description:
      "No one-size-fits-all solutions. Every agent and workflow is tailored to your business logic.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning",
    description:
      "Our AI systems improve over time, learning from every interaction to get smarter and more efficient.",
  },
];

const resultsMetrics = [
  {
    label: "-69%",
    description: "Manual Work",
    color: "#00E0C6",
  },
  {
    label: "+58%",
    description: "Team Efficiency",
    color: "#00A86B",
  },
  {
    label: "4.0×",
    description: "Response Speed",
    color: "#0FA",
  },
];

export default function AIAutomationPage() {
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
          <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white">
            <motion.div
              variants={fade(12)}
              className="inline-flex items-center gap-2 mb-8"
            >
              <span className="h-2 w-2 rounded-full bg-[#00E0C6] animate-pulse" />
              <span className="text-[12px] font-semibold tracking-[0.28em] text-[#00E0C6] uppercase">
                AI Automation & Agents
              </span>
            </motion.div>

            <motion.h1
              variants={fade(20)}
              className="font-display text-[clamp(52px,7vw,76px)] font-bold leading-[1.05] text-white drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
            >
              Intelligence that works{" "}
              <span className="text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">
                while you sleep.
              </span>
            </motion.h1>

            <motion.p
              variants={fade(28)}
              className="mx-auto mt-7 max-w-[820px] text-lg text-white/80 md:text-xl"
            >
              We design AI agents and automation systems that work 24/7 — freeing your team to focus on strategy, not repetitive tasks.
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
                Automate Your Growth
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </Link>

              <Link
                href="#capabilities"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-10 py-4 text-lg font-semibold text-white",
                  "bg-white/5 backdrop-blur-xl transition-all duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/10"
                )}
              >
                Explore Capabilities
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <motion.div variants={fade(18)} className="text-white">
              <span className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6">
                The Problem
              </span>
              <h2 className="font-display text-5xl font-bold text-white md:text-6xl leading-tight">
                Manual work limits{" "}
                <span className="text-[#00E0C6]">growth.</span>
              </h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed">
                When teams spend hours on data entry, lead routing, and reporting — strategic work gets delayed. Growth stalls while talented people handle tasks machines should own.
              </p>
            </motion.div>

            <motion.div
              variants={fade(24)}
              className="rounded-[32px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/20 to-white/2 p-16 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] flex items-center justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#00E0C6]/20 blur-3xl" />
                <div className="relative flex flex-col items-center">
                  <Clock className="h-24 w-24 text-[#00E0C6] mb-6" />
                  <p className="text-6xl font-bold text-[#00E0C6] mb-2">24/7</p>
                  <p className="text-sm uppercase tracking-[0.22em] text-white/70">Always Working</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Automation Capabilities Section */}
      <section
        id="capabilities"
        className="bg-gradient-to-b from-[#050c17] via-[#04101f] to-[#050c17] py-[200px]"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
        >
          <motion.h2
            variants={fade(12)}
            className="text-center font-display text-5xl font-bold text-white md:text-6xl drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)] mb-6"
          >
            Your 24/7 digital{" "}
            <span className="text-[#00E0C6]">teammate.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            We build AI systems that handle complex workflows, qualify leads, and surface insights — so your team can focus on what humans do best.
          </motion.p>

          <motion.div
            variants={stagger(0.18)}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {automationCapabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <motion.article
                  key={capability.title}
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
                    {capability.title}
                  </h3>
                  <p className="relative mt-4 text-base text-white/70">
                    {capability.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.p
            variants={fade(24)}
            className="text-center mt-16 text-[#00E0C6] font-medium text-lg"
          >
            Our AI systems don't replace humans — they amplify them.
          </motion.p>
        </motion.div>
      </section>

      {/* Automation Blueprint Section */}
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
            From data to decisions —{" "}
            <span className="text-[#00E0C6]">our automation blueprint.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            We combine engineering precision with business intelligence.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {automationProcess.map((phase) => {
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

      {/* Automation Results Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[200px]">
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
            Automation that compounds{" "}
            <span className="text-[#00E0C6]">your results.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            Automation doesn't replace strategy — it amplifies execution. Our clients scale faster because their teams focus on high-impact work while AI handles the rest.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="flex flex-wrap items-center justify-center gap-12 mb-20"
          >
            {resultsMetrics.map((metric) => (
              <motion.div
                key={metric.label}
                variants={fade(24)}
                className="flex flex-col items-center gap-2 min-w-[200px]"
              >
                <div className="rounded-[24px] border-2 border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/10 to-transparent px-10 py-8 backdrop-blur-xl shadow-[0_24px_64px_-32px_rgba(0,224,198,0.4)]">
                  <span className="block text-6xl font-bold text-[#00E0C6] md:text-7xl text-center">
                    {metric.label}
                  </span>
                  <span className="mt-3 block text-sm uppercase tracking-[0.22em] text-white/70 text-center">
                    {metric.description}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fade(28)}
            className="rounded-[32px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/20 to-white/2 p-12 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
          >
            <h3 className="text-center font-display text-3xl font-bold text-white mb-4">
              AI Performance Dashboard
            </h3>
            <p className="text-center text-white/70 mb-8">
              Real-time visibility into every automated system and AI agent.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-white/80">Lead Qualification</span>
                  <Zap className="h-5 w-5 text-[#00E0C6]" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Processed</span>
                    <span className="font-mono text-[#00E0C6]">12,847</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[89%] rounded-full bg-gradient-to-r from-[#00A86B] to-[#00E0C6]" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-white/80">Email Automation</span>
                  <MessageSquare className="h-5 w-5 text-[#00A86B]" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Sent Today</span>
                    <span className="font-mono text-[#00A86B]">4,521</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-[#00A86B] to-[#0FA]" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-white/80">Data Enrichment</span>
                  <Database className="h-5 w-5 text-[#0FA]" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Records Updated</span>
                    <span className="font-mono text-[#0FA]">8,392</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#00E0C6] to-[#0FA]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* AI Capabilities Grid */}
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
            className="text-center font-display text-5xl font-bold text-white md:text-6xl mb-16"
          >
            What AI can do for{" "}
            <span className="text-[#00E0C6]">your firm.</span>
          </motion.h2>

          <motion.div
            variants={stagger(0.12)}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {aiCapabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <motion.article
                  key={capability.title}
                  variants={fade(18)}
                  className="flex gap-4 rounded-[28px] border border-white/12 bg-white/5 p-6 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-1"
                >
                  <div className="flex-shrink-0">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#00E0C6]/40 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white mb-2">
                      {capability.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {capability.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.p
            variants={fade(24)}
            className="text-center mt-16 text-[#00E0C6] font-medium"
          >
            If it's logic, let's use automation AI.
          </motion.p>
        </motion.div>
      </section>

      {/* Trust Section */}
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
            className="text-center font-display text-5xl font-bold text-white md:text-6xl mb-16"
          >
            Why GrowPath for{" "}
            <span className="text-[#00E0C6]">AI Automation.</span>
          </motion.h2>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2"
          >
            {trustReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <motion.article
                  key={reason.title}
                  variants={fade(20)}
                  className="flex gap-6 rounded-[28px] border border-white/12 bg-white/5 p-8 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2"
                >
                  <div className="flex-shrink-0">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#00E0C6]/40 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6]">
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white mb-3">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.p
            variants={fade(24)}
            className="text-center mt-16 text-[#00E0C6] font-medium"
          >
            Intelligence designed around your business — not the other way around.
          </motion.p>
        </motion.div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0a3d3d] to-[#000000] py-[200px]">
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
            <Brain className="h-10 w-10 text-[#00E0C6]" />
          </motion.div>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl"
          >
            Ready to{" "}
            <span className="text-[#00E0C6]">scale intelligently?</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
          >
            Let's design AI automation that compounds your impact — without adding headcount or burning out your team.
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
              Get AI Roadmap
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
              View Case Studies
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
