"use client";

import { motion } from "framer-motion";
import { processTimeline } from "@/types/content";
import { useMotionPrefs } from "@/lib/motion";

const accents = ["from-gp-emerald", "from-gp-teal"];

const ProcessTimeline = () => {
  const { fadeInUp, staggerContainer, prefersReducedMotion } = useMotionPrefs();

  return (
    <section className="py-[180px]">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[120px]">
        <motion.div
          className="mb-16 max-w-[640px] space-y-6"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="inline-flex items-center rounded-full border border-white/20 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-grayLight supports-blur:backdrop-blur-xl"
            variants={fadeInUp(12)}
          >
            Our process
          </motion.span>
          <motion.h2
            className="text-[clamp(36px,4vw,48px)] font-semibold leading-tight text-gp-navy"
            variants={fadeInUp(16)}
          >
            A four-phase operating rhythm designed to embed within your team.
          </motion.h2>
          <motion.p
            className="text-[18px] leading-[1.65] text-gp-slate"
            variants={fadeInUp(16)}
          >
            From identifying signal to institutionalising rituals, each stage compounds on
            the previous to deliver durable growth infrastructure.
          </motion.p>
        </motion.div>
        <div className="relative">
          <motion.div
            className="pointer-events-none absolute left-0 top-1/2 hidden h-[2px] w-full -translate-y-1/2 rounded-full bg-gradient-to-r from-gp-emerald via-gp-teal to-gp-emerald lg:block"
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: prefersReducedMotion ? 0.3 : 2,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "left center" }}
          />
          <motion.ol
            className="grid gap-8 lg:grid-cols-4"
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            {processTimeline.map((step, index) => (
              <motion.li
                key={step.title}
                variants={fadeInUp(18)}
                className="relative flex h-full flex-col gap-5 rounded-[30px] border border-white/20 bg-white/80 p-6 shadow-gp-soft supports-blur:backdrop-blur-2xl"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${
                      accents[index % accents.length]
                    } to-gp-teal text-base font-semibold text-[#04121F] shadow-[0_16px_36px_-22px_rgba(0,224,198,0.6)]`}
                  >
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gp-grayLight">
                    {step.phase}
                  </p>
                </div>
                <h3 className="text-lg font-semibold text-gp-navy">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-gp-slate">
                  {step.description}
                </p>
                <ul className="mt-2 space-y-2 text-sm text-gp-slate/85">
                  {step.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-3 rounded-2xl border border-transparent px-3 py-2 transition duration-200 hover:border-gp-teal/40 hover:bg-white"
                    >
                      <span className="mt-2 inline-block h-1.5 w-6 rounded-full bg-gradient-to-r from-gp-emerald to-gp-teal" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;

