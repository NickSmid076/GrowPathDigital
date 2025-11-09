import type { LeadInput, LeadResults } from "@/types/lead";

export const calculateLeadResults = (input: LeadInput): Omit<LeadResults, "insights"> => {
  const {
    websiteVisitors,
    marketingSpend,
    clientValue,
    conversionRate,
    leadToClientRate,
    aiLevel,
    automation,
    organicSplit,
    retargeting,
    conversionUplift,
    extraBudget,
  } = input;

  // Guard against impossible values
  const safeVisitors = Math.max(websiteVisitors, 0);
  const safeConversion = Math.max(conversionRate, 0);
  const safeLeadToClient = Math.max(leadToClientRate, 0);

  // Baseline calculations
  const leadsPerMonth = safeVisitors * (safeConversion / 100);
  const clientsPerMonth = leadsPerMonth * (safeLeadToClient / 100);
  const revenuePerMonth = clientsPerMonth * clientValue;

  // Optimization boosts per spec
  const aiBoost = aiLevel === "Advanced" ? 0.35 : aiLevel === "Basic" ? 0.15 : 0;
  const automationBoost = automation === "Full" ? 0.25 : automation === "Partial" ? 0.1 : 0;
  const hybridBoost = organicSplit > 50 ? 0.15 : 0.08; // favor organic-balanced mix
  const retargetBoost = retargeting ? 0.12 : 0;
  const uplift = (conversionUplift / 100) + aiBoost + automationBoost + hybridBoost + retargetBoost;

  const optimizedLeads = leadsPerMonth * (1 + uplift);
  const optimizedClients = optimizedLeads * (safeLeadToClient / 100);
  const optimizedRevenue = optimizedClients * clientValue;

  // Efficiency metrics
  const annualAdditionalBudget = extraBudget * 12;
  const totalSpend = marketingSpend + annualAdditionalBudget;
  const newROI = totalSpend > 0 ? ((optimizedRevenue - totalSpend) / totalSpend) * 100 : 0;
  const cpl = leadsPerMonth > 0 ? marketingSpend / leadsPerMonth : 0;
  const newCpl = cpl / (1 + uplift || 1);
  const cac = clientsPerMonth > 0 ? marketingSpend / clientsPerMonth : 0;
  const newCac = cac / (1 + uplift || 1);

  // Progression chart (baseline static vs optimized ramping over 12 months)
  const chartData = {
    months: Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      baseline: revenuePerMonth,
      optimized: revenuePerMonth * (1 + uplift * (i / 12)),
    })),
  };

  return {
    leadGrowth: leadsPerMonth > 0 ? ((optimizedLeads - leadsPerMonth) / leadsPerMonth) * 100 : 0,
    roi: newROI,
    annualRevenue: optimizedRevenue, // approximated final monthly optimized *1, not cumulative
    cplImprovement: cpl > 0 ? ((cpl - newCpl) / cpl) * 100 : 0,
    cacImprovement: cac > 0 ? ((cac - newCac) / cac) * 100 : 0,
    pipelineSpeed: uplift * 100 * 0.4, // approximation from spec
    baseline: {
      visitors: safeVisitors,
      leads: leadsPerMonth,
      clients: clientsPerMonth,
      revenuePerMonth,
    },
    optimized: {
      leads: optimizedLeads,
      clients: optimizedClients,
      revenuePerMonth: optimizedRevenue,
    },
    chartData,
  };
};
