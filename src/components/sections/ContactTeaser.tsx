"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { homepageCopy } from "@/lib/copy";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ContactTeaser = () => {
  const { fade, stagger } = useMotionPrefs();
  const copy = homepageCopy.contact;
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    firm: "",
  });

  const handleChange = (field: "name" | "email" | "firm") =>
    (event: FormEvent<HTMLInputElement>) => {
      setFormState((prev) => ({ ...prev, [field]: event.currentTarget.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="bg-gradient-to-b from-[#03070d] via-[#050c17] to-[#040b14] py-[160px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
        variants={stagger()}
        className="max-w-[960px] mx-auto lg:px-[120px] md:px-12 px-6 text-white"
      >
        <motion.div
          variants={fade(12)}
          className="rounded-[32px] border border-white/12 bg-white/5 p-12 backdrop-blur-2xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)]"
        >
          <div className="text-center">
            <span className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
              {copy.eyebrow}
            </span>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/70">
              {copy.description}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            <label className="flex flex-col gap-2 text-sm font-semibold text-white/80">
              Full Name
              <input
                type="text"
                value={formState.name}
                onChange={handleChange("name")}
                placeholder="Jordan Smith"
                className="rounded-2xl border border-white/15 bg-[#050c17]/40 px-4 py-3 text-sm text-white shadow-inner shadow-[#0c2340]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-white/80">
              Email
              <input
                type="email"
                value={formState.email}
                onChange={handleChange("email")}
                placeholder="you@firm.com"
                className="rounded-2xl border border-white/15 bg-[#050c17]/40 px-4 py-3 text-sm text-white shadow-inner shadow-[#0c2340]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-white/80">
              Firm Name
              <input
                type="text"
                value={formState.firm}
                onChange={handleChange("firm")}
                placeholder="Summit Advisory"
                className="rounded-2xl border border-white/15 bg-[#050c17]/40 px-4 py-3 text-sm text-white shadow-inner shadow-[#0c2340]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
              />
            </label>

            <div className="md:col-span-3 flex justify-end">
              <button
                type="submit"
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white",
                  "transition-transform duration-300 ease-gp hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]",
                )}
              >
                Next Step
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContactTeaser;
