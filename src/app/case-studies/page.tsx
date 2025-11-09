"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Calculator, Users, FileText, Briefcase } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";

const caseStudiesData = [
  {
    id: "modern-cpa-portal",
    slug: "modern-cpa-portal",
    category: "Accounting",
    title: "Modern CPA Portal Prototype",
    description: "From static brochure site to conversion-ready client platform.",
    tags: ["Full-Stack", "UX/Design", "AI Automation"],
    icon: Calculator,
    href: "/case-studies/modern-cpa-portal",
  },
  {
    id: "tax-advisory-lead-engine",
    slug: "tax-advisory-lead-engine",
    category: "Tax Advisory",
    title: "Tax Advisory Lead Engine Mock",
    description: "Turning expertise into a scalable client acquisition system.",
    tags: ["Lead-Gen", "AI Automator", "AI Automation"],
    icon: FileText,
    href: "/case-studies/tax-advisory-lead-engine",
  },
  {
    id: "cfo-as-a-service",
    slug: "cfo-as-a-service",
    category: "Financial Advisory",
    title: "CFO-as-a-Service Growth Site Concept",
    description: "Crystallizing ROI for digital-first CFO teams.",
    tags: ["Full-Stack", "Lead-Gen"],
    icon: Briefcase,
    href: "/case-studies/cfo-as-a-service",
  },
  {
    id: "bookkeeping-automation",
    slug: "bookkeeping-automation",
    category: "Bookkeeping",
    title: "Bookkeeping Automation Landing Demo",
    description: "Visualizing the true value of automation.",
    tags: ["Full-Stack", "AI Automator"],
    icon: Building2,
    href: "/case-studies/bookkeeping-automation",
  },
  {
    id: "corporate-services-registration",
    slug: "corporate-services-registration",
    category: "Corporate Services",
    title: "Corporate Services Registration Funnel Prototype",
    description: "Simplifying the complex.",
    tags: ["Full-Stack", "Lead-Gen", "AI Automation"],
    icon: Users,
    href: "/case-studies/corporate-services-registration",
  },
];

const sectors = ["All Sectors", "Accounting", "Tax Advisory", "Financial Advisory", "Bookkeeping", "Corporate Services"];
const services = ["All Services", "Full-Stack", "Lead-Gen", "AI Automator", "UX/Design", "AI Automation"];

export default function CaseStudiesPage() {
  const { fade, stagger } = useMotionPrefs();
  const [selectedSector, setSelectedSector] = useState("All Sectors");
  const [selectedService, setSelectedService] = useState("All Services");

  const filteredCaseStudies = caseStudiesData.filter((study) => {
    const sectorMatch = selectedSector === "All Sectors" || study.category === selectedSector;
    const serviceMatch = selectedService === "All Services" || study.tags.includes(selectedService);
    return sectorMatch && serviceMatch;
  });

  return (
    <>
      {/* Hero Section */}
      <section className="fx-host relative isolate overflow-hidden min-h-[85vh] bg-gradient-to-b from-[#0a3d3d] via-[#0a2942] to-[#050c17] py-[180px] flex items-center">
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
                Case Studies & Results
              </span>
            </motion.div>

            <motion.h1
              variants={fade(20)}
              className="font-display text-[clamp(52px,7vw,76px)] font-bold leading-[1.05] text-white drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
            >
              Impact through{" "}
              <span className="text-[#00E0C6] drop-shadow-[0_4px_32px_rgba(0,224,198,0.30)]">
                designed systems.
              </span>
            </motion.h1>

            <motion.p
              variants={fade(28)}
              className="mx-auto mt-7 max-w-[820px] text-lg text-white/80 md:text-xl"
            >
              Design-led prototypes and strategic mockups for professional firms — showing how growth systems should look, test, and perform.
            </motion.p>

            <motion.div
              variants={fade(32)}
              className="mt-14"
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
                Request a Custom Prototype
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[140px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center"
        >
          <motion.h2
            variants={fade(12)}
            className="font-display text-4xl font-bold text-white md:text-5xl mb-6"
          >
            Designing clarity, scalability, and{" "}
            <span className="text-[#00E0C6]">performance.</span>
          </motion.h2>

          <motion.p
            variants={fade(18)}
            className="mx-auto max-w-3xl text-lg text-white/70"
          >
            Each concept below represents a strategic, design-led project — built to demonstrate how technology, UX, and automation combine into measurable systems. Every metric is a projection, not a claim.
          </motion.p>
        </motion.div>
      </section>

      {/* Filters & Case Studies Grid */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#04101f] to-[#050c17] py-[100px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          {/* Filters */}
          <motion.div
            variants={fade(12)}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            {/* Sector Filter */}
            <div className="relative">
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="appearance-none rounded-full border border-white/20 bg-white/5 px-6 py-3 pr-10 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 ease-gp hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#00E0C6] cursor-pointer"
              >
                {sectors.map((sector) => (
                  <option key={sector} value={sector} className="bg-[#0a2942] text-white">
                    {sector}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                <svg className="h-4 w-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Service Filter */}
            <div className="relative">
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="appearance-none rounded-full border border-white/20 bg-white/5 px-6 py-3 pr-10 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 ease-gp hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#00E0C6] cursor-pointer"
              >
                {services.map((service) => (
                  <option key={service} value={service} className="bg-[#0a2942] text-white">
                    {service}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                <svg className="h-4 w-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Case Studies Grid */}
          <motion.div
            variants={stagger(0.12)}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCaseStudies.map((study) => {
              const Icon = study.icon;
              return (
                <motion.article
                  key={study.id}
                  variants={fade(18)}
                  className="group relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/30 to-white/5 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-all duration-300 ease-gp hover:-translate-y-2 hover:border-[#00E0C6]/30"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 20%, rgba(0,224,198,0.12), transparent 70%)",
                    }}
                  />

                  <div className="relative p-8">
                    {/* Icon */}
                    <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6]">
                      <Icon className="h-8 w-8" />
                    </div>

                    {/* Category */}
                    <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#00E0C6]">
                      {study.category}
                    </span>

                    {/* Title */}
                    <h3 className="mb-4 font-display text-xl font-semibold text-white leading-tight">
                      {study.title}
                    </h3>

                    {/* Description */}
                    <p className="mb-6 text-sm text-white/70 leading-relaxed">
                      {study.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <Link
                      href={study.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp group-hover:gap-3"
                    >
                      View Case Study
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* No Results */}
          {filteredCaseStudies.length === 0 && (
            <motion.div
              variants={fade(24)}
              className="text-center py-16"
            >
              <p className="text-lg text-white/70">No case studies match your filters.</p>
            </motion.div>
          )}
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
            className="font-display text-5xl font-bold text-white md:text-6xl"
          >
            Want to see your system{" "}
            <span className="text-[#00E0C6]">reimagined?</span>
          </motion.h2>

          <motion.div
            variants={fade(18)}
            className="mt-12"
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
              Book a Strategic Call
              <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
