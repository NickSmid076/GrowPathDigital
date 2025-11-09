"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, Shield, Zap, LineChart } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";

const toolIcons = [Calculator, Shield, Zap, LineChart];

const Tools = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.tools;

  return (
    <section className="bg-gradient-to-b from-[#050c17] via-[#061629] to-[#050c17] py-[180px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={stagger()}
        className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center text-white"
      >
        <motion.span
          variants={fade(10)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)]"
        >
          {copy.eyebrow}
        </motion.span>

        <motion.p
          variants={fade(18)}
          className="mx-auto mt-7 max-w-3xl text-xl text-white/80"
        >
          {copy.description}
        </motion.p>

        <motion.div
          variants={stagger(0.12)}
          className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {copy.cards.map((card, index) => {
            const Icon = toolIcons[index] ?? Calculator;
            return (
              <motion.article
                key={card.title}
                variants={fade(20)}
                className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-[24px] border border-white/12 bg-white/5 p-7 text-left backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-transform duration-300 ease-gp hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#00E0C6]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative font-display text-lg font-semibold text-white">
                  {card.title}
                </h3>
                <p className="relative text-sm text-white/70">{card.description}</p>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 translate-y-12 bg-[radial-gradient(circle_at_bottom,_rgba(0,224,198,0.16),_transparent_70%)] opacity-0 transition-opacity duration-300 ease-gp group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div variants={fade(24)} className="mt-10">
          <div className="mx-auto h-1 max-w-xl overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B]" />
          </div>
          <Link
            href="#tools"
            className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#00E0C6] transition-colors duration-200 hover:text-[#00A86B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]"
          >
            {copy.link}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Tools;
