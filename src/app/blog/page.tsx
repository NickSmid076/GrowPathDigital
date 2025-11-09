"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Sparkles, TrendingUp, Users, BarChart3, Target, Zap, Calculator, MessageCircle, Search, RefreshCw } from "lucide-react";
import { useMotionPrefs } from "@/lib/motion";
import { cn } from "@/lib/utils";
import DotGrid from "@/components/fx/DotGrid";
import OrbField from "@/components/fx/OrbField";

const blogPosts = [
  {
    icon: BookOpen,
    category: "Growth Strategy",
    title: "Beyond Marketing: How Professional Services Firms Build Growth Systems",
    excerpt: "Most professional services firms treat 'growth' as a marketing-only function. But the highest-performing organizations orchestrate cross-functional growth systems that unify positioning, product, lifecycle, and talent.",
    readTime: "8 min read",
    href: "/blog/growth-systems",
    featured: true,
  },
  {
    icon: TrendingUp,
    category: "AI & Automation",
    title: "The Architecture of a High-Performing Growth System",
    excerpt: "Most professional services don't have a growth problem—they have a clarity problem. Teams run toward revenue without shared KPIs, aligned incentives, or orchestrated systems.",
    readTime: "7 min read",
    href: "/blog/high-performing-growth",
  },
  {
    icon: Users,
    category: "AI & Automation",
    title: "AI Agents in Consulting: Deciding When to Automate vs. Delegate Human Judgment",
    excerpt: "AI agents can process and sync data, they can route inquiries, and they can surface risk thresholds. But where should human insight remain vital in client delivery?",
    readTime: "6 min read",
    href: "/blog/ai-agents-consulting",
  },
  {
    icon: Zap,
    category: "Revenue Growth",
    title: "The Economics of Automation for Advisory Firms",
    excerpt: "Automation can cut 60–80% of low-skill labor in data-centric processes like tax filing, compliance, and bookkeeping. But scale without retention still bleeds profit.",
    readTime: "5 min read",
    href: "/blog/economics-automation",
  },
  {
    icon: Target,
    category: "CX & Retention",
    title: "Designing Trust: How Digital Experience Wins Credibility in Professional Services",
    excerpt: "Professional services sell human expertise in a market where first impressions happen online. If your site looks like a stock template, if your lead flow is a form to nowhere...",
    readTime: "6 min read",
    href: "/blog/designing-trust",
  },
  {
    icon: BarChart3,
    category: "CX & Retention",
    title: "The New Metrics of Growth: Moving Beyond Traffic KPIs",
    excerpt: "Traffic, MQL count, and open rates tell you where people are, but they don't expose why growth stalled or how to spark it again.",
    readTime: "5 min read",
    href: "/blog/new-metrics",
  },
  {
    icon: RefreshCw,
    category: "Revenue Growth",
    title: "From Funnel to Flywheel: Continuous Growth System Design",
    excerpt: "Funnels are one-shot pathways—they end at conversion. Flywheels compound. Each onboard client delivers a referral, each retained account provides a case study, and every piece of intel fuels better...",
    readTime: "7 min read",
    href: "/blog/funnel-to-flywheel",
  },
  {
    icon: Search,
    category: "SEO & Automation",
    title: "Strategic SEO for Accountants and Advisors",
    excerpt: "SEO for professional services isn't about ranking for 'best CPA near me.' Strategic SEO aligns with your buyer journey, positions your depth of expertise, and surfaces content that...",
    readTime: "6 min read",
    href: "/blog/strategic-seo",
  },
  {
    icon: Users,
    category: "CX & Retention",
    title: "The Human Side of Digital Transformation in Professional Firms",
    excerpt: "The biggest friction in digital transformation isn't technical—it's human. Senior partners cling to control, mid-level associates fear job displacement, and ops teams are...",
    readTime: "5 min read",
    href: "/blog/human-side-transformation",
  },
  {
    icon: Calculator,
    category: "Lead & Sales",
    title: "Systems Thinking in Marketing: Lessons from Operations",
    excerpt: "The best marketing doesn't feel like marketing—it feels like a choreographed system where each step hands signal to the next. Think queuing theory for lead flow, feedback loops for messaging...",
    readTime: "7 min read",
    href: "/blog/systems-thinking-marketing",
  },
  {
    icon: MessageCircle,
    category: "SEO & Automation",
    title: "Data Fluency for SMB Leaders: Why Every Firm Needs Signal-Savvy Executives",
    excerpt: "Revenue data, lead flow, client churn—they're not 'just analytics.' Signal fluency is how leadership decides where to double down, when to pivot, and what to automate first.",
    readTime: "6 min read",
    href: "/blog/data-fluency",
  },
];

