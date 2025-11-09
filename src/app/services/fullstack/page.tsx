"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Database, Search, Lightbulb, Wrench, Rocket, Zap, Target } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";
import FAQSection from "@/components/FAQSection";
import { Button } from "@/components/ui/Button";
import { CTASchema } from "@/components/schema/ActionSchema";

const developmentServices = [
  {
    icon: Code2,
    title: "Front-End Engine",
    description:
      "React, Next.js, and modern frameworks built for speed, accessibility, and conversion optimization.",
  },
  {
    icon: Database,
    title: "Back-End Architecture",
    description:
      "Scalable APIs, databases, and integrations engineered to handle growth without breaking.",
  },
  {
    icon: Search,
    title: "SEO & Performance Layer",
    description:
      "Technical SEO, site speed optimization, and structured data to dominate organic search.",
  },
];

const precisionPhases = [
  {
    icon: Lightbulb,
    title: "Discover & Design",
    description:
      "Audit your business model, map user journeys, and blueprint the ideal tech stack.",
  },
  {
    icon: Wrench,
    title: "Design & Prototype",
    description:
      "Create a pixel-perfect design system that reflects your brand and drives action.",
  },
  {
    icon: Rocket,
    title: "Develop & Optimize",
    description:
      "Build, test, and deploy your platform with continuous optimization and performance monitoring.",
  },
  {
    icon: Zap,
    title: "Test & Launch",
    description:
      "Quality assurance, speed testing, analytics, and a flawless go-live experience.",
  },
];

const performanceMetrics = [
  {
    label: "+25% Faster Load Times",
    value: "25%",
    color: "#00E0C6",
  },
  {
    label: "+62% Organic Traffic",
    value: "62%",
    color: "#00A86B",
  },
  {
    label: "70% in Lead Conversions",
    value: "70%",
    color: "#0FA",
  },
];

const whyChooseReasons = [
  {
    icon: Code2,
    title: "Strategic Engineering",
    description:
      "We think with your business model in mind — not just code. Every feature is built to drive measurable growth.",
  },
  {
    icon: Zap,
    title: "SEO Built-In",
    description:
      "Search engines love fast, structured sites — we make sure yours is optimized from day one.",
  },
  {
    icon: Rocket,
    title: "Future-Ready Architecture",
    description:
      "Modern stacks and integrations that scale with your ambitions — no rebuilds needed.",
  },
  {
    icon: Target,
    title: "End-to-End Delivery",
    description:
      "From wireframes to go-live, we handle the entire process — so you stay focused on growth.",
  },
];

