import { NextResponse } from "next/server";
import { generateRevenueReport } from "@/lib/pdf/generateReport";

// Force Node.js runtime (pdf-lib + Buffer usage not suitable for Edge runtime)
export const runtime = "nodejs";
// Increase max duration for PDF generation
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // Validate required fields
    if (!data.firstName || !data.email || !data.results) {
      console.error("Missing required fields:", { 
        hasFirstName: !!data.firstName, 
        hasEmail: !!data.email, 
        hasResults: !!data.results 
      });
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    
    console.log("Generating PDF for:", data.firstName, "with charts:", {
      hasRevenueChart: !!data.chartImages?.revenueTrajectory,
      hasEfficiencyChart: !!data.chartImages?.efficiencyDonut
    });
    
    // Generate the PDF
    const pdfBuffer = await generateRevenueReport(data);
    
    console.log("PDF generated successfully, size:", pdfBuffer.length);
    
    // Convert Uint8Array to Buffer for NextResponse
    const buffer = Buffer.from(pdfBuffer);
    
    // Return the PDF as a downloadable file
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=GrowPath_Revenue_Report.pdf",
      },
    });
  } catch (error) {
    console.error("PDF generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate report", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
