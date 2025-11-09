"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";
import DotGrid from "../fx/DotGrid";
import OrbField from "../fx/OrbField";
import { Button } from "../ui/Button";

const Hero = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.hero;

  return (
    <section className="fx-host relative isolate overflow-hidden min-h-screen bg-gradient-to-b from-[#051326] via-[#071d33] to-[#050c17] py-[180px] flex items-center">
      {/* Animated glowing orb and dot grid backgrounds */}
      <div className="fx-layer pointer-events-none absolute inset-0 z-0">
        <OrbField className="opacity-90" intensity={1.2} count={12} />
        <DotGrid className="opacity-60" density={32} radius={1.1} />
        {/* Top and bottom radial overlays for extra glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,224,198,0.10)_0%,_rgba(5,12,23,0.8)_70%,_rgba(5,12,23,1)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(0,224,198,0.08)_0%,_rgba(5,12,23,0.6)_75%,_rgba(5,12,23,1)_100%)]" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger()}
        className="relative z-10 flex flex-col w-full items-center justify-center"
      >
        <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white">
          <motion.span
            variants={fade(12)}
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[12px] font-semibold tracking-[0.28em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)]"
          >
            {copy.badge}
          </motion.span>

          <motion.h1
            variants={fade(20)}
            className="mt-8 font-display text-[clamp(52px,7vw,76px)] font-bold leading-[1.05] text-white drop-shadow-[0_4px_32px_rgba(0,224,198,0.10)]"
          >
            {copy.headline}
          </motion.h1>

          <motion.p
            variants={fade(28)}
            className="mx-auto mt-7 max-w-[820px] text-lg text-white/80 md:text-xl"
          >
            {copy.subheadline}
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
              data-cta="book-growth-audit"
              data-location="hero"
            >
              {copy.primaryCta}
            </Button>

            <Button
              href="/services"
              variant="secondary"
              size="xl"
              data-cta="explore-services"
              data-location="hero"
            >
              {copy.secondaryCta}
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
