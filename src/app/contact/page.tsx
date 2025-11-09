"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import { useMotionPrefs } from "@/lib/motion";
import { ArrowRight, CalendarDays, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CTASchema } from "@/components/schema/ActionSchema";

export default function ContactPage() {
  const { fade, stagger } = useMotionPrefs();
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#05232e] via-[#061c2b] to-[#04121d] py-[160px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,224,198,0.12),transparent_70%)]" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger()}
          className="mx-auto w-full max-w-[1040px] px-6 md:px-12 lg:px-[120px] text-center"
        >
          <motion.span
            variants={fade(8)}
            className="inline-flex items-center justify-center rounded-full border border-teal-400/30 bg-teal-900/30 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-teal-300"
          >
            Start the Conversation
          </motion.span>
          <motion.h1
            variants={fade(14)}
            className="mt-8 font-display text-[clamp(42px,6vw,68px)] font-bold leading-[1.05] text-white"
          >
            Let’s build your growth <span className="text-[#00E0C6]">system.</span>
          </motion.h1>
          <motion.p
            variants={fade(20)}
            className="mx-auto mt-6 max-w-[760px] text-lg leading-relaxed text-white/70"
          >
            Tell us about your goals, challenges, or vision—and we’ll show you how to connect the dots with design, automation, and strategy.
          </motion.p>
          <motion.div
            variants={fade(28)}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="#form"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-4 text-sm font-semibold text-[#032321] shadow-[0_24px_80px_-40px_rgba(0,224,198,0.6)] transition hover:-translate-y-1 hover:brightness-110"
            >
              Book a Strategy Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#form"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10"
            >
              Send a Message
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Form Section */}
      <section id="form" className="bg-gradient-to-b from-[#04121d] via-[#061c2b] to-[#04121d] py-[160px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="mx-auto w-full max-w-[1040px] px-6 md:px-12 lg:px-[120px]"
        >
          <motion.div
            variants={fade(8)}
            className="mb-10 grid gap-6 md:grid-cols-3"
          >
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="mb-3 text-sm font-semibold text-white">Trusted by Founders</h3>
              <p className="text-xs leading-relaxed text-white/60">We build intelligent growth systems for professional firms globally.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="mb-3 text-sm font-semibold text-white">Core Sectors</h3>
              <ul className="space-y-1 text-xs text-white/60">
                <li>Advisory & Consulting</li>
                <li>Finance & Accounting</li>
                <li>Corporate Services</li>
                <li>Legal & Compliance</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="mb-3 text-sm font-semibold text-white">24h Response</h3>
              <p className="text-xs leading-relaxed text-white/60">We respond within one business day with next-step clarity.</p>
            </div>
          </motion.div>

          <motion.div
            variants={fade(14)}
            className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.7)]"
          >
            <ContactForm />
          </motion.div>
        </motion.div>
      </section>

      {/* Alternate Contact */}
      <section className="bg-gradient-to-b from-[#04121d] via-[#05232e] to-[#04121d] py-[140px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="mx-auto max-w-[1040px] px-6 md:px-12 lg:px-[120px]"
        >
          <motion.h2 variants={fade(8)} className="mb-12 text-center font-display text-3xl font-bold text-white">
            Prefer to talk directly?
          </motion.h2>
          <motion.div variants={fade(14)} className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-sm text-white/70 backdrop-blur-xl">
              <Mail className="mx-auto mb-4 h-6 w-6 text-teal-300" />
              <div className="font-semibold text-white">Email</div>
              <a href="mailto:nick@growpathdigital.com" className="mt-1 inline-block text-teal-300">
                nick@growpathdigital.com
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-sm text-white/70 backdrop-blur-xl">
              <CalendarDays className="mx-auto mb-4 h-6 w-6 text-teal-300" />
              <div className="font-semibold text-white">Schedule</div>
              <span className="mt-1 inline-block">Pick a time that works</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-sm text-white/70 backdrop-blur-xl">
              <MessageSquare className="mx-auto mb-4 h-6 w-6 text-teal-300" />
              <div className="font-semibold text-white">Live Chat</div>
              <span className="mt-1 inline-block">Coming soon</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-b from-[#04121d] via-[#05232e] to-[#000000] py-[160px] text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="mx-auto max-w-[1040px] px-6 md:px-12 lg:px-[120px]"
        >
          <motion.h2 variants={fade(8)} className="font-display text-4xl font-bold text-white mb-8">
            The first conversation is where the system begins.
          </motion.h2>
          <motion.p variants={fade(14)} className="mx-auto max-w-[720px] text-white/70 mb-10">
            Let’s discuss how to turn your marketing into measurable growth.
          </motion.p>
          <motion.div variants={fade(20)} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href="#form"
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-4 w-4" />}
              data-cta="book-intro-call"
              data-location="final-cta"
            >
              Book an Intro Call
            </Button>
            <Button
              href="mailto:nick@growpathdigital.com"
              external
              variant="outline"
              size="lg"
              data-cta="message-team"
              data-location="final-cta"
            >
              Message Our Team
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Schema Markup */}
      <CTASchema ctas={[
        { name: "Book Strategy Call", href: "/contact#form", description: "Schedule a strategy consultation to discuss your growth goals" },
        { name: "Send Message", href: "/contact#form", description: "Send us a message about your project" },
      ]} />
    </>
  );
}