export default function FullStackServicePage() {
  const { fade, stagger } = useMotionPrefs();

  return (
    <>
      {/* Hero Section */}
      <section className="fx-host relative isolate overflow-hidden min-h-screen bg-gradient-to-b from-[#051326] via-[#0a2942] to-[#050c17] py-[180px] flex items-center">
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
                Full-Stack Development + SEO
              </span>
            </motion.div>

            <motion.h1
              variants={fade(20)}
              className="font-display text-[clamp(52px,7vw,76px)] font-bold leading-[1.05] text-white drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
            >
              Build a foundation{" "}
              <span className="text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">
                engineered for growth.
              </span>
            </motion.h1>

            <motion.p
              variants={fade(28)}
              className="mx-auto mt-7 max-w-[820px] text-lg text-white/80 md:text-xl"
            >
              From concept to code to SEO—we craft intelligent web platforms that attract, engage,
              and convert the right audience. Built with stack.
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
                data-cta="get-fullstack-quote"
                data-location="hero"
              >
                Get a Quote
              </Button>

              <Button
                href="/services/lead-generation"
                variant="secondary"
                size="xl"
                data-cta="see-related-services"
                data-location="hero"
              >
                See Related Services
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
                The Problem We Solve
              </span>
              <h2 className="font-display text-5xl font-bold text-white md:text-6xl leading-tight">
                Most websites look good. Few actually grow your{" "}
                <span className="text-[#00E0C6]">business.</span>
              </h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed">
                Many firms invest in expensive redesigns that look polished but don't deliver
                measurable growth. We build intelligent digital foundations where every pixel,
                line of code, and structural choice is calibrated for results.
              </p>
            </motion.div>

            <motion.div
              variants={fade(24)}
              className="rounded-[32px] border border-white/12 bg-gradient-to-br from-white/8 to-white/2 p-12 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
            >
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6B6B]/30 bg-[#FF6B6B]/10 text-[#FF6B6B]">
                    <span className="text-2xl font-bold">✗</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Sites that don't convert
                    </h3>
                    <p className="text-sm text-white/60">
                      Beautiful designs that fail to capture leads or guide visitors to action.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6B6B]/30 bg-[#FF6B6B]/10 text-[#FF6B6B]">
                    <span className="text-2xl font-bold">✗</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Slow, outdated platforms
                    </h3>
                    <p className="text-sm text-white/60">
                      Legacy tech stacks that hurt SEO, frustrate users, and limit growth.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6B6B]/30 bg-[#FF6B6B]/10 text-[#FF6B6B]">
                    <span className="text-2xl font-bold">✗</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      No visibility in search
                    </h3>
                    <p className="text-sm text-white/60">
                      Sites built without SEO fundamentals buried on page 5 of Google.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Development Meets Strategy Section */}
      <section
        id="services"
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
            Development meets strategy.
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            Our full-stack + SEO framework bridges creative and engineering.
          </motion.p>

          <motion.div
            variants={stagger(0.18)}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {developmentServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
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
                    {service.title}
                  </h3>
                  <p className="relative mt-4 text-base text-white/70">
                    {service.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Precision Process Section */}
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
            Precision from concept{" "}
            <span className="text-[#00E0C6]">to deployment.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            Every step obsessively crafted to ensure measurable performance.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {precisionPhases.map((phase, index) => {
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

      {/* Performance Metrics Section */}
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
            Systems that perform on{" "}
            <span className="text-[#00E0C6]">every level.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="text-center mx-auto max-w-3xl text-lg text-white/70 mb-16"
          >
            Our development process produces sites that load faster, convert better, and
            dominate organic search — from day one to scale.
          </motion.p>

          <motion.div
            variants={stagger(0.16)}
            className="space-y-8 max-w-[800px] mx-auto"
          >
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                variants={fade(20)}
                className="relative"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white/80">
                    {metric.label}
                  </span>
                  <span
                    className="text-2xl font-bold"
                    style={{ color: metric.color }}
                  >
                    {metric.value}
                  </span>
                </div>
                <div className="relative h-3 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: metric.value }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.2, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${metric.color}, ${metric.color}DD)`,
                      boxShadow: `0 0 20px ${metric.color}40`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Why Choose Section */}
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
            Why firms choose GrowPath.
          </motion.h2>

          <motion.div
            variants={stagger(0.16)}
            className="grid gap-8 md:grid-cols-2"
          >
            {whyChooseReasons.map((reason) => {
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
            Your website should be your hardest-working employee — we make sure it is.
          </motion.p>
        </motion.div>
      </section>


      {/* SEO Content Section */}
      <section className="bg-[#0C2340] py-24">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-8">
            Full-Stack Development for Professional Services
          </h2>
          
          <p className="text-lg text-white/80 leading-relaxed mb-6">
            Modern professional services firms need more than a basic website—they need custom web applications, secure client portals, and integrated platforms that streamline operations and elevate client experience. GrowPath Digital builds enterprise-grade full-stack solutions tailored for law firms, accounting practices, and consulting agencies using modern frameworks like Next.js, React, Node.js, and PostgreSQL.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Why Custom Development Matters for Professional Services
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Off-the-shelf templates can't capture the unique workflows of professional services. Whether you need a client portal for document sharing, a case management dashboard, or an automated onboarding system, custom full-stack development ensures your platform aligns perfectly with your firm's processes. Our applications integrate with existing tools (CRMs, accounting software, document management) while maintaining enterprise-grade security and compliance standards.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Enterprise-Grade Architecture and Security
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            All applications are built with <strong>SOC 2 compliance</strong>, encryption at rest and in transit, multi-factor authentication, role-based access controls, and regular security audits. We use proven technology stacks—Next.js for front-end performance, Node.js/NestJS for scalable APIs, PostgreSQL for data integrity, and AWS infrastructure for reliability. This ensures your platform can handle growth while protecting sensitive client data.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            What Makes GrowPath's Full-Stack Development Unique
          </h3>
          <ul className="list-disc list-inside text-white/80 space-y-3 mb-6">
            <li><strong>Professional services expertise:</strong> We understand law, accounting, and consulting workflows—not just generic web development.</li>
            <li><strong>Performance-first architecture:</strong> Lighthouse scores 95+, sub-2-second load times, and optimized for mobile devices.</li>
            <li><strong>Seamless integrations:</strong> Connect with HubSpot, Salesforce, QuickBooks, DocuSign, and other critical tools via API.</li>
            <li><strong>Long-term maintainability:</strong> Clean code, comprehensive documentation, and ongoing support ensure your platform scales with your firm.</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Common Use Cases and Applications
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            <strong>Client Portals:</strong> Secure platforms where clients access documents, track project status, communicate with your team, and make payments.<br/>
            <strong>Case Management Dashboards:</strong> Custom tools for law firms to manage cases, deadlines, billing, and client communications in one place.<br/>
            <strong>Onboarding Automation:</strong> Self-service client onboarding with e-signatures, document collection, and automated workflows.<br/>
            <strong>Marketing Websites:</strong> SEO-optimized, conversion-focused websites with integrated lead generation and analytics.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Development Timeline and ROI
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Most custom web applications take <strong>8-16 weeks</strong> from discovery to launch, depending on complexity. Simple client portals can be deployed in 6-8 weeks, while enterprise platforms may take 4-6 months. Combine full-stack development with our{" "}
            <Link href="/services/ai-automation" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              AI automation systems
            </Link>{" "}
            for intelligent workflows, or integrate with{" "}
            <Link href="/services/lead-generation" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              lead generation
            </Link>{" "}
            to turn your platform into a revenue engine.
          </p>

          <div className="mt-12 p-8 bg-gradient-to-r from-gp-emerald/10 to-gp-teal/10 border border-gp-teal/30 rounded-2xl">
            <p className="text-lg text-white font-medium mb-4">
              Ready to build a custom platform for your firm?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gp-emerald to-gp-teal px-6 py-3 rounded-full text-white font-semibold hover:brightness-110 transition-all"
            >
              Get Your Development Roadmap
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection
        faqs={[
          {
            question: "What is a client portal for professional services?",
            answer: "A client portal is a secure web platform where clients can access documents, track project status, communicate with your team, make payments, and manage their account—improving client experience and reducing administrative overhead for your firm.",
          },
          {
            question: "How long does custom web development take?",
            answer: "Most custom web applications take 8-16 weeks from discovery to launch, depending on complexity. Simple client portals can be deployed in 6-8 weeks, while enterprise platforms may take 4-6 months. We provide transparent timelines during the discovery phase.",
          },
          {
            question: "Is full-stack development secure for client data?",
            answer: "Yes. All applications are built with enterprise-grade security including SOC 2 compliance, encryption at rest and in transit, multi-factor authentication, role-based access controls, and regular security audits. We meet legal and financial industry standards.",
          },
          {
            question: "What technologies do you use?",
            answer: "We build with modern, proven stacks including Next.js, React, TypeScript, Node.js, PostgreSQL, and AWS infrastructure—chosen for security, scalability, performance, and long-term maintainability. All code is documented and transfer-ready.",
          },
          {
            question: "Can you integrate with our existing software?",
            answer: "Yes. Our full-stack solutions integrate seamlessly with CRMs (HubSpot, Salesforce), accounting software (QuickBooks, Xero), document systems (DocuSign, SharePoint), and other tools via API. We ensure smooth data flow between platforms.",
          },
          {
            question: "Do you provide ongoing support after launch?",
            answer: "Yes. We offer ongoing maintenance, security updates, feature enhancements, and performance monitoring. Most clients opt for monthly retainers to ensure their platform stays secure, fast, and aligned with evolving business needs.",
          },
        ]}
      />


      {/* SEO Content Section */}
      <section className="bg-[#0C2340] py-24">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-8">
            Full-Stack Development for Professional Services
          </h2>
          
          <p className="text-lg text-white/80 leading-relaxed mb-6">
            Modern professional services firms need more than a basic website—they need custom web applications, secure client portals, and integrated platforms that streamline operations and elevate client experience. GrowPath Digital builds enterprise-grade full-stack solutions tailored for law firms, accounting practices, and consulting agencies using modern frameworks like Next.js, React, Node.js, and PostgreSQL.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Why Custom Development Matters for Professional Services
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Off-the-shelf templates can't capture the unique workflows of professional services. Whether you need a client portal for document sharing, a case management dashboard, or an automated onboarding system, custom full-stack development ensures your platform aligns perfectly with your firm's processes. Our applications integrate with existing tools (CRMs, accounting software, document management) while maintaining enterprise-grade security and compliance standards.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Enterprise-Grade Architecture and Security
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            All applications are built with <strong>SOC 2 compliance</strong>, encryption at rest and in transit, multi-factor authentication, role-based access controls, and regular security audits. We use proven technology stacks—Next.js for front-end performance, Node.js/NestJS for scalable APIs, PostgreSQL for data integrity, and AWS infrastructure for reliability. This ensures your platform can handle growth while protecting sensitive client data.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            What Makes GrowPath's Full-Stack Development Unique
          </h3>
          <ul className="list-disc list-inside text-white/80 space-y-3 mb-6">
            <li><strong>Professional services expertise:</strong> We understand law, accounting, and consulting workflows—not just generic web development.</li>
            <li><strong>Performance-first architecture:</strong> Lighthouse scores 95+, sub-2-second load times, and optimized for mobile devices.</li>
            <li><strong>Seamless integrations:</strong> Connect with HubSpot, Salesforce, QuickBooks, DocuSign, and other critical tools via API.</li>
            <li><strong>Long-term maintainability:</strong> Clean code, comprehensive documentation, and ongoing support ensure your platform scales with your firm.</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Common Use Cases and Applications
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            <strong>Client Portals:</strong> Secure platforms where clients access documents, track project status, communicate with your team, and make payments.<br/>
            <strong>Case Management Dashboards:</strong> Custom tools for law firms to manage cases, deadlines, billing, and client communications in one place.<br/>
            <strong>Onboarding Automation:</strong> Self-service client onboarding with e-signatures, document collection, and automated workflows.<br/>
            <strong>Marketing Websites:</strong> SEO-optimized, conversion-focused websites with integrated lead generation and analytics.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-12 mb-4">
            Development Timeline and ROI
          </h3>
          <p className="text-white/80 leading-relaxed mb-6">
            Most custom web applications take <strong>8-16 weeks</strong> from discovery to launch, depending on complexity. Simple client portals can be deployed in 6-8 weeks, while enterprise platforms may take 4-6 months. Combine full-stack development with our{" "}
            <Link href="/services/ai-automation" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              AI automation systems
            </Link>{" "}
            for intelligent workflows, or integrate with{" "}
            <Link href="/services/lead-generation" className="text-gp-teal underline hover:text-gp-emerald transition-colors">
              lead generation
            </Link>{" "}
            to turn your platform into a revenue engine.
          </p>

          <div className="mt-12 p-8 bg-gradient-to-r from-gp-emerald/10 to-gp-teal/10 border border-gp-teal/30 rounded-2xl">
            <p className="text-lg text-white font-medium mb-4">
              Ready to build a custom platform for your firm?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gp-emerald to-gp-teal px-6 py-3 rounded-full text-white font-semibold hover:brightness-110 transition-all"
            >
              Get Your Development Roadmap
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection
        faqs={[
          {
            question: "What is a client portal for professional services?",
            answer: "A client portal is a secure web platform where clients can access documents, track project status, communicate with your team, make payments, and manage their account—improving client experience and reducing administrative overhead for your firm.",
          },
          {
            question: "How long does custom web development take?",
            answer: "Most custom web applications take 8-16 weeks from discovery to launch, depending on complexity. Simple client portals can be deployed in 6-8 weeks, while enterprise platforms may take 4-6 months. We provide transparent timelines during the discovery phase.",
          },
          {
            question: "Is full-stack development secure for client data?",
            answer: "Yes. All applications are built with enterprise-grade security including SOC 2 compliance, encryption at rest and in transit, multi-factor authentication, role-based access controls, and regular security audits. We meet legal and financial industry standards.",
          },
          {
            question: "What technologies do you use?",
            answer: "We build with modern, proven stacks including Next.js, React, TypeScript, Node.js, PostgreSQL, and AWS infrastructure—chosen for security, scalability, performance, and long-term maintainability. All code is documented and transfer-ready.",
          },
          {
            question: "Can you integrate with our existing software?",
            answer: "Yes. Our full-stack solutions integrate seamlessly with CRMs (HubSpot, Salesforce), accounting software (QuickBooks, Xero), document systems (DocuSign, SharePoint), and other tools via API. We ensure smooth data flow between platforms.",
          },
          {
            question: "Do you provide ongoing support after launch?",
            answer: "Yes. We offer ongoing maintenance, security updates, feature enhancements, and performance monitoring. Most clients opt for monthly retainers to ensure their platform stays secure, fast, and aligned with evolving business needs.",
          },
        ]}
      />

      {/* Final CTA Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0a2942] to-[#000000] py-[200px]">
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
            <Rocket className="h-10 w-10 text-[#00E0C6]" />
          </motion.div>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl"
          >
            Ready to build a{" "}
            <span className="text-[#00E0C6]">growth-ready foundation?</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="mx-auto mt-6 max-w-3xl text-lg text-white/70"
          >
            Let's design a high-performing digital ecosystem perfectly tailored to your firm.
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
              data-cta="get-custom-proposal"
              data-location="final-cta"
            >
              Get a Custom Proposal
            </Button>

            <Button
              href="/case-studies"
              variant="secondary"
              size="xl"
              data-cta="view-past-builds"
              data-location="final-cta"
            >
              View Past Builds
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Schema Markup */}
      <CTASchema ctas={[
        { name: "Get Full-Stack Quote", href: "/contact", description: "Request a quote for full-stack development and SEO services" },
        { name: "View Case Studies", href: "/case-studies", description: "Explore our portfolio of completed projects" },
      ]} />
    </>
  );
}
