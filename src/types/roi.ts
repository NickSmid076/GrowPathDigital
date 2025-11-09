export interface RoiInput {
  industry: string;
  country: string;
  hourlyRate: number;
  monthlyRevenue: number;
  teamSize: number;
  manualHours: number;
  toolCost: number;
  automationUse: "None" | "Partial" | "Extensive";
  processType: string;
  errorRate: number;
  functions: string[];
  automationCoverage: number;
  agents: string[];
  implementationCost: number;
  aiCost: number;
}

export interface RoiResult {
  roi: number;
  timeSaved: number;
  netBenefit: number;
  paybackMonths: number;
  productivityGain: number;
  readinessScore: number;
  benchmark: IndustryBenchmark;
  insights: string[];
  errorSavings: number;
  annualSavings: number;
  reducedErrorRate: number;
  roiProgression: { month: string; roi: number }[];
  timeSavedByDept: { dept: string; hours: number }[];
}

export interface IndustryBenchmark {
  industry: string;
  avgRoi: number;
  timeSaved: number;
  adoption: number;
}
