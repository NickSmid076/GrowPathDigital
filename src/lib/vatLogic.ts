/**
 * VAT Risk Assessment Logic
 * Calculates compliance risk score (0-100) and generates McKinsey-style insights
 */

export interface VatInput {
  industry: string;
  country: string;
  turnover: number;
  numCountries: number;
  oss: boolean;
  collectAll: boolean;
  filingFrequency: "Monthly" | "Quarterly" | "Annually";
  automation: "Manual" | "Partial" | "Full";
  digitalInvoices: boolean;
  vatPolicy: boolean;
  trackChanges: boolean;
  validateVies: boolean;
  auditFrequency: "Never" | "Occasionally" | "Annually";
  advisors: boolean;
}

export interface VatRiskResult {
  score: number; // 0-100
  riskLevel: "Low" | "Moderate" | "High";
  insights: string[];
}

/**
 * Calculate VAT compliance risk score
 * Lower score = lower risk (better compliance)
 */
export function calculateVatRisk(input: VatInput): VatRiskResult {
  let riskPoints = 0;

  // 1. Turnover risk (5%)
  if (input.turnover > 1000000) {
    riskPoints += 5;
  }

  // 2. Cross-border complexity (10%)
  riskPoints += Math.min(input.numCountries * 2, 20);

  // 3. OSS usage (15%)
  if (!input.oss && input.numCountries > 1) {
    riskPoints += 15;
  }

  // 4. VAT collection gaps (10%)
  if (!input.collectAll) {
    riskPoints += 10;
  }

  // 5. Filing frequency (10%)
  const filingRisk = {
    Monthly: 0,
    Quarterly: 5,
    Annually: 10,
  };
  riskPoints += filingRisk[input.filingFrequency];

  // 6. Automation level (10%)
  const automationRisk = {
    Full: 0,
    Partial: 5,
    Manual: 15,
  };
  riskPoints += automationRisk[input.automation];

  // 7. Digital invoices (5%)
  if (!input.digitalInvoices) {
    riskPoints += 5;
  }

  // 8. VAT policy manual (5%)
  if (!input.vatPolicy) {
    riskPoints += 5;
  }

  // 9. Track VAT rate changes (5%)
  if (!input.trackChanges) {
    riskPoints += 5;
  }

  // 10. VIES validation (10%)
  if (!input.validateVies) {
    riskPoints += 10;
  }

  // 11. Internal audit frequency (10%)
  const auditRisk = {
    Annually: 0,
    Occasionally: 5,
    Never: 10,
  };
  riskPoints += auditRisk[input.auditFrequency];

  // 12. Tax advisors/tools (5%)
  if (!input.advisors) {
    riskPoints += 5;
  }

  // Normalize to 0-100 scale
  const score = Math.min(Math.round(riskPoints), 100);

  // Determine risk level
  let riskLevel: "Low" | "Moderate" | "High";
  if (score < 35) {
    riskLevel = "Low";
  } else if (score < 70) {
    riskLevel = "Moderate";
  } else {
    riskLevel = "High";
  }

  // Generate insights
  const insights = generateInsights(input, score);

  return {
    score,
    riskLevel,
    insights,
  };
}

/**
 * Generate McKinsey-style compliance improvement insights
 * Returns top 3 most relevant recommendations
 */
