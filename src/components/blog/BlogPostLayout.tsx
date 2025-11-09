"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Share2, Maximize2 } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type ImpactPoint = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export type MetricStat = {
  label: string;
  value: string;
  description?: string;
};

export type Step = {
  order: number;
  text: string;
};

export interface BlogPostData {
  title: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  date: string; // ISO
  readTime: string; // e.g. "8 min read"
  heroImage?: string;
  excerpt: string;
  quote?: string;
  intro: string;
  currentState: string;
  impacts: ImpactPoint[];
  results?: MetricStat[];
  steps: Step[];
  finalCta: {
    heading: string;
    body: string;
    actionLabel: string;
    actionHref: string;
  };
  related?: { title: string; href: string; image?: string; category?: string }[];
  categoriesSummary?: { label: string; count: number }[];
}

interface BlogPostLayoutProps {
  data: BlogPostData;
}

export default function BlogPostLayout({ data }: BlogPostLayoutProps) {
  const { fade, stagger } = useMotionPrefs();

  return (
    <article className="min-h-screen bg-[#061625] text-white">
      {/* Hero */}
      <section className="relative border-b border-white/5 bg-[#071828]">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
          <motion.div initial="hidden" animate="visible" variants={stagger()}>
            <motion.div variants={fade(6)} className="mb-6 flex items-center gap-4">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-teal-300 hover:text-teal-200">
                <ArrowLeft className="h-4 w-4" /> Back to Blog
              </Link>
              <span className="rounded-md bg-teal-800/30 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-inset ring-teal-400/30">
                {data.category}
              </span>
            </motion.div>
            <motion.h1 variants={fade(12)} className="mb-6 font-display text-4xl font-bold leading-tight md:text-5xl">
              {data.title}
            </motion.h1>
            <motion.p variants={fade(18)} className="mb-8 max-w-3xl text-lg text-white/70">
              {data.excerpt}
            </motion.p>
            <motion.div variants={fade(24)} className="flex flex-wrap items-center gap-6 text-sm text-white/60">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-teal-500/30 to-emerald-500/30 ring-1 ring-inset ring-teal-400/40" />
                <div>
                  <div className="font-medium text-white">{data.author.name}</div>
                  <div className="text-xs text-white/50">{data.author.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {new Date(data.date).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {data.readTime}
              </div>
              <div className="ml-auto flex items-center gap-4">
                <button className="rounded-md border border-white/10 p-2 text-white/60 transition hover:border-white/20 hover:text-white">
                  <Share2 className="h-4 w-4" />
                </button>
                <button className="rounded-md border border-white/10 p-2 text-white/60 transition hover:border-white/20 hover:text-white">
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20 grid gap-12 lg:grid-cols-[1fr_320px]">
        {/* Content Column */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "0px 0px -120px" }} variants={stagger()} className="space-y-12">
          {data.heroImage && (
            <motion.div variants={fade(6)} className="overflow-hidden rounded-xl border border-white/10 bg-[#0b2538]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.heroImage} alt="Hero" className="w-full object-cover" />
            </motion.div>
          )}

          <motion.p variants={fade(12)} className="text-white/70 leading-relaxed">
            {data.intro}
          </motion.p>

            {data.quote && (
            <motion.blockquote
              variants={fade(18)}
              className="rounded-lg border border-teal-500/30 bg-teal-900/10 p-6 text-base leading-relaxed text-white/80 ring-1 ring-inset ring-teal-400/20"
            >
              <span className="font-medium text-teal-300">"</span>
              {data.quote}
              <span className="font-medium text-teal-300">"</span>
            </motion.blockquote>
          )}

          <motion.section variants={fade(24)}>
            <h2 className="mb-4 text-xl font-semibold text-white">The Current State of Automation</h2>
            <p className="text-white/70 leading-relaxed">{data.currentState}</p>
          </motion.section>

          <motion.section variants={fade(30)}>
            <h2 className="mb-6 text-xl font-semibold text-white">Key Areas of Impact</h2>
            <div className="space-y-3">
              {data.impacts.map((impact) => (
                <div
                  key={impact.title}
                  className="rounded-md border border-white/10 bg-[#0d2030] p-4 flex gap-4 items-start"
                >
                  <div className="mt-0.5 flex-shrink-0">
                    {impact.icon || (
                      <div className="h-6 w-6 rounded-md bg-teal-500/20 ring-1 ring-inset ring-teal-500/40" />
                    )}
                  </div>
                  <div>
                    <div className="mb-1 text-sm font-medium text-teal-300">{impact.title}</div>
                    <p className="text-xs leading-relaxed text-white/60">{impact.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {data.results && data.results.length > 0 && (
            <motion.section variants={fade(36)}>
              <h2 className="mb-4 text-xl font-semibold text-white">Real-World Results</h2>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {data.results.map((r) => (
                  <div
                    key={r.label}
                    className="rounded-lg border border-teal-500/30 bg-gradient-to-b from-teal-900/30 to-[#07202f] p-5"
                  >
                    <div className="mb-2 text-2xl font-bold text-teal-300">{r.value}</div>
                    <div className="mb-1 text-xs font-medium uppercase tracking-wide text-white/50">
                      {r.label}
                    </div>
                    {r.description && (
                      <p className="text-[11px] leading-relaxed text-white/50">{r.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          <motion.section variants={fade(42)}>
            <h2 className="mb-4 text-xl font-semibold text-white">Getting Started with Automation</h2>
            <p className="mb-6 text-white/70 leading-relaxed">
              The key to successful automation isn’t implementing every possible tool—it’s identifying your firm’s specific pain points and addressing them strategically. Here’s how to begin:
            </p>
            <ol className="space-y-3">
              {data.steps.map((step) => (
                <li key={step.order} className="flex gap-4 rounded-md border border-white/10 bg-[#0d2030] p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500/15 text-sm font-semibold text-teal-300 ring-1 ring-inset ring-teal-400/30">
                    {step.order}
                  </div>
                  <p className="text-sm leading-relaxed text-white/65">{step.text}</p>
                </li>
              ))}
            </ol>
          </motion.section>

          <motion.section variants={fade(48)}>
            <div className="rounded-lg border border-white/10 bg-[#0d2030] p-8">
              <h2 className="mb-4 text-lg font-semibold text-white">{data.finalCta.heading}</h2>
              <p className="mb-6 text-sm leading-relaxed text-white/60">{data.finalCta.body}</p>
              <Link
                href={data.finalCta.actionHref}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-md bg-teal-500 px-5 py-2.5 text-sm font-semibold text-[#061625]",
                  "transition hover:bg-teal-400"
                )}
              >
                {data.finalCta.actionLabel}
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </motion.section>
        </motion.div>

        {/* Sidebar */}
        <motion.aside
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -80px" }}
          variants={stagger()}
          className="space-y-8"
        >
          {data.related && data.related.length > 0 && (
            <motion.div variants={fade(6)} className="rounded-lg border border-white/10 bg-[#0d2030] p-6">
              <h3 className="mb-4 text-sm font-semibold text-white">Related Articles</h3>
              <div className="space-y-4">
                {data.related.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="group block rounded-md border border-white/10 bg-[#112838] p-3 transition hover:border-teal-400/40"
                  >
                    <div className="flex gap-3">
                      {rel.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="h-14 w-20 flex-shrink-0 rounded object-cover ring-1 ring-inset ring-white/10"
                        />
                      )}
                      <div className="space-y-1">
                        {rel.category && (
                          <span className="inline-block text-[11px] font-medium text-teal-300/80">
                            {rel.category}
                          </span>
                        )}
                        <p className="line-clamp-2 text-xs font-medium text-white/80 group-hover:text-white">
                          {rel.title}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {data.categoriesSummary && (
            <motion.div variants={fade(12)} className="rounded-lg border border-white/10 bg-[#0d2030] p-6">
              <h3 className="mb-4 text-sm font-semibold text-white">Categories</h3>
              <ul className="space-y-2">
                {data.categoriesSummary.map((c) => (
                  <li key={c.label} className="flex items-center justify-between text-xs text-white/70">
                    <span>{c.label}</span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-white/50 ring-1 ring-inset ring-white/10">
                      {c.count}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          <motion.div variants={fade(18)} className="rounded-lg border border-teal-500/40 bg-gradient-to-br from-teal-900/30 to-[#0d2030] p-6">
            <h3 className="mb-3 text-sm font-semibold text-white">Stay Updated</h3>
            <p className="mb-4 text-xs leading-relaxed text-white/60">
              Get the latest insights on AI, automation, and digital growth delivered to your inbox.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-md border border-white/10 bg-[#112838] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-teal-400/40 focus:outline-none focus:ring-1 focus:ring-teal-400/30"
              />
              <button
                type="submit"
                className="w-full rounded-md bg-teal-500 px-3 py-2 text-xs font-semibold text-[#061625] transition hover:bg-teal-400"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </motion.aside>
      </div>
    </article>
  );
}
