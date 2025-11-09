"use client";

import { useState } from "react";
import { INDUSTRY_BENCHMARKS } from "@/lib/roiLogic";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { RoiInput } from "@/types/roi";

const countries = [
  "United Kingdom",
  "United States",
  "Germany",
  "France",
  "Netherlands",
  "Ireland",
  "Spain",
  "Italy",
  "Belgium",
  "Switzerland",
  "Canada",
  "Australia",
  "Other",
];

const formSchema = z.object({
  industry: z.string().min(1),
  country: z.string().min(1),
  hourlyRate: z.number().min(1),
  monthlyRevenue: z.number().min(0),
  teamSize: z.number().min(1).max(500),
  manualHours: z.number().min(0),
  toolCost: z.number().min(0),
  automationUse: z.enum(["None", "Partial", "Extensive"]),
  processType: z.string().min(1),
  errorRate: z.number().min(0).max(100),
  functions: z.array(z.string()).min(1),
  automationCoverage: z.number().min(0).max(100),
  agents: z.array(z.string()),
  implementationCost: z.number().min(0),
  aiCost: z.number().min(0),
});

type FormData = z.infer<typeof formSchema>;

const PROCESS_TYPES = [
  "Reporting",
  "Onboarding",
  "Admin",
  "Analysis",
  "Document processing",
  "Email",
  "Scheduling",
  "Other",
];

const FUNCTIONS = [
  "Data entry",
  "CRM",
  "Reporting",
  "Analysis",
  "Email",
  "Scheduling",
  "Document processing",
];

const AGENTS = [
  "document agent",
  "chat agent",
  "task bot",
  "analysis agent",
  "email agent",
];

export default function RoiForm({ onSubmit, loading }: { onSubmit: (data: RoiInput) => void; loading: boolean }) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      industry: "Accounting",
      country: "United Kingdom",
      hourlyRate: 125,
      monthlyRevenue: 250000,
      teamSize: 15,
      manualHours: 12,
      toolCost: 2500,
      automationUse: "Partial",
      processType: "Reporting",
      errorRate: 6,
      functions: ["Data entry", "CRM", "Reporting"],
      automationCoverage: 63,
      agents: ["document agent", "chat agent"],
      implementationCost: 25000,
      aiCost: 1200,
    },
  });

  const selectedFunctions = watch("functions");
  const selectedAgents = watch("agents");
  const automationCoverage = watch("automationCoverage");
  const teamSize = watch("teamSize");
  const manualHours = watch("manualHours");
  const errorRate = watch("errorRate");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
      {/* 1️⃣ Firm Profile */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00A86B] to-[#00E0C6] flex items-center justify-center text-sm font-bold">1</div>
          Firm Profile
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-white/80 font-medium mb-2">Industry</label>
            <select {...register("industry")} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white">
              {INDUSTRY_BENCHMARKS.map((b) => (
                <option key={b.industry} value={b.industry}>{b.industry}</option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-white/80 font-medium mb-2">Country</label>
            <select {...register("country")} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white">
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white/80 font-medium mb-2">Average Hourly Rate (€)</label>
            <input type="number" {...register("hourlyRate", { valueAsNumber: true })} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white" />
          </div>
          <div>
            <label className="block text-white/80 font-medium mb-2">Average Monthly Revenue (€)</label>
            <input type="number" {...register("monthlyRevenue", { valueAsNumber: true })} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white" />
          </div>
          <div className="col-span-2">
            <label className="block text-white/80 font-medium mb-2">Team Size: {teamSize}</label>
            <input type="range" min={1} max={500} {...register("teamSize", { valueAsNumber: true })} className="w-full" />
          </div>
        </div>
      </div>
      {/* ...existing code for Current Operations and AI Implementation Plan... */}
      {/* Submit Button and DataDisclosure */}
      <div className="flex flex-col items-center gap-4 pt-6">
        <button
          type="submit"
          disabled={loading}
          className="px-12 py-4 bg-gradient-to-r from-[#00A86B] to-[#00E0C6] hover:from-[#00A86B]/90 hover:to-[#00E0C6]/90 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#00E0C6]/25 hover:scale-105 inline-flex items-center gap-2 text-lg"
        >
          {loading ? "Calculating..." : "Calculate My AI ROI"}
        </button>
        <div className="text-white/60 text-xs">
          We only use your inputs to generate insights. <a href="/privacy" className="underline hover:text-[#00E0C6]">How we handle your data</a>
        </div>
      </div>
    </form>
  );
}
