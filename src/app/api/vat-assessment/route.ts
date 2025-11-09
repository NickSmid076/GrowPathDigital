import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calculateVatRisk, type VatInput } from "@/lib/vatLogic";

// Zod schema for request validation
const VatAssessmentSchema = z.object({
  industry: z.string().min(1, "Industry is required"),
  country: z.string().min(1, "Country is required"),
  turnover: z.number().min(0, "Turnover must be positive"),
  numCountries: z.number().int().min(1).max(20),
  oss: z.boolean(),
  collectAll: z.boolean(),
  filingFrequency: z.enum(["Monthly", "Quarterly", "Annually"]),
  automation: z.enum(["Manual", "Partial", "Full"]),
  digitalInvoices: z.boolean(),
  vatPolicy: z.boolean(),
  trackChanges: z.boolean(),
  validateVies: z.boolean(),
  auditFrequency: z.enum(["Never", "Occasionally", "Annually"]),
  advisors: z.boolean(),
});

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json();
    const validatedData = VatAssessmentSchema.parse(body);

    // Calculate risk assessment
    const result = calculateVatRisk(validatedData as VatInput);

    // Return result
    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        // GDPR compliance headers
        "X-Data-Usage": "GDPR-Compliant",
        "X-Storage": "None",
      },
    });
  } catch (error: unknown) {
    // Handle validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: error.issues,
        },
        { status: 400 }
      );
    }

    // Handle other errors
    console.error("VAT assessment error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        message: "Failed to process VAT assessment",
      },
      { status: 500 }
    );
  }
}
