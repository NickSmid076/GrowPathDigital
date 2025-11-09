"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Target, Users, Zap, MessagesSquare, ChartLine, RefreshCcw, CheckCircle2 } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";
import FAQSection from "@/components/FAQSection";
import { Button } from "@/components/ui/Button";
import { CTASchema } from "@/components/schema/ActionSchema";

const connectedSystemFeatures = [
  {
    icon: Target,
    title: "Targeted Outreach",
    description:
      "Identify and engage the right prospects with AI-powered targeting and multi-channel campaigns.",
  },
  {
    icon: Users,
    title: "Smart Funnels",
    description:
      "Conversion-optimized landing pages and automated sequences that turn prospects into clients.",
  },
  {
    icon: Zap,
    title: "Nurture Automation",
    description:
      "Intelligent drip campaigns and lead scoring systems that identify ready-to-buy prospects.",
  },
];

const leadSystemPhases = [
  {
    icon: ChartLine,
    title: "Discover",
    description:
      "Map your audience, audit conversions, and identify the high-intent segments worth pursuing.",
  },
  {
    icon: Target,
    title: "Capture",
    description:
      "Design compelling offers and conversion assets — from lead magnets to webinar funnels.",
  },
  {
    icon: MessagesSquare,
    title: "Deploy",
    description:
      "Activate multi-channel campaigns with email, content, and paid media working in sync.",
  },
  {
    icon: RefreshCcw,
    title: "Optimize",
    description:
      "Test, refine, and scale what works — turning paid experiments into predictable pipelines.",
  },
];

const resultsMetrics = [
  {
    label: "+63%",
    description: "More Leads",
    color: "#00E0C6",
  },
  {
    label: "-49%",
    description: "Lower CAC",
    color: "#00A86B",
  },
  {
    label: "3.8×",
    description: "Conversion Rate",
    color: "#0FA",
  },
];

const trustReasons = [
  {
    icon: CheckCircle2,
    title: "Systems Thinking",
    description:
      "We don't just launch campaigns. We build lead engines that compound over time.",
  },
  {
    icon: ChartLine,
    title: "Data Intelligence",
    description:
      "Every prospect interaction feeds analytics that sharpen targeting and personalization.",
  },
  {
    icon: Zap,
    title: "AI-Enhanced Automation",
    description:
      "Smart sequences that adapt to behavior — delivering the right message at the right time.",
  },
  {
    icon: Target,
    title: "Continuous Optimization",
    description:
      "We test, iterate, and optimize campaigns so every dollar drives measurable growth.",
  },
];

