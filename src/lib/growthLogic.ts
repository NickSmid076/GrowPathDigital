/**
 * Growth ROI Calculation Logic
 * McKinsey-style growth projections based on firm characteristics
 */

export interface GrowthInputs {
  firmSize: string;
  goal: string;
  maturity: string;
  automation?: string;
}

export interface GrowthProjection {
  currentState: number;
  projectedGrowth: number;
  percentageIncrease: number;
  timelineMonths: number;
}

export interface GrowthInsight {
  category: string;
  metric: string;
  impact: string;
  benchmark: string;
}

/**
 * Calculate growth ROI based on firm profile
 */
export function calculateGrowthROI(inputs: GrowthInputs): number {
  const { firmSize, goal, maturity } = inputs;
  
  // Base ROI by primary goal (percentage points)
  const baseROI: Record<string, number> = {
    Pipeline: 18,
    Retention: 12,
    Upsell: 9,
    Capacity: 14,
  };

  // Maturity multiplier
  const maturityMultiplier: Record<string, number> = {
    High: 1.6,
    Medium: 1.2,
    Low: 0.9,
  };

  // Firm size factor (larger firms have more leverage)
  const sizeFactor: Record<string, number> = {
    "1-10": 1.0,
    "10-25": 1.2,
    "25-50": 1.3,
    "50+": 1.5,
  };

  const roi = 
    (baseROI[goal] || 15) * 
    (maturityMultiplier[maturity] || 1.0) * 
    (sizeFactor[firmSize] || 1.0);

  return parseFloat(roi.toFixed(1));
}

/**
 * Generate projection data for visualization
 */
export function generateProjection(inputs: GrowthInputs): GrowthProjection {
  const roi = calculateGrowthROI(inputs);
  
  return {
    currentState: 100,
    projectedGrowth: 100 + roi,
    percentageIncrease: roi,
    timelineMonths: inputs.maturity === "High" ? 6 : inputs.maturity === "Medium" ? 9 : 12,
  };
}

/**
 * Generate strategic insights based on inputs
 */
export function generateInsights(inputs: GrowthInputs): GrowthInsight[] {
  const { firmSize, goal, maturity, automation } = inputs;
  const insights: GrowthInsight[] = [];

  // Pipeline insights
  if (goal === "Pipeline") {
    insights.push({
      category: "Client Acquisition",
      metric: "Lead Conversion Rate",
      impact: maturity === "High" 
        ? "Firms with similar profiles achieved 25–35% faster client acquisition"
        : "Opportunity to improve lead qualification by 18–22%",
      benchmark: "Industry avg: 2.3% → Target: 4.1%",
    });
  }

  // Retention insights
  if (goal === "Retention" || maturity === "High") {
    insights.push({
      category: "Client Retention",
      metric: "Churn Reduction",
      impact: "AI-driven nurturing systems improved retention by 12–18% within 6 months",
      benchmark: "Retention rate: 78% → 91%",
    });
  }

  // Upsell insights
  if (goal === "Upsell") {
    insights.push({
      category: "Revenue Expansion",
      metric: "Cross-sell Success",
      impact: "Automated upsell journeys increased service adoption by 23–28%",
      benchmark: "Services per client: 1.4 → 2.1",
    });
  }

  // Capacity insights
  if (goal === "Capacity" || automation === "Manual") {
    insights.push({
      category: "Operational Efficiency",
      metric: "Time Saved",
      impact: "Workflow automation reduced manual tasks by 15+ hours/week per team member",
      benchmark: "Manual hours: 68% → 23%",
    });
  }

  // Firm size specific insights
  if (firmSize === "50+" || firmSize === "25-50") {
    insights.push({
      category: "Scale Efficiency",
      metric: "Cost Per Acquisition",
      impact: "Hybrid lead generation reduced CAC by 22% across comparable firms",
      benchmark: "CAC: $1,240 → $968",
    });
  }

  // Maturity-based recommendations
  if (maturity === "Low") {
    insights.push({
      category: "Foundation Building",
      metric: "Data Infrastructure",
      impact: "Connected systems improve decision-making speed by 3.2x",
      benchmark: "Time to insight: 14 days → 4 days",
    });
  }

  // Always include automation insight if applicable
  if (automation === "Manual" || automation === "Partially automated") {
    insights.push({
      category: "Automation Opportunity",
      metric: "Workflow Efficiency",
      impact: "Firms automating key workflows saw 34% improvement in team capacity",
      benchmark: "Projects/quarter: 12 → 16",
    });
  }

  return insights;
}

/**
 * Generate chart data for visualization
 */
export function generateChartData(projection: GrowthProjection) {
  return [
    {
      name: "Current",
      value: projection.currentState,
      label: "Baseline",
      fill: "#4B5563",
    },
    {
      name: `${projection.timelineMonths}mo`,
      value: projection.projectedGrowth,
      label: `+${projection.percentageIncrease}%`,
      fill: "#00E0C6",
    },
  ];
}

/**
 * Determine CTA messaging based on results
 */
export function getCtaMessage(roi: number): { title: string; description: string } {
  if (roi >= 20) {
    return {
      title: "High Growth Potential Identified",
      description: "Your profile indicates strong opportunities for measurable growth. Let's build your roadmap.",
    };
  } else if (roi >= 15) {
    return {
      title: "Solid Growth Runway Ahead",
      description: "Strategic systems can unlock significant value for your firm. Let's map your path forward.",
    };
  } else {
    return {
      title: "Foundation Growth Opportunities",
      description: "Building the right infrastructure now sets the stage for compounding returns.",
    };
  }
}
