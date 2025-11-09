"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Quote, Sparkles } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";

const ROTATION_INTERVAL = 6000;

const Testimonials = () => {
  const { fade, prefersReducedMotion } = useMotionPrefs();
  const copy = homepageCopy.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (isPaused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % copy.items.length);
    }, ROTATION_INTERVAL);
    return () => window.clearInterval(id);
  }, [copy.items.length, isPaused, prefersReducedMotion]);

  const activeTestimonial = copy.items[activeIndex];

  return (
    <section className="bg-[#050c17] py-[160px]">
      <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white">
        <motion.span
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={fade(10)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-white/70"
        >
          {copy.eyebrow}
        </motion.span>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={fade(18)}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
        >
          {copy.description}
        </motion.p>

        <div
          className="relative mx-auto mt-16 max-w-3xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="pointer-events-none absolute -inset-8 rounded-[42px] bg-[radial-gradient(circle_at_center,_rgba(0,224,198,0.22),_rgba(5,12,23,0.05)_60%,_transparent_75%)] opacity-0 transition-opacity duration-500 ease-gp hover:opacity-100" />
          <AnimatePresence mode="wait">
            <motion.article
              key={activeTestimonial.name}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[32px] border border-white/12 bg-white/5 p-12 text-left backdrop-blur-2xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#00E0C6]">
                  <Quote className="h-6 w-6" />
                </div>
                <p className="text-lg leading-relaxed text-white/80">
                  “{activeTestimonial.quote}”
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-1 text-sm text-white/60">
                <span className="text-base font-semibold text-white">
                  {activeTestimonial.name}
                </span>
                <span>
                  {activeTestimonial.role} · {activeTestimonial.company}
                </span>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#00E0C6]/30 bg-[#00E0C6]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.26em] text-[#00E0C6]">
                <Sparkles className="h-4 w-4" aria-hidden />
                Success Partner
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-2">
            {copy.items.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={
                  index === activeIndex
                    ? "h-2.5 w-6 rounded-full bg-[#00E0C6]"
                    : "h-2 w-2 rounded-full bg-white/30 transition-colors duration-200 ease-gp hover:bg-white/60"
                }
                aria-label={`View testimonial from ${item.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
