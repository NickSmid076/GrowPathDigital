import type { RoiInput } from "@/types/roi";
import type { LeadInput, LeadResults } from "@/types/lead";

export const generateInsights = (input: RoiInput, roi: number): string[] => {
  const insights: string[] = [];

  if (input.functions.includes("Reporting")) {
    insights.push("Automate reporting to reduce manual work by 40% and unlock 2–3 hours per week per consultant.");
  }
  if (input.automationUse === "None") {
    insights.push("Introduce hybrid automation — firms starting AI pilots see average ROI uplift of 180% within 6 months.");
  }
  if (roi > 200) {
    insights.push("Your projected ROI surpasses industry benchmarks — prioritize scaling automation to sustain momentum.");
  }
  if (input.functions.includes("Data entry")) {
    insights.push("Automate repetitive data entry to reduce errors and free up staff for higher-value work.");
  }
  if (input.agents.includes("document agent")) {
    insights.push("Deploy document AI agents to accelerate reconciliation and compliance workflows by 30–50%.");
  }
  if (input.errorRate > 10) {
    insights.push("Reinforce data hygiene and feedback loops — AI systems reach peak efficiency with structured, validated client data.");
  }
  if (input.automationCoverage > 80) {
    insights.push("High automation coverage enables exponential productivity gains — maintain change management focus to ensure adoption.");
  }
  return insights.slice(0, 3);
};

// Also export a lead-specific generator for the Lead Simulator
export const generateLeadInsights = (input: LeadInput, _results: Omit<LeadResults, "insights">): string[] => {
  const insights: string[] = [];

  if (input.automation !== "Full") {
    insights.push(
      "Automate nurturing sequences — AI-driven follow-ups increase conversion rates by 25–40%."
    );
  }
  if (input.organicSplit < 60) {
    insights.push(
      "Optimize Paid–Organic mix — shifting 20% of spend to SEO + retargeting can reduce CAC by up to 35%."
    );
  }
  if (input.aiLevel === "None") {
    insights.push(
      "Deploy AI personalization — firms using tailored lead magnets see up to 3.2× conversion lift."
    );
  }

  return insights.slice(0, 3);
};
