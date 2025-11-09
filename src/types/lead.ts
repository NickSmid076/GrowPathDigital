export interface LeadInput {
  industry: string;
  country: string;
  websiteVisitors: number;
  marketingSpend: number;
  clientValue: number;
  salesCycleDays: number;
  conversionRate: number; // % of visitors to leads
  leadToClientRate: number; // % of leads to paying clients
  trafficSources: string[]; // e.g. ["Organic","Paid","Referral","Social"]
  organicSplit: number; // % of spend/effort organic vs paid
  aiLevel: "None" | "Basic" | "Advanced";
  automation: "None" | "Partial" | "Full";
  retargeting: boolean;
  desiredLeadGrowth: number; // target monthly %
  conversionUplift: number; // target % uplift additional
  extraBudget: number; // additional monthly budget €
}

export interface LeadResults {
  leadGrowth: number; // % uplift vs baseline
  roi: number; // projected ROI %
  annualRevenue: number; // optimized annual revenue (12 months) baseline adjusted for uplift progression
  cplImprovement: number; // % improvement cost per lead
  cacImprovement: number; // % improvement cost per acquisition
  pipelineSpeed: number; // % pipeline acceleration approximation
  baseline: {
    visitors: number;
    leads: number;
    clients: number;
    revenuePerMonth: number;
  };
  optimized: {
    leads: number;
    clients: number;
    revenuePerMonth: number;
  };
  chartData: {
    months: { month: number; baseline: number; optimized: number }[];
  };
  insights: string[];
}
