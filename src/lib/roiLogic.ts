import type { RoiInput, RoiResult, IndustryBenchmark } from "@/types/roi";

const efficiencyFactor = {
  None: 0.6,
  Partial: 0.35,
  Extensive: 0.15,
};

export const INDUSTRY_BENCHMARKS: IndustryBenchmark[] = [
  { industry: "Accounting", avgRoi: 210, timeSaved: 6.5, adoption: 52 },
  { industry: "Law", avgRoi: 180, timeSaved: 5.2, adoption: 43 },
  { industry: "Financial Advisory", avgRoi: 260, timeSaved: 8.1, adoption: 60 },
  { industry: "Consulting", avgRoi: 230, timeSaved: 7.5, adoption: 56 },
  { industry: "SaaS", avgRoi: 300, timeSaved: 9.2, adoption: 70 },
];

export function getBenchmark(industry: string): IndustryBenchmark {
  return (
    INDUSTRY_BENCHMARKS.find((b) => b.industry === industry) || INDUSTRY_BENCHMARKS[0]
  );
}

export function calculateRoi(input: RoiInput): RoiResult {
  const factor = efficiencyFactor[input.automationUse];
  const timeSaved = input.manualHours * (input.automationCoverage / 100) * factor;
  const annualSavings = input.teamSize * timeSaved * input.hourlyRate * 52;
  const reducedErrorRate = input.errorRate * 0.5;
  const errorSavings = (input.monthlyRevenue * 12) * ((input.errorRate - reducedErrorRate) / 100) * 0.25;
  const totalCost = input.implementationCost + input.aiCost * 12;
  const netBenefit = annualSavings + errorSavings - totalCost;
  const roi = totalCost > 0 ? (netBenefit / totalCost) * 100 : 0;
  const paybackMonths = annualSavings > 0 ? input.implementationCost / (annualSavings / 12) : 0;
  const productivityGain = input.manualHours > 0 ? (timeSaved / input.manualHours) * 100 : 0;
  const readinessScore = Math.round(
    (input.automationCoverage * 0.4) +
    (input.agents.length * 10) +
    (input.functions.length * 5) +
    (input.automationUse === "Extensive" ? 20 : input.automationUse === "Partial" ? 10 : 0)
  );
  const benchmark = getBenchmark(input.industry);

  // ROI progression (12 months)
  const roiProgression = Array.from({ length: 12 }, (_, i) => ({
    month: `Month ${i + 1}`,
    roi: Math.round((roi / 12) * (i + 1)),
  }));

  // Time saved by department (mocked for now)
  const timeSavedByDept = [
    { dept: "Finance", hours: Math.round(timeSaved * 0.32 * 10) / 10 },
    { dept: "Operations", hours: Math.round(timeSaved * 0.26 * 10) / 10 },
    { dept: "Client Services", hours: Math.round(timeSaved * 0.18 * 10) / 10 },
    { dept: "Admin", hours: Math.round(timeSaved * 0.16 * 10) / 10 },
    { dept: "HR", hours: Math.round(timeSaved * 0.08 * 10) / 10 },
  ];

  return {
    roi: Math.round(roi * 10) / 10,
    timeSaved: Math.round(timeSaved * 10) / 10,
    netBenefit: Math.round(netBenefit),
    paybackMonths: Math.round(paybackMonths * 10) / 10,
    productivityGain: Math.round(productivityGain),
    readinessScore: Math.min(readinessScore, 100),
    benchmark,
    insights: [], // filled by insightsGenerator
    errorSavings: Math.round(errorSavings),
    annualSavings: Math.round(annualSavings),
    reducedErrorRate: Math.round(reducedErrorRate * 10) / 10,
    roiProgression,
    timeSavedByDept,
  };
}
