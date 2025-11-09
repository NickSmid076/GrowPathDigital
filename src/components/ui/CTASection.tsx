"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "./Button";
import { useMotionPrefs } from "@/lib/motion";
import ParticleArrows from "../fx/ParticleArrows";

export interface CTASectionProps {
  badge?: string;
  heading: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
    dataCta?: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
    dataCta?: string;
  };
  variant?: "default" | "compact";
  location?: string;
}

export const CTASection = ({
  badge,
  heading,
  description,
  primaryCta,
  secondaryCta,
  variant = "default",
  location = "page-cta",
}: CTASectionProps) => {
  const { fadeInUp, staggerContainer } = useMotionPrefs();

  if (variant === "compact") {
    return (
      <section className="relative py-20 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-semibold text-white mb-6">{heading}</h2>
          <p className="text-lg text-white/70 mb-8">{description}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              href={primaryCta.href}
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-5 w-5" />}
              data-cta={primaryCta.dataCta || primaryCta.label.toLowerCase().replace(/\s+/g, "-")}
              data-location={location}
            >
              {primaryCta.label}
            </Button>
            {secondaryCta && (
              <Button
                href={secondaryCta.href}
                variant="outline"
                size="lg"
                data-cta={secondaryCta.dataCta || secondaryCta.label.toLowerCase().replace(/\s+/g, "-")}
                data-location={location}
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate py-[180px]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(0,224,198,0.22),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(12,35,64,0.35),transparent_60%)]" />
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[120px]">
        <motion.div
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-[#0C2340] via-[#050C17] to-[#01060C] p-12 text-white shadow-[0_60px_140px_-70px_rgba(0,0,0,0.9)]"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <ParticleArrows />
          </div>
          
          {badge && (
            <motion.span
              className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70 supports-blur:backdrop-blur-xl"
              variants={fadeInUp(12)}
            >
              {badge}
            </motion.span>
          )}
          
          <motion.div
            className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
            variants={fadeInUp(18)}
          >
            <div className="space-y-4">
              <h2 className="max-w-[580px] text-[clamp(36px,4vw,48px)] font-semibold leading-[1.1]">
                {heading}
              </h2>
              <p className="max-w-[520px] text-[18px] leading-[1.6] text-white/75">
                {description}
              </p>
            </div>
            
            <div className="flex flex-col gap-4 lg:items-end">
              <Button
                href={primaryCta.href}
                variant="primary"
                size="md"
                icon={<Calendar className="h-4 w-4" />}
                data-cta={primaryCta.dataCta || primaryCta.label.toLowerCase().replace(/\s+/g, "-")}
                data-location={location}
              >
                {primaryCta.label}
              </Button>
              
              {secondaryCta && (
                <Button
                  href={secondaryCta.href}
                  variant="outline"
                  size="md"
                  icon={<ArrowRight className="h-4 w-4" />}
                  data-cta={secondaryCta.dataCta || secondaryCta.label.toLowerCase().replace(/\s+/g, "-")}
                  data-location={location}
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