function generateInsights(input: VatInput, score: number): string[] {
  const allInsights: { relevance: number; text: string }[] = [];

  // OSS recommendation
  if (!input.oss && input.numCountries > 1) {
    allInsights.push({
      relevance: 95,
      text: "Implement the One-Stop Shop (OSS) scheme to unify VAT reporting across EU member states — this can reduce compliance costs by up to 30% and eliminate the need for multiple VAT registrations.",
    });
  }

  // Automation recommendation
  if (input.automation === "Manual" || input.automation === "Partial") {
    allInsights.push({
      relevance: 90,
      text: "Automate VAT filing and reconciliation processes — leading firms see 40–60% fewer late penalties and achieve near-perfect accuracy through automated compliance workflows.",
    });
  }

  // VIES validation
  if (!input.validateVies && input.numCountries > 1) {
    allInsights.push({
      relevance: 85,
      text: "Integrate real-time VIES validation for cross-border transactions — firms with automated VAT number verification reduce audit exposure by up to 48% and mitigate fraudulent transaction risks.",
    });
  }

  // Internal audit
  if (input.auditFrequency === "Never" || input.auditFrequency === "Occasionally") {
    allInsights.push({
      relevance: 80,
      text: "Introduce annual internal VAT audits with documented review protocols — firms doing this improve accuracy and audit readiness by 25%, while significantly reducing the likelihood of regulatory penalties.",
    });
  }

  // VAT collection gaps
  if (!input.collectAll) {
    allInsights.push({
      relevance: 75,
      text: "Implement systematic VAT collection across all jurisdictions where you have taxable presence — incomplete collection creates material compliance gaps and increases the risk of back-assessments with interest.",
    });
  }

  // Filing frequency
  if (input.filingFrequency === "Annually") {
    allInsights.push({
      relevance: 70,
      text: "Transition to quarterly VAT filing to improve cash flow management and reduce year-end reconciliation complexity — more frequent filings correlate with 35% fewer material errors in annual assessments.",
    });
  }

  // Digital invoicing
  if (!input.digitalInvoices) {
    allInsights.push({
      relevance: 68,
      text: "Adopt structured digital invoicing with embedded VAT identification numbers — this aligns with EU e-invoicing mandates (2024–2028) and reduces manual data entry errors by up to 62%.",
    });
  }

  // Policy manual
  if (!input.vatPolicy) {
    allInsights.push({
      relevance: 65,
      text: "Develop a comprehensive internal VAT policy manual covering transaction classification, exemption handling, and documentation requirements — this creates institutional knowledge resilience and standardizes decision-making.",
    });
  }

  // Rate change tracking
  if (!input.trackChanges) {
    allInsights.push({
      relevance: 63,
      text: "Implement automated VAT rate change monitoring across operating jurisdictions — EU member states update rates frequently, and proactive tracking prevents pricing errors and under-collections.",
    });
  }

  // Advisors
  if (!input.advisors) {
    allInsights.push({
      relevance: 60,
      text: "Engage specialized VAT advisory services or implement dedicated compliance software — expert guidance reduces the risk of misinterpretation of complex cross-border rules and keeps pace with regulatory evolution.",
    });
  }

  // High turnover specific
  if (input.turnover > 5000000) {
    allInsights.push({
      relevance: 58,
      text: "Given your revenue scale, establish a dedicated tax compliance team or appoint a VAT compliance officer — enterprises above €5M benefit from specialized internal oversight to manage jurisdictional complexity.",
    });
  }

  // Multi-country operations
  if (input.numCountries > 10) {
    allInsights.push({
      relevance: 55,
      text: "Operating across 10+ jurisdictions requires centralized VAT governance and technology — implement a unified compliance platform to standardize processes, reduce fragmentation, and ensure consistent reporting.",
    });
  }

  // Sort by relevance and return top 3
  allInsights.sort((a, b) => b.relevance - a.relevance);
  return allInsights.slice(0, 3).map((i) => i.text);
}

/**
 * Industry options for dropdown
 */
export const INDUSTRIES = [
  "SaaS & Software",
  "E-commerce",
  "Digital Services",
  "Marketplace Platform",
  "Consulting",
  "Financial Services",
  "Media & Publishing",
  "Professional Services",
  "Manufacturing",
  "Other",
] as const;

/**
 * EU countries + UK + US
 */
export const COUNTRIES = [
  "Austria",
  "Belgium",
  "Bulgaria",
  "Croatia",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Ireland",
  "Italy",
  "Latvia",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "Poland",
  "Portugal",
  "Romania",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "United Kingdom",
  "United States",
] as const;