export default function LeadGenerationPage() {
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
                AI-Powered Lead Generation
              </span>
            </motion.div>

            <motion.h1
              variants={fade(20)}
              className="font-display text-[clamp(52px,7vw,76px)] font-bold leading-[1.05] text-white drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
            >
              From visibility to{" "}
              <span className="text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">
                predictable growth.
              </span>
            </motion.h1>

            <motion.p
              variants={fade(28)}
              className="mx-auto mt-7 max-w-[820px] text-lg text-white/80 md:text-xl"
            >
              We build lead generation systems that convert marketing dollars into measurable
              pipeline — through targeted campaigns and smart automation.
            </motion.p>

            <motion.div
              variants={fade(32)}
              className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                href="/contact"
                variant="primary"
                size="xl"
                icon={<ArrowRight className="h-5 w-5" />}
                data-cta="book-leadgen-consultation"
                data-location="hero"
              >
                Book a Consultation
              </Button>

              <Button
                href="/lead-simulator"
                variant="secondary"
                size="xl"
                data-cta="simulate-funnel"
                data-location="hero"
              >
                Simulate My Funnel
              </Button>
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
                The Challenge
              </span>
              <h2 className="font-display text-5xl font-bold text-white md:text-6xl leading-tight">
                Most lead generation is{" "}
                <span className="text-[#00E0C6]">guesswork.</span>
              </h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed">
                Scattered campaigns. Leaky funnels. No follow-through. Without connected systems,
                prospects slip away and marketing spend yields unpredictable results.
              </p>
            </motion.div>

            <motion.div
              variants={fade(24)}
              className="rounded-[32px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/20 to-white/2 p-12 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5">
                  <span className="text-sm font-semibold text-white/80">MQLs</span>
                  <span className="text-2xl font-bold text-[#00E0C6]">10,000</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5">
                  <span className="text-sm font-semibold text-white/80">SQLs</span>
                  <span className="text-2xl font-bold text-[#00A86B]">2,750</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5">
                  <span className="text-sm font-semibold text-white/80">Opportunities</span>
                  <span className="text-2xl font-bold text-[#0FA]">1,255</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#00E0C6]/20 bg-[#00E0C6]/5">
                  <span className="text-sm font-semibold text-white/80">Closed Won</span>
                  <span className="text-2xl font-bold text-[#00E0C6]">523</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Connected System Section */}
      <section
        id="system"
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
            A connected system that turns prospects into{" "}
            <span className="text-[#00E0C6]">clients.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            We combine strategy, automation, and data to make lead generation measurable and
            scalable.
          </motion.p>

          <motion.div
            variants={stagger(0.18)}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {connectedSystemFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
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
                    {feature.title}
                  </h3>
                  <p className="relative mt-4 text-base text-white/70">
                    {feature.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.p
            variants={fade(24)}
            className="text-center mt-16 text-[#00E0C6] font-medium text-lg"
          >
            Every interaction, every funnel, every email — designed to deliver value and qualify
            your leads.
          </motion.p>
        </motion.div>
      </section>

      {/* Lead System Process */}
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
            Our lead systems combine human strategy and{" "}
            <span className="text-[#00E0C6]">AI intelligence.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            We turn lead generation into a measurable, self-optimizing system.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {leadSystemPhases.map((phase, index) => {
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
            Results you can <span className="text-[#00E0C6]">measure.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            Our approach delivers consistent, compounding growth across campaigns.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="flex flex-wrap items-center justify-center gap-12"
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
            Why firms trust us with their{" "}
            <span className="text-[#00E0C6]">growth engine.</span>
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
            Predictable growth isn't luck — it's a sustainable.
          </motion.p>
        </motion.div>
      </section>


      {/* SEO Content Section */}
      <section className="bg-[#0C2340] py-24">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-8">
            Lead Generation Systems for Professional Services
          </h2>
          
          <p className="text-lg text-white/80 leading-relaxed mb-6">
            Building a predictable client acquisition pipeline is essential for law firms, accounting practices, and consulting agencies. GrowPath Digital designs end-to-end lead generation systems that combine AI-powered targeting, conversion-optimized funnels, and intelligent nurture automation to deliver qualified prospects consistently—turning your website into a revenue-generating engine.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Why Lead Generation Matters for B2B Professional Services
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Professional services firms rely on trust and expertise to attract clients. Traditional outbound methods (cold calling, generic ads) yield diminishing returns. Modern lead generation combines inbound marketing, SEO-optimized content, LinkedIn outreach, and referral automation to attract prospects actively searching for your services. Our systems integrate with HubSpot, Salesforce, and Pardot to track every touchpoint from first visit to signed contract.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Data-Driven Lead Generation Strategies
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            GrowPath's lead generation approach uses predictive analytics, behavioral tracking, and AI-powered lead scoring to identify high-intent prospects. Whether you're targeting CFOs for advisory services, general counsel for legal support, or business owners for accounting, our systems personalize outreach based on firmographic data, content engagement, and intent signals. Result: higher conversion rates, shorter sales cycles, and better client fit.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            What Makes GrowPath's Lead Generation Unique
          </h3>
          <ul className="list-disc list-inside text-white/80 space-y-3 mb-6">
            <li><strong>Multi-channel integration:</strong> Combine SEO, LinkedIn, email, and referral automation into one unified growth system.</li>
            <li><strong>Conversion-optimized funnels:</strong> Landing pages, forms, and CTAs designed for professional services buyers—not ecommerce shoppers.</li>
            <li><strong>AI lead scoring:</strong> Automatically prioritize prospects based on engagement, fit, and buying signals to focus your team's time on ready-to-buy leads.</li>
            <li><strong>Full-funnel tracking:</strong> Measure ROI from first click to closed deal with attribution modeling and pipeline analytics.</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Expected Results and ROI
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Typical results: <strong>15-40 qualified leads/month for law firms</strong>, <strong>20-60 for accounting practices</strong>, and <strong>30-80 for consulting agencies</strong>—with 15-30% conversion rates. Most firms see ROI within 90-120 days. Integrate lead generation with our{" "}
            <Link href="/services/ai-automation" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              AI automation systems
            </Link>{" "}
            for intelligent lead routing and nurture workflows, or combine with{" "}
            <Link href="/services/fullstack" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              full-stack development
            </Link>{" "}
            for custom client portals and self-service tools.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Implementation Timeline and Support
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Most lead generation systems launch within <strong>8-12 weeks</strong>, including strategy, content creation, landing page development, automation setup, and analytics integration. Quick-win campaigns (LinkedIn outreach, SEO content) can start generating leads within 4-6 weeks. We provide ongoing optimization, A/B testing, and monthly performance reviews to continuously improve conversion rates.
          </p>

          <div className="mt-12 p-8 bg-gradient-to-r from-gp-emerald/10 to-gp-teal/10 border border-gp-teal/30 rounded-2xl">
            <p className="text-lg text-white font-medium mb-4">
              Ready to build a predictable client acquisition pipeline?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gp-emerald to-gp-teal px-6 py-3 rounded-full text-white font-semibold hover:brightness-110 transition-all"
            >
              Get Your Lead Generation Roadmap
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection
        faqs={[
          {
            question: "What is the best lead generation strategy for law firms?",
            answer: "The most effective lead generation for law firms combines SEO-optimized content marketing, targeted LinkedIn outreach, referral automation, and conversion-focused landing pages with automated nurture sequences. This builds trust and attracts prospects actively searching for legal services.",
          },
          {
            question: "How much does professional services lead generation cost?",
            answer: "Lead generation systems typically range from $3,000-$15,000/month depending on campaign complexity, channels used, and lead volume targets. Most firms see ROI within 90-120 days as the system compounds over time.",
          },
          {
            question: "How many leads can I expect per month?",
            answer: "Lead volume varies by industry and budget. Typical results: 15-40 qualified leads/month for law firms, 20-60 for accounting practices, and 30-80 for consulting agencies—with 15-30% conversion rates to signed clients.",
          },
          {
            question: "Do you guarantee lead quality?",
            answer: "We use AI-powered lead scoring, qualification criteria, and intent signals to ensure leads match your ideal client profile. All systems include real-time quality monitoring and optimization to continuously improve fit and conversion rates.",
          },
          {
            question: "How long until I see results?",
            answer: "Quick-win campaigns (LinkedIn outreach, SEO content) start generating leads within 4-6 weeks. Full systems (multi-channel, nurture automation) typically show measurable ROI within 90-120 days as content gains traction and automation scales.",
          },
          {
            question: "Can you integrate with my existing CRM?",
            answer: "Yes. Our lead generation systems integrate seamlessly with HubSpot, Salesforce, Pardot, Pipedrive, and other major CRMs. We ensure all lead data, engagement tracking, and attribution flows directly into your existing tools.",
          },
        ]}
      />


      {/* SEO Content Section */}
      <section className="bg-[#0C2340] py-24">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-8">
            Lead Generation Systems for Professional Services
          </h2>
          
          <p className="text-lg text-white/80 leading-relaxed mb-6">
            Building a predictable client acquisition pipeline is essential for law firms, accounting practices, and consulting agencies. GrowPath Digital designs end-to-end lead generation systems that combine AI-powered targeting, conversion-optimized funnels, and intelligent nurture automation to deliver qualified prospects consistently—turning your website into a revenue-generating engine.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Why Lead Generation Matters for B2B Professional Services
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Professional services firms rely on trust and expertise to attract clients. Traditional outbound methods (cold calling, generic ads) yield diminishing returns. Modern lead generation combines inbound marketing, SEO-optimized content, LinkedIn outreach, and referral automation to attract prospects actively searching for your services. Our systems integrate with HubSpot, Salesforce, and Pardot to track every touchpoint from first visit to signed contract.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Data-Driven Lead Generation Strategies
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            GrowPath's lead generation approach uses predictive analytics, behavioral tracking, and AI-powered lead scoring to identify high-intent prospects. Whether you're targeting CFOs for advisory services, general counsel for legal support, or business owners for accounting, our systems personalize outreach based on firmographic data, content engagement, and intent signals. Result: higher conversion rates, shorter sales cycles, and better client fit.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            What Makes GrowPath's Lead Generation Unique
          </h3>
          <ul className="list-disc list-inside text-white/80 space-y-3 mb-6">
            <li><strong>Multi-channel integration:</strong> Combine SEO, LinkedIn, email, and referral automation into one unified growth system.</li>
            <li><strong>Conversion-optimized funnels:</strong> Landing pages, forms, and CTAs designed for professional services buyers—not ecommerce shoppers.</li>
            <li><strong>AI lead scoring:</strong> Automatically prioritize prospects based on engagement, fit, and buying signals to focus your team's time on ready-to-buy leads.</li>
            <li><strong>Full-funnel tracking:</strong> Measure ROI from first click to closed deal with attribution modeling and pipeline analytics.</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Expected Results and ROI
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Typical results: <strong>15-40 qualified leads/month for law firms</strong>, <strong>20-60 for accounting practices</strong>, and <strong>30-80 for consulting agencies</strong>—with 15-30% conversion rates. Most firms see ROI within 90-120 days. Integrate lead generation with our{" "}
            <Link href="/services/ai-automation" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              AI automation systems
            </Link>{" "}
            for intelligent lead routing and nurture workflows, or combine with{" "}
            <Link href="/services/fullstack" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              full-stack development
            </Link>{" "}
            for custom client portals and self-service tools.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Implementation Timeline and Support
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Most lead generation systems launch within <strong>8-12 weeks</strong>, including strategy, content creation, landing page development, automation setup, and analytics integration. Quick-win campaigns (LinkedIn outreach, SEO content) can start generating leads within 4-6 weeks. We provide ongoing optimization, A/B testing, and monthly performance reviews to continuously improve conversion rates.
          </p>

          <div className="mt-12 p-8 bg-gradient-to-r from-gp-emerald/10 to-gp-teal/10 border border-gp-teal/30 rounded-2xl">
            <p className="text-lg text-white font-medium mb-4">
              Ready to build a predictable client acquisition pipeline?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gp-emerald to-gp-teal px-6 py-3 rounded-full text-white font-semibold hover:brightness-110 transition-all"
            >
              Get Your Lead Generation Roadmap
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection
        faqs={[
          {
            question: "What is the best lead generation strategy for law firms?",
            answer: "The most effective lead generation for law firms combines SEO-optimized content marketing, targeted LinkedIn outreach, referral automation, and conversion-focused landing pages with automated nurture sequences. This builds trust and attracts prospects actively searching for legal services.",
          },
          {
            question: "How much does professional services lead generation cost?",
            answer: "Lead generation systems typically range from $3,000-$15,000/month depending on campaign complexity, channels used, and lead volume targets. Most firms see ROI within 90-120 days as the system compounds over time.",
          },
          {
            question: "How many leads can I expect per month?",
            answer: "Lead volume varies by industry and budget. Typical results: 15-40 qualified leads/month for law firms, 20-60 for accounting practices, and 30-80 for consulting agencies—with 15-30% conversion rates to signed clients.",
          },
          {
            question: "Do you guarantee lead quality?",
            answer: "We use AI-powered lead scoring, qualification criteria, and intent signals to ensure leads match your ideal client profile. All systems include real-time quality monitoring and optimization to continuously improve fit and conversion rates.",
          },
          {
            question: "How long until I see results?",
            answer: "Quick-win campaigns (LinkedIn outreach, SEO content) start generating leads within 4-6 weeks. Full systems (multi-channel, nurture automation) typically show measurable ROI within 90-120 days as content gains traction and automation scales.",
          },
          {
            question: "Can you integrate with my existing CRM?",
            answer: "Yes. Our lead generation systems integrate seamlessly with HubSpot, Salesforce, Pardot, Pipedrive, and other major CRMs. We ensure all lead data, engagement tracking, and attribution flows directly into your existing tools.",
          },
        ]}
      />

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
            <Target className="h-10 w-10 text-[#00E0C6]" />
          </motion.div>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl"
          >
            Ready to build your{" "}
            <span className="text-[#00E0C6]">lead-generation engine?</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
          >
            Let's design a high-converting digital ecosystem perfectly tailored to your firm.
          </motion.p>

          <motion.div
            variants={fade(28)}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              href="/contact"
              variant="primary"
              size="xl"
              icon={<ArrowRight className="h-5 w-5" />}
              data-cta="get-lead-roadmap"
              data-location="final-cta"
            >
              Get Lead Roadmap
            </Button>

            <Button
              href="/case-studies"
              variant="secondary"
              size="xl"
              data-cta="view-case-studies"
              data-location="final-cta"
            >
              View Case Studies
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Schema Markup */}
      <CTASchema ctas={[
        { name: "Book Lead Generation Consultation", href: "/contact", description: "Schedule a consultation to discuss lead generation strategies" },
        { name: "Simulate Lead Funnel", href: "/lead-simulator", description: "Test and simulate your lead generation funnel performance" },
      ]} />
    </>
  );
}
