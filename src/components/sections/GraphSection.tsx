"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const baseSeries = [32, 46, 51, 58, 63, 70];
const comparisonSeries = [24, 38, 41, 46, 49, 54];

const firmSizes = ["Solo", "10-25", "26-75", "75+"];
const primaryGoals = ["Pipeline", "Retention", "Upsell", "Capacity"];

const GraphSection = () => {
  const { fade, stagger, prefersReducedMotion } = useMotionPrefs();
  const copy = homepageCopy.graph;

  const [firmSize, setFirmSize] = useState(firmSizes[1]);
  const [goal, setGoal] = useState(primaryGoals[0]);

  const maxValue = useMemo(
    () => Math.max(...baseSeries, ...comparisonSeries),
    [],
  );

  return (
    <section className="bg-gradient-to-b from-[#050c17] via-[#071d33] to-[#050c17] py-[200px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={stagger()}
        className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
      >
        <motion.div
          variants={fade(14)}
          className="rounded-[36px] border border-white/15 bg-white/5 p-12 text-white backdrop-blur-2xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
        >
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6 text-center">
              <span className="inline-flex items-center justify-center self-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)]">
                {copy.eyebrow}
              </span>
              <p className="mx-auto max-w-3xl text-xl text-white/80">
                {copy.description}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-left text-sm font-semibold text-white/80">
                  <span>{copy.selects.firmSize}</span>
                  <select
                    value={firmSize}
                    onChange={(event) => setFirmSize(event.target.value)}
                    className="rounded-full border border-white/20 bg-[#071d33]/50 px-4 py-3 text-sm text-white shadow-inner shadow-[#0c2340]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
                    aria-label={copy.selects.firmSize}
                  >
                    {firmSizes.map((size) => (
                      <option key={size} value={size} className="text-[#041224]">
                        {size}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-2 text-left text-sm font-semibold text-white/80">
                  <span>{copy.selects.primaryGoal}</span>
                  <select
                    value={goal}
                    onChange={(event) => setGoal(event.target.value)}
                    className="rounded-full border border-white/20 bg-[#071d33]/50 px-4 py-3 text-sm text-white shadow-inner shadow-[#0c2340]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
                    aria-label={copy.selects.primaryGoal}
                  >
                    {primaryGoals.map((item) => (
                      <option key={item} value={item} className="text-[#041224]">
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left text-sm text-white/70">
                  <p className="font-semibold text-white">
                    {firmSize} firm
                  </p>
                  <p className="mt-1">
                    Focused on {goal.toLowerCase()} — automations trigger nurture streams,
                    dashboards surface weekly wins, and AI copilot curates next-step
                    recommendations for partners.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div className="relative h-[260px] overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/6 via-white/2 to-white/0 p-6">
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:14px_14px] opacity-40" />
                  <div className="relative flex h-full items-end justify-between gap-3">
                    {months.map((month, index) => {
                      const primaryValue = baseSeries[index];
                      const secondaryValue = comparisonSeries[index];
                      const primaryHeight = Math.round((primaryValue / maxValue) * 180);
                      const secondaryHeight = Math.round((secondaryValue / maxValue) * 160);
                      return (
                        <div key={month} className="flex w-full flex-col items-center gap-3">
                          <div className="flex w-full items-end gap-1.5">
                            <motion.span
                              initial={{ height: 0, opacity: 0.4 }}
                              animate={{
                                height: prefersReducedMotion ? secondaryHeight : primaryHeight,
                                opacity: 1,
                              }}
                              transition={{ duration: 0.6, delay: index * 0.08 }}
                              className="flex-1 rounded-t-full bg-gradient-to-t from-[#00A86B]/30 via-[#00A86B]/70 to-[#00E0C6]"
                              aria-hidden
                            />
                            <motion.span
                              initial={{ height: 0, opacity: 0.3 }}
                              animate={{
                                height: secondaryHeight,
                                opacity: 1,
                              }}
                              transition={{ duration: 0.6, delay: index * 0.08 + 0.05 }}
                              className="flex-1 rounded-t-full bg-gradient-to-t from-white/10 via-white/25 to-white/50"
                              aria-hidden
                            />
                          </div>
                          <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                            {month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Link
                  href="#audit"
                  className="inline-flex items-center justify-between rounded-[24px] bg-gradient-to-r from-[#00A86B]/80 via-[#00E0C6]/80 to-[#00A86B]/80 px-6 py-4 text-sm font-semibold text-[#041224] transition-transform duration-300 ease-gp hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]"
                >
                  <span>{copy.footerCta}</span>
                  <span aria-hidden className="rounded-full bg-[#041224]/20 px-3 py-1 text-xs uppercase tracking-[0.22em]">
                    Start
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default GraphSection;
