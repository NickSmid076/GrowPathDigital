import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calculateRoi } from "@/lib/roiLogic";
import { generateInsights } from "@/lib/insightsGenerator";
import type { RoiInput } from "@/types/roi";

const RoiSchema = z.object({
  industry: z.string(),
  country: z.string(),
  hourlyRate: z.number().min(1),
  monthlyRevenue: z.number().min(0),
  teamSize: z.number().int().min(1).max(500),
  manualHours: z.number().min(0),
  toolCost: z.number().min(0),
  automationUse: z.enum(["None", "Partial", "Extensive"]),
  processType: z.string(),
  errorRate: z.number().min(0).max(100),
  functions: z.array(z.string()),
  automationCoverage: z.number().min(0).max(100),
  agents: z.array(z.string()),
  implementationCost: z.number().min(0),
  aiCost: z.number().min(0),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = RoiSchema.parse(body) as RoiInput;
    const result = calculateRoi(input);
    result.insights = generateInsights(input, result.roi);
    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Data-Usage": "GDPR Compliant | ISO 27001 | SOC 2 Type II",
      },
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed", details: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
