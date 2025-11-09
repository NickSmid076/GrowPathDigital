import type { LeadInput, LeadResults } from "@/types/lead";

// Separate file name to avoid clashing with existing ROI insights file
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
