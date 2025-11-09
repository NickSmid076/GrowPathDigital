"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import ParticleArrows from "../fx/ParticleArrows";
import { useMotionPrefs } from "@/lib/motion";
import { Button } from "../ui/Button";

const CTA = () => {
  const { fadeInUp, staggerContainer } = useMotionPrefs();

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
          <motion.span
            className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70 supports-blur:backdrop-blur-xl"
            variants={fadeInUp(12)}
          >
            Let’s build together
          </motion.span>
          <motion.div
            className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
            variants={fadeInUp(18)}
          >
            <div className="space-y-4">
              <h2 className="max-w-[580px] text-[clamp(36px,4vw,48px)] font-semibold leading-[1.1]">
                Ready to architect the next chapter of your growth story?
              </h2>
              <p className="max-w-[520px] text-[18px] leading-[1.6] text-white/75">
                Share the signals you’re watching and the hurdles in your way. We’ll bring
                senior operators, sharp frameworks, and momentum to unlock measurable wins.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                icon={<Calendar className="h-4 w-4" />}
                data-cta="book-intro"
                data-location="cta-section"
              >
                Book an intro
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="md"
                icon={<ArrowUpRight className="h-4 w-4" />}
                data-cta="explore-services"
                data-location="cta-section"
              >
                Explore services
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

