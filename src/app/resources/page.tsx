"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, FileText, CheckSquare, ArrowRight, Sparkles } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";

const resourceCategories = [
  {
    icon: Calculator,
    title: "Calculators & Tools",
    description: "Interactive tools that reveal insights into revenue, risk, automation, and performance.",
    href: "/resources/calculators",
    action: "Open",
  },
  {
    icon: FileText,
    title: "Reports & Templates",
    description: "Research-backed frameworks and downloadable templates for digital transformation.",
    href: "/resources/reports",
    action: "Open",
  },
  {
    icon: CheckSquare,
    title: "Guides & Checklists",
    description: "Step-by-step playbooks that turn strategy into daily execution.",
    href: "/resources/guides",
    action: "Open",
  },
];

export default function ResourcesPage() {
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
          <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white w-full text-center">
            <motion.div
              variants={fade(12)}
              className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-8 mx-auto"
            >
              <Sparkles className="h-8 w-8" />
            </motion.div>

            <motion.span
              variants={fade(18)}
              className="inline-block mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#00E0C6]"
            >
              GrowPath Resource Center
            </motion.span>

            <motion.h1
              variants={fade(24)}
              className="font-display text-[clamp(48px,6vw,84px)] font-bold leading-[1.05] text-white mb-8"
            >
              Free Tools, Reports & Guides to{" "}
              <span className="text-[#00E0C6]">Accelerate Your Growth System</span>
            </motion.h1>

            <motion.p
              variants={fade(30)}
              className="text-xl text-white/80 max-w-3xl mb-12 mx-auto leading-relaxed"
            >
              Our library of calculators, research, and checklists helps firms design smarter systems. Provide your email to access premium resources.
            </motion.p>

            <motion.div
              variants={fade(36)}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="#explore"
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                  "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-10 py-4 text-lg font-semibold text-[#041224]",
                  "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01]"
                )}
              >
                Explore Tools
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </Link>

              <Link
                href="#subscribe"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-10 py-4 text-lg font-semibold text-white",
                  "bg-white/5 backdrop-blur-xl transition-all duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/10"
                )}
              >
                Subscribe for Access
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Everything Section */}
      <section id="explore" className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <motion.h2
            variants={fade(12)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-20 text-center"
          >
            Everything you need to build your growth{" "}
            <span className="text-[#00E0C6]">ecosystem.</span>
          </motion.h2>

          <motion.div
            variants={stagger(0.18)}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            {resourceCategories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.article
                  key={category.title}
                  variants={fade(20)}
                  className="group rounded-[28px] border border-white/12 bg-white/5 p-10 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-all duration-300 ease-gp hover:border-[#00E0C6]/40 hover:bg-white/8 hover:-translate-y-2"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-6 transition-all duration-300 ease-gp group-hover:scale-110 group-hover:border-[#00E0C6]/50">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white mb-4">
                    {category.title}
                  </h3>
                  <p className="text-base text-white/70 leading-relaxed mb-6">
                    {category.description}
                  </p>
                  <Link
                    href={category.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp group-hover:gap-3"
                  >
                    {category.action}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Subscribe Section */}
      <section id="subscribe" className="bg-gradient-to-b from-[#050c17] via-[#0a3d3d] to-[#000000] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center"
        >
          <motion.div
            variants={fade(12)}
            className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-8"
          >
            <Sparkles className="h-10 w-10" />
          </motion.div>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-6"
          >
            Get access to exclusive prototypes and{" "}
            <span className="text-[#00E0C6]">insights</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="text-lg text-white/70 max-w-2xl mb-12 mx-auto leading-relaxed"
          >
            We send actionable insights — no spam, just growth intelligence.
          </motion.p>

          <motion.div
            variants={fade(30)}
            className="max-w-xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="your.email@company.com"
                className={cn(
                  "flex-1 rounded-full border border-white/30 bg-white/5 backdrop-blur-xl",
                  "px-6 py-4 text-base text-white placeholder:text-white/40",
                  "focus:border-[#00E0C6]/50 focus:outline-none focus:ring-2 focus:ring-[#00E0C6]/20"
                )}
              />
              <button
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                  "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-4 text-base font-semibold text-[#041224]",
                  "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01] whitespace-nowrap"
                )}
              >
                Unlock Resources
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer Section */}
      <section className="bg-[#000000] py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <motion.div
            variants={fade(12)}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#00E0C6]/30 to-[#00A86B]/30 border border-[#00E0C6]/40" />
            <div>
              <div className="font-semibold text-white">GrowPath Digital</div>
              <div className="text-sm text-white/70">Building intelligent systems that grow professional firms.</div>
            </div>
          </motion.div>

          <motion.div
            variants={fade(18)}
            className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50"
          >
            <div>© 2025 GrowPath Digital. All rights reserved.</div>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-[#00E0C6] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#00E0C6] transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-[#00E0C6] transition-colors">
                Cookies
              </Link>
              <Link href="/contact" className="hover:text-[#00E0C6] transition-colors">
                Contact
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