const categories = ["All", "AI & Automation", "CX & Retention", "Lead & Sales", "Revenue Growth", "Expenses & Operations", "SEO & Automation"];

export default function BlogPage() {
  const { fade, stagger } = useMotionPrefs();
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredPosts = activeFilter === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeFilter);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <>
      {/* Hero Section */}
      <section className="fx-host relative isolate overflow-hidden bg-gradient-to-b from-[#0a3d3d] via-[#0a2942] to-[#050c17] py-[180px] flex items-center">
        <div className="fx-layer pointer-events-none absolute inset-0 z-0">
          <OrbField className="opacity-90" intensity={1.2} count={12} />
          <DotGrid className="opacity-60" density={32} radius={1.1} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,224,198,0.12)_0%,_rgba(5,12,23,0.8)_70%,_rgba(5,12,23,1)_100%)]" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger()}
          className="relative z-10 flex flex-col w-full items-center justify-center"
        >
          <div className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-white w-full text-center">
            <motion.div
              variants={fade(12)}
              className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-8 mx-auto"
            >
              <Sparkles className="h-8 w-8" />
            </motion.div>

            <motion.span
              variants={fade(18)}
              className="inline-block mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#00E0C6]"
            >
              GrowPath Perspectives
            </motion.span>

            <motion.h1
              variants={fade(24)}
              className="font-display text-[clamp(48px,6vw,72px)] font-bold leading-[1.05] text-white mb-8"
            >
              Insights for the Future of{" "}
              <span className="text-[#00E0C6]">Digital Growth</span>
            </motion.h1>

            <motion.p
              variants={fade(30)}
              className="text-xl text-white/80 max-w-3xl mb-12 mx-auto leading-relaxed"
            >
              Our latest thinking on growth systems, automation, and design for professional firms.
            </motion.p>

            <motion.div
              variants={fade(36)}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="#subscribe"
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                  "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-10 py-4 text-lg font-semibold text-[#041224]",
                  "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01]"
                )}
              >
                Subscribe to Insights
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="bg-gradient-to-b from-[#050c17] to-[#050c17] py-12 sticky top-[80px] z-20 backdrop-blur-xl border-b border-white/5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-gp",
                  activeFilter === category
                    ? "border border-[#00E0C6]/50 bg-gradient-to-r from-[#00E0C6]/20 to-[#00A86B]/20 text-[#00E0C6] shadow-[0_8px_32px_-12px_rgba(0,224,198,0.4)]"
                    : "border border-white/20 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white backdrop-blur-xl"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Post Section */}
      {featuredPost && activeFilter === "All" && (
        <section className="bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[100px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -120px" }}
            variants={stagger()}
            className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
          >
            <motion.span
              variants={fade(12)}
              className="inline-flex items-center justify-center rounded-full border border-[#00E0C6]/30 bg-[#00E0C6]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#00E0C6] mb-8"
            >
              Featured Post
            </motion.span>

            <motion.article
              variants={fade(18)}
              className="group rounded-[32px] border border-white/12 bg-gradient-to-br from-[#0a3d3d]/40 to-white/5 p-12 md:p-16 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-all duration-500 ease-gp hover:border-[#00E0C6]/30 hover:-translate-y-2"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6]">
                  <BookOpen className="h-7 w-7" />
                </div>
                <span className="text-sm font-medium text-[#00E0C6]">{featuredPost.category}</span>
              </div>

              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                {featuredPost.title}
              </h2>

              <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-4xl">
                {featuredPost.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-white/50">{featuredPost.readTime}</span>
                <Link
                  href={featuredPost.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp group-hover:gap-3"
                >
                  Read Insight
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          </motion.div>
        </section>
      )}

      {/* Blog Grid Section */}
      <section className="bg-gradient-to-b from-[#050c17] via-[#0a2942] to-[#050c17] py-[120px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <motion.div
            variants={stagger(0.12)}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {regularPosts.map((post) => {
              const Icon = post.icon;
              return (
                <motion.article
                  key={post.title}
                  variants={fade(16)}
                  className="group rounded-[28px] border border-white/12 bg-white/5 p-8 backdrop-blur-xl shadow-[0_48px_140px_-60px_rgba(5,12,23,0.9)] transition-all duration-300 ease-gp hover:border-[#00E0C6]/30 hover:bg-white/8 hover:-translate-y-2"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-6 transition-all duration-300 ease-gp group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="inline-block text-xs font-medium text-[#00E0C6]/80 mb-3">
                    {post.category}
                  </span>

                  <h3 className="font-display text-xl font-semibold text-white mb-4 leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-sm text-white/70 mb-6 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-xs text-white/50">{post.readTime}</span>
                    <Link
                      href={post.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp group-hover:gap-3"
                    >
                      Read Insight
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Subscribe Section */}
      <section id="subscribe" className="bg-gradient-to-b from-[#050c17] via-[#0a3d3d] to-[#000000] py-[200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6 text-center"
        >
          <motion.div
            variants={fade(12)}
            className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00E0C6]/30 bg-gradient-to-br from-[#00E0C6]/20 to-transparent text-[#00E0C6] mb-8"
          >
            <BookOpen className="h-10 w-10" />
          </motion.div>

          <motion.h2
            variants={fade(18)}
            className="font-display text-5xl font-bold text-white md:text-6xl mb-6"
          >
            Get weekly insights on digital{" "}
            <span className="text-[#00E0C6]">growth.</span>
          </motion.h2>

          <motion.p
            variants={fade(24)}
            className="text-lg text-white/70 max-w-2xl mb-12 mx-auto leading-relaxed"
          >
            Join 1,000+ firms receiving actionable growth insights.
          </motion.p>

          <motion.div
            variants={fade(30)}
            className="max-w-xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="your.email@company.com"
                className={cn(
                  "flex-1 rounded-full border border-white/30 bg-white/5 backdrop-blur-xl",
                  "px-6 py-4 text-base text-white placeholder:text-white/40",
                  "focus:border-[#00E0C6]/50 focus:outline-none focus:ring-2 focus:ring-[#00E0C6]/20"
                )}
              />
              <button
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-full border border-transparent",
                  "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-4 text-base font-semibold text-[#041224]",
                  "shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp",
                  "hover:-translate-y-1 hover:scale-[1.01] whitespace-nowrap"
                )}
              >
                Subscribe
                <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer CTA Section */}
      <section className="bg-[#000000] py-[120px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -120px" }}
          variants={stagger()}
          className="max-w-[1200px] mx-auto lg:px-[120px] md:px-12 px-6"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              variants={fade(12)}
              className="rounded-[28px] border border-white/12 bg-white/5 p-10 backdrop-blur-xl"
            >
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Explore Resources
              </h3>
              <p className="text-white/70 mb-6">
                Access calculators, templates, and playbooks to grow your professional firm.
              </p>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp hover:gap-3"
              >
                Browse Resources
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={fade(18)}
              className="rounded-[28px] border border-white/12 bg-white/5 p-10 backdrop-blur-xl"
            >
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                See Case Studies
              </h3>
              <p className="text-white/70 mb-6">
                Discover how we've helped professional firms build scalable growth ecosystems.
              </p>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E0C6] transition-all duration-300 ease-gp hover:gap-3"
              >
                View Our Work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
