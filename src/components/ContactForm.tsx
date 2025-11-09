"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    // Convert checkbox groups to array
    const services = formData.getAll("services");
    (payload as any).services = services;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Request failed");
      setStatus("success");
      form.reset();
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-2" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="sr-only">Contact form</h2>

      <Field label="Full name" name="name" placeholder="Jordan Carter" required />
      <Field label="Company / Organization" name="company" placeholder="Your company" />
      <Field type="email" label="Work email" name="email" placeholder="you@company.com" required />
      <Field label="Country / Time Zone" name="country" placeholder="Amsterdam, CET" />

      <div className="lg:col-span-2">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-white/60">Which services are you interested in?</div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "Full Stack", label: "Full-Stack + SEO" },
            { value: "Lead Gen", label: "Lead Gen Systems" },
            { value: "AI Automation", label: "AI Agents & Automation" },
            { value: "Advisory", label: "Advisory & Workshops" },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/80">
              <input type="checkbox" name="services" value={opt.value} className="h-4 w-4 rounded border-white/30 bg-transparent text-teal-400" />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <Field label="Approx. budget" name="budget" placeholder="$10k – $50k" />
      <Field label="Lead gen system" name="timeline" placeholder="Timeline / urgency" />

      <div className="lg:col-span-2">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-white/60">Message</div>
        <textarea
          name="message"
          rows={6}
          required
          placeholder="Tell us about your goals, current systems, and what you're looking to test."
          className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none transition focus:border-teal-400/40 focus:ring-2 focus:ring-teal-400/20"
        />
      </div>

      <div className="lg:col-span-2 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "loading"}
          className={cn(
            "inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold",
            "bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B] text-[#041224]",
            "transition hover:brightness-110 disabled:opacity-60"
          )}
        >
          {status === "loading" ? "Sending…" : "Send it today"}
        </button>
        {status === "success" && (
          <p className="text-sm text-emerald-300">Thanks—your message was sent. We'll get back to you shortly.</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-300">{error}</p>
        )}
        <p className="text-xs text-white/60">
          Prefer email? Reach us at {" "}
          <a href="mailto:nick@growpathdigital.com" className="font-semibold text-teal-300">nick@growpathdigital.com</a>.
        </p>
      </div>
    </form>
  );
}

function Field({ label, name, placeholder, type = "text", required = false }: { label: string; name: string; placeholder?: string; type?: string; required?: boolean; }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-white/80">
      <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/60">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none transition focus:border-teal-400/40 focus:ring-2 focus:ring-teal-400/20"
      />
    </label>
  );
}
