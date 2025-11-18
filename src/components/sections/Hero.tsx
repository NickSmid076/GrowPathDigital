"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";
import DotGrid from "../fx/DotGrid";
import OrbField from "../fx/OrbField";
import { Button } from "../ui/Button";

const scheduleIdle = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};

  if ("requestIdleCallback" in window) {
    const typedWindow = window as Window & {
      requestIdleCallback: (callback: IdleRequestCallback) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const handle = typedWindow.requestIdleCallback(cb);
    return () => typedWindow.cancelIdleCallback?.(handle);
  }

  const timer = window.setTimeout(cb, 120);
  return () => window.clearTimeout(timer);
};

const Hero = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.hero;
  const [showFx, setShowFx] = useState(false);

  useEffect(() => {
    const cleanup = scheduleIdle(() => setShowFx(true));
    return cleanup;
  }, []);

  return (
    <section className="fx-host relative isolate flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-[#051326] via-[#071d33] to-[#050c17] py-[180px]">
      {/* Animated glowing orb and dot grid backgrounds */}
      <div className="fx-layer pointer-events-none absolute inset-0 z-0">
        {showFx && (
          <>
            <OrbField className="opacity-90" intensity={1.1} count={10} />
            <DotGrid className="opacity-60" density={28} radius={1} />
          </>
        )}
        {/* Top and bottom radial overlays for extra glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,224,198,0.10)_0%,_rgba(5,12,23,0.8)_70%,_rgba(5,12,23,1)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(0,224,198,0.08)_0%,_rgba(5,12,23,0.6)_75%,_rgba(5,12,23,1)_100%)]" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger()}
        className="relative z-10 flex w-full flex-col items-center justify-center"
      >
        <div className="mx-auto max-w-[1200px] px-6 text-center text-white md:px-12 lg:px-[120px]">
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
