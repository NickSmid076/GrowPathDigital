import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export interface ReportData {
  firstName: string;
  email: string;
  industry: string;
  country: string;
  teamSize: number;
  monthlyVisitors: number;
  conversionRate: number;
  avgClientValue: number;
  marketingSpend: number;
  systemInterest: string[];
  results: {
    revenueIncrease: number;
    roi: number;
    trafficGrowth: number;
    conversionUplift: number;
    timeSavings: number;
  };
}

export async function generateRevenueReport(data: ReportData): Promise<Uint8Array> {
  // Create a new PDF document
  const pdfDoc = await PDFDocument.create();
  
  // Add a page
  const page = pdfDoc.addPage([595, 842]); // A4 size
  const { width, height } = page.getSize();
  
  // Embed fonts
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  
  // Define colors
  const darkBlue = rgb(0.047, 0.137, 0.251); // #0C2340
  const teal = rgb(0, 0.878, 0.776); // #00E0C6
  const emerald = rgb(0, 0.659, 0.42); // #00A86B
  const white = rgb(1, 1, 1);
  const gray = rgb(0.5, 0.5, 0.5);
  
  let yPosition = height - 60;
  
  // Header - GrowPath Digital branding
  page.drawText("GROWPATH DIGITAL", {
    x: 50,
    y: yPosition,
    size: 24,
    font: boldFont,
    color: darkBlue,
  });
  
  yPosition -= 10;
  page.drawRectangle({
    x: 50,
    y: yPosition - 5,
    width: 150,
    height: 3,
    color: teal,
  });
  
  yPosition -= 40;
  
  // Title
  page.drawText("Revenue Growth Projection Report", {
    x: 50,
    y: yPosition,
    size: 20,
    font: boldFont,
    color: darkBlue,
  });
  
  yPosition -= 30;
  
  // Personalization
  page.drawText(`Prepared for: ${data.firstName}`, {
    x: 50,
    y: yPosition,
    size: 12,
    font: regularFont,
    color: gray,
  });
  
  yPosition -= 20;
  page.drawText(`Date: ${new Date().toLocaleDateString("en-US", { 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  })}`, {
    x: 50,
    y: yPosition,
    size: 12,
    font: regularFont,
    color: gray,
  });
  
  yPosition -= 50;
  
  // Business Profile Section
  page.drawText("Business Profile", {
    x: 50,
    y: yPosition,
    size: 16,
    font: boldFont,
    color: darkBlue,
  });
  
  yPosition -= 25;
  
  const profileData = [
    `Industry: ${data.industry}`,
    `Country: ${data.country}`,
    `Team Size: ${data.teamSize} employees`,
    `Monthly Website Visitors: ${data.monthlyVisitors.toLocaleString()}`,
    `Current Conversion Rate: ${data.conversionRate}%`,
    `Average Client Value: €${data.avgClientValue.toLocaleString()}`,
    `Monthly Marketing Spend: €${data.marketingSpend.toLocaleString()}`,
  ];
  
  profileData.forEach((line) => {
    page.drawText(line, {
      x: 70,
      y: yPosition,
      size: 11,
      font: regularFont,
      color: darkBlue,
    });
    yPosition -= 18;
  });
  
  yPosition -= 20;
  
  // Systems of Interest
  page.drawText("Systems of Interest", {
    x: 50,
    y: yPosition,
    size: 16,
    font: boldFont,
    color: darkBlue,
  });
  
  yPosition -= 25;
  
  if (data.systemInterest.length > 0) {
    const systemLabels: Record<string, string> = {
      fullstack: "Full-Stack Development + SEO",
      leadgen: "Lead Generation System",
      ai: "AI Automation & Agents"
    };
    
    data.systemInterest.forEach((system) => {
      page.drawText(`• ${systemLabels[system] || system}`, {
        x: 70,
        y: yPosition,
        size: 11,
        font: regularFont,
        color: darkBlue,
      });
      yPosition -= 18;
    });
  } else {
    page.drawText("No systems selected", {
      x: 70,
      y: yPosition,
      size: 11,
      font: regularFont,
      color: gray,
    });
    yPosition -= 18;
  }
  
  yPosition -= 30;
  
  // Growth Projection Results
  page.drawText("Your Growth Projection", {
    x: 50,
    y: yPosition,
    size: 16,
    font: boldFont,
    color: darkBlue,
  });
  
  yPosition -= 30;
  
  // Results boxes
  const results = [
    { label: "Estimated Revenue Increase", value: `€${data.results.revenueIncrease.toLocaleString()}/year` },
    { label: "Projected ROI", value: `${data.results.roi}%` },
    { label: "Traffic Growth", value: `${data.results.trafficGrowth}%` },
    { label: "Conversion Uplift", value: `${data.results.conversionUplift}%` },
    { label: "Automation Time Savings", value: `${data.results.timeSavings} hrs/week` },
  ];
  
  results.forEach((result, index) => {
    // Draw box background
    page.drawRectangle({
      x: 50,
      y: yPosition - 35,
      width: width - 100,
      height: 40,
      color: rgb(0.95, 0.95, 0.95),
      borderColor: rgb(0.8, 0.8, 0.8),
      borderWidth: 1,
    });
    
    // Label
    page.drawText(result.label, {
      x: 60,
      y: yPosition - 15,
      size: 10,
      font: regularFont,
      color: gray,
    });
    
    // Value
    page.drawText(result.value, {
      x: 60,
      y: yPosition - 30,
      size: 14,
      font: boldFont,
      color: darkBlue,
    });
    
    yPosition -= 50;
  });
  
  yPosition -= 20;
  
  // Disclaimer
  page.drawText("Important Note:", {
    x: 50,
    y: yPosition,
    size: 12,
    font: boldFont,
    color: darkBlue,
  });
  
  yPosition -= 20;
  
  const disclaimer = [
    "These projections are estimates based on industry benchmarks and the inputs you provided.",
    "Actual results may vary depending on implementation, market conditions, and execution quality.",
    "This report is for informational purposes only and does not constitute a guarantee of results."
  ];
  
  disclaimer.forEach((line) => {
    page.drawText(line, {
      x: 50,
      y: yPosition,
      size: 9,
      font: regularFont,
      color: gray,
      maxWidth: width - 100,
    });
    yPosition -= 15;
  });
  
  // Footer
  const footerY = 40;
  page.drawText("GrowPath Digital | Building intelligent systems that grow professional firms.", {
    x: 50,
    y: footerY,
    size: 9,
    font: regularFont,
    color: gray,
  });
  
  page.drawText("www.growpathdigital.com", {
    x: width - 170,
    y: footerY,
    size: 9,
    font: regularFont,
    color: teal,
  });
  
  // Serialize the PDF to bytes
  const pdfBytes = await pdfDoc.save();
  
  return pdfBytes;
}
