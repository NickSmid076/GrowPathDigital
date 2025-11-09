import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GrowPath Digital architects experimentation, lifecycle, and performance systems that compound revenue for SaaS and digital ventures. Built on precision, partnership, and performance.",
  openGraph: {
    title: "About GrowPath Digital — Integrated Growth for SaaS & Digital Brands",
    description:
      "Discover how we architect experimentation systems, lifecycle journeys, and performance marketing that compound revenue growth for digital and SaaS teams.",
    url: "https://growpath.digital/about",
  },
  twitter: {
    title: "About GrowPath Digital — Integrated Growth for SaaS & Digital Brands",
    description:
      "Discover how we architect experimentation systems, lifecycle journeys, and performance marketing that compound revenue growth for digital and SaaS teams.",
  },
  alternates: {
    canonical: "https://growpath.digital/about",
  },
};

const stats = [
  { label: "Firms Served", value: "50+" },
  { label: "Systems Built", value: "200+" },
  { label: "Avg ROI", value: "4.8×" },
];

const process = [
  {
    title: "Discover",
    description:
      "We analyze your current systems, goals, and growth blockers.",
  },
  {
    title: "Design",
    description:
      "Custom architecture tailored to your firm's unique needs.",
  },
  {
    title: "Deploy",
    description:
      "Seamless implementation with minimal disruption to operations.",
  },
  {
    title: "Optimize",
    description:
      "Continuous refinement and scaling as your firm grows.",
  },
];

const values = [
  {
    title: "Precision",
    description:
      "Every system we build is engineered for measurable outcomes, not vanity metrics.",
  },
  {
    title: "Partnership",
    description:
      "We are invested in your success. Your growth is our benchmark.",
  },
  {
    title: "Speed",
    description:
      "Fast deployment, faster results. Time is your most valuable asset.",
  },
  {
    title: "Reliability",
    description:
      "Systems built to scale without breaking. Uptime is non‑negotiable.",
  },
  {
    title: "Simplicity",
    description:
      "Concise problems, elegant solutions. We eliminate friction, not features.",
  },
];

const AboutPage = () => (
  <>
    {/* Hero */}
    <section className="relative isolate overflow-hidden min-h-[80vh] bg-gradient-to-b from-[#051326] via-[#071d33] to-[#050c17] py-[160px] flex items-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(0,224,198,0.18),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(12,35,64,0.12),transparent_60%)]" />
      <div className="mx-auto w-full max-w-[960px] px-6 md:px-12 lg:px-[120px] text-center text-white">
        <div className="flex justify-center gap-2 mb-6">
          <Link href="/" className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white/70">Home</Link>
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] text-[#041224] border border-transparent">About</span>
        </div>
        <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.32em] text-white/70 shadow-[0_2px_16px_0_rgba(0,224,198,0.08)] mb-6">
          About GrowPath Digital
        </span>
        <h1 className="mt-2 font-display text-[clamp(44px,5vw,60px)] font-bold leading-[1.05] text-white">
          We build the systems that
          <br />
          <span className="text-gp-emerald">grow professional firms.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[720px] text-base md:text-lg text-white/80">
          Strategic partners for accounting, tax, and advisory firms who refuse to settle for fragmented marketing.
        </p>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-[680px] mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-center">
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="mt-1 text-xs text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Story */}
    <section className="py-[120px] bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] text-white">
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-6 md:grid-cols-2">
        <div>
          <div className="text-gp-emerald text-xs font-semibold uppercase tracking-widest mb-4">Our Story</div>
          <h2 className="text-3xl font-bold leading-tight mb-4">
            Born from frustration with fragmented marketing
          </h2>
          <p className="text-white/80 leading-relaxed">
            We saw too many brilliant firms struggling with disconnected tools, inconsistent messaging, and marketing that felt like a cost center instead of a growth engine. We knew there was a better way — a system where every touchpoint feeds the next, where automation handles the mundane, and where growth becomes predictable, measurable, and compounding.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {["Website","SEO","CRM","Email","Analytics","AI Agents"].map((label) => (
            <div key={label} className="rounded-xl border border-white/15 bg-white/5 px-4 py-6 text-center text-sm text-white/80">
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-[120px] bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] text-white text-center">
      <div className="text-gp-emerald text-xs font-semibold uppercase tracking-widest mb-2">Our Process</div>
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Four stages to predictable growth.</h2>
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-6 px-6 md:grid-cols-4">
        {process.map((step) => (
          <div key={step.title} className="rounded-2xl border border-white/15 bg-white/5 p-6 text-left">
            <div className="text-lg font-semibold">{step.title}</div>
            <p className="mt-2 text-sm text-white/80">{step.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="py-[120px] bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] text-white text-center">
      <div className="text-gp-emerald text-xs font-semibold uppercase tracking-widest mb-2">Our Values</div>
      <h2 className="text-3xl md:text-4xl font-bold mb-10">What drives every decision we make.</h2>
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-6 px-6 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="rounded-2xl border border-white/15 bg-white/5 p-6 text-left">
            <div className="text-lg font-semibold">{v.title}</div>
            <p className="mt-2 text-sm text-white/80">{v.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-[140px] bg-gradient-to-b from-[#050c17] via-[#06162a] to-[#050c17] text-white text-center">
      <h2 className="text-3xl md:text-5xl font-bold">
        Your firm has a path to growth.
        <br />
        <span className="text-gp-emerald">Let's build it together.</span>
      </h2>
      <p className="mx-auto mt-5 max-w-[760px] text-base md:text-lg text-white/80">
        Whether you need a complete growth system or targeted automation, we'll architect the solution that fits your goals.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact"
          className="group inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] px-8 py-3 text-base font-semibold text-[#041224] shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] transition-transform duration-300 ease-gp hover:-translate-y-1 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]"
        >
          Start My Growth Path
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-gp group-hover:translate-x-1" />
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3 text-base font-semibold text-white bg-white/5 backdrop-blur-xl transition-all duration-300 ease-gp hover:-translate-y-1 hover:scale-[1.01] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17]"
        >
          Explore Our Systems
        </Link>
      </div>
    </section>
  </>
);

export default AboutPage;

