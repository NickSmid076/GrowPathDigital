import { NextResponse } from "next/server";
import { z } from "zod";
import { calculateLeadResults } from "@/lib/leadLogic";
import { generateLeadInsights } from "@/lib/insightsGenerator";

const LeadSchema = z.object({
  industry: z.string(),
  country: z.string(),
  websiteVisitors: z.number().nonnegative(),
  marketingSpend: z.number().nonnegative(),
  clientValue: z.number().nonnegative(),
  salesCycleDays: z.number().min(1).max(365),
  conversionRate: z.number().min(0).max(100),
  leadToClientRate: z.number().min(0).max(100),
  trafficSources: z.array(z.string()),
  organicSplit: z.number().min(0).max(100),
  aiLevel: z.enum(["None", "Basic", "Advanced"]),
  automation: z.enum(["None", "Partial", "Full"]),
  retargeting: z.boolean(),
  desiredLeadGrowth: z.number().min(0).max(500),
  conversionUplift: z.number().min(0).max(500),
  extraBudget: z.number().nonnegative(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = LeadSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400, headers: privacyHeaders }
      );
    }

    const results = calculateLeadResults(parsed.data);
    const insights = generateLeadInsights(parsed.data as any, results as any);
    return NextResponse.json(
      { ...results, insights },
      { status: 200, headers: privacyHeaders }
    );
  } catch (e) {
    return NextResponse.json(
      { error: "Unexpected error" },
      { status: 500, headers: privacyHeaders }
    );
  }
}

const privacyHeaders: HeadersInit = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
  "Surrogate-Control": "no-store",
};
