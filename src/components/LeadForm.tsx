"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { LeadInput } from "@/types/lead";
import { ChevronDown, ToggleRight } from "lucide-react";

type LeadFormProps = {
  onSubmit: (data: LeadInput) => void | Promise<void>;
  loading?: boolean;
};

const industries = ["Software", "Professional Services", "E-commerce", "Finance", "Healthcare"];
const countries = ["US", "UK", "DE", "NL", "FR", "ES"];
const aiLevels: LeadInput["aiLevel"][] = ["None", "Basic", "Advanced"];
const automations: LeadInput["automation"][] = ["None", "Partial", "Full"];
const sourceOptions = ["Organic", "Paid", "Referral", "Social"];

export default function LeadForm({ onSubmit, loading }: LeadFormProps) {
  const [formData, setFormData] = useState<LeadInput>({
    industry: "",
    country: "",
    websiteVisitors: 5000,
    marketingSpend: 8000,
    clientValue: 15000,
    salesCycleDays: 45,
    conversionRate: 2.5,
    leadToClientRate: 18,
    trafficSources: ["Organic", "Paid"],
    organicSplit: 70,
    aiLevel: "Basic",
    automation: "Partial",
    retargeting: true,
    desiredLeadGrowth: 40,
    conversionUplift: 25,
    extraBudget: 3000,
  });

  const toggleSource = (label: string) => {
    setFormData((p) => {
      const has = p.trafficSources.includes(label);
      return {
        ...p,
        trafficSources: has
          ? p.trafficSources.filter((s) => s !== label)
          : [...p.trafficSources, label],
      };
    });
  };

  const handleSubmit = () => onSubmit(formData);

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Business Profile */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">Business Profile</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-white/60">Industry</label>
              <div className="relative mt-1">
                <select
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full appearance-none rounded-lg border border-white/15 bg-white/5 px-3 py-2 pr-8 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]"
                >
                  <option value="">Select</option>
                  {industries.map((i) => (
                    <option key={i} value={i} className="bg-[#0C2340]">{i}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              </div>
            </div>
            <div>
              <label className="text-xs text-white/60">Country</label>
              <div className="relative mt-1">
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full appearance-none rounded-lg border border-white/15 bg-white/5 px-3 py-2 pr-8 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]"
                >
                  <option value="">Select</option>
                  {countries.map((c) => (
                    <option key={c} value={c} className="bg-[#0C2340]">{c}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              </div>
            </div>
            <div>
              <label className="text-xs text-white/60">Monthly Website Visitors</label>
              <input type="number" value={formData.websiteVisitors} onChange={(e) => setFormData({ ...formData, websiteVisitors: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]" />
            </div>
            <div>
              <label className="text-xs text-white/60">Monthly Marketing Spend (€)</label>
              <input type="number" value={formData.marketingSpend} onChange={(e) => setFormData({ ...formData, marketingSpend: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]" />
            </div>
            <div>
              <label className="text-xs text-white/60">Average Client Value (€)</label>
              <input type="number" value={formData.clientValue} onChange={(e) => setFormData({ ...formData, clientValue: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]" />
            </div>
            <div>
              <label className="text-xs text-white/60">Conversion Rate (%)</label>
              <input type="number" step="0.1" value={formData.conversionRate} onChange={(e) => setFormData({ ...formData, conversionRate: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]" />
            </div>
            <div>
              <label className="text-xs text-white/60">Sales Cycle Length (days)</label>
              <input type="range" min={1} max={180} value={formData.salesCycleDays} onChange={(e) => setFormData({ ...formData, salesCycleDays: Number(e.target.value) })} className="mt-3 w-full" />
              <div className="text-xs text-white/60">{formData.salesCycleDays} days</div>
            </div>
            <div>
              <label className="text-xs text-white/60">Lead-to-Client Conversion (%)</label>
              <input type="number" step="0.1" value={formData.leadToClientRate} onChange={(e) => setFormData({ ...formData, leadToClientRate: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]" />
            </div>
          </div>
        </div>

        {/* Funnel Characteristics */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">Funnel Characteristics</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-white/60">Traffic Sources</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {sourceOptions.map((s) => {
                  const active = formData.trafficSources.includes(s);
                  return (
                    <button
                      type="button"
                      key={s}
                      onClick={() => toggleSource(s)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        active ? "border-[#00E0C6] bg-[#00E0C6]/10 text-[#00E0C6]" : "border-white/15 bg-white/5 text-white/70 hover:border-white/25"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label className="text-xs text-white/60">Organic vs Paid Split (% Organic)</label>
              <input type="range" min={0} max={100} value={formData.organicSplit} onChange={(e) => setFormData({ ...formData, organicSplit: Number(e.target.value) })} className="mt-3 w-full" />
              <div className="text-xs text-white/60">{formData.organicSplit}% / {100 - formData.organicSplit}%</div>
            </div>
            <div>
              <label className="text-xs text-white/60">AI Personalization Level</label>
              <div className="relative mt-1">
                <select
                  value={formData.aiLevel}
                  onChange={(e) => setFormData({ ...formData, aiLevel: e.target.value as LeadInput["aiLevel"] })}
                  className="w-full appearance-none rounded-lg border border-white/15 bg-white/5 px-3 py-2 pr-8 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]"
                >
                  {aiLevels.map((l) => (
                    <option key={l} value={l} className="bg-[#0C2340]">{l}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              </div>
            </div>
            <div>
              <label className="text-xs text-white/60">Lead Nurturing Automation</label>
              <div className="relative mt-1">
                <select
                  value={formData.automation}
                  onChange={(e) => setFormData({ ...formData, automation: e.target.value as LeadInput["automation"] })}
                  className="w-full appearance-none rounded-lg border border-white/15 bg-white/5 px-3 py-2 pr-8 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]"
                >
                  {automations.map((l) => (
                    <option key={l} value={l} className="bg-[#0C2340]">{l}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-white/60">Retargeting Campaigns Active</label>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, retargeting: !formData.retargeting })}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                  formData.retargeting ? "border-[#00E0C6] bg-[#00E0C6]/10 text-[#00E0C6]" : "border-white/15 bg-white/5 text-white/70"
                }`}
              >
                <ToggleRight className="h-4 w-4" /> {formData.retargeting ? "On" : "Off"}
              </button>
            </div>
          </div>
        </div>

        {/* Growth Ambition */}
        <div className="space-y-2 md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">Growth Ambition</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-white/60">Desired Monthly Lead Growth (%)</label>
              <input type="range" min={0} max={300} value={formData.desiredLeadGrowth} onChange={(e) => setFormData({ ...formData, desiredLeadGrowth: Number(e.target.value) })} className="mt-3 w-full" />
              <div className="text-xs text-white/60">{formData.desiredLeadGrowth}%</div>
            </div>
            <div>
              <label className="text-xs text-white/60">Target Conversion Uplift (%)</label>
              <input type="range" min={0} max={200} value={formData.conversionUplift} onChange={(e) => setFormData({ ...formData, conversionUplift: Number(e.target.value) })} className="mt-3 w-full" />
              <div className="text-xs text-white/60">{formData.conversionUplift}%</div>
            </div>
            <div>
              <label className="text-xs text-white/60">Additional Monthly Budget (€)</label>
              <input type="number" value={formData.extraBudget} onChange={(e) => setFormData({ ...formData, extraBudget: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-[#00E0C6]" />
            </div>
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={loading}
        onClick={handleSubmit}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#00A86B] to-[#00E0C6] px-6 py-3 font-semibold text-white shadow-lg shadow-[#00E0C6]/20 disabled:opacity-50"
      >
        {loading ? "Simulating…" : "Simulate My Funnel"}
      </motion.button>
      <p className="mt-3 text-center text-xs text-white/60">
        We only use your inputs to generate anonymized insights. {" "}
        <Link href="/privacy" className="text-[#00E0C6] underline">Learn how we handle data</Link>.
      </p>
    </div>
  );
}
