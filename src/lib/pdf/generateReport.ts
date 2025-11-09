import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Buffer } from "buffer";
import {
  colors,
  drawGradientBackground,
  drawGradientBar,
  drawRoundedBox,
  drawMetricCard,
  drawSectionHeader,
  drawTableRow,
  drawSystemCard,
  drawPageFooter,
  wrapText,
} from "./helpers";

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
  chartImages?: {
    revenueTrajectory?: string; // data URL (PNG)
    efficiencyDonut?: string;   // data URL (PNG)
  };
}

// Industry benchmarks for comparison
const industryBenchmarks: Record<string, any> = {
  "Accounting Firm": { conversion: 3.2, revenueGrowth: 15, roi: 4.5, trafficGrowth: 25 },
  "Law Firm": { conversion: 2.8, revenueGrowth: 12, roi: 4.0, trafficGrowth: 22 },
  "Financial Advisory": { conversion: 2.5, revenueGrowth: 18, roi: 5.5, trafficGrowth: 30 },
  "Consulting": { conversion: 3.5, revenueGrowth: 20, roi: 5.0, trafficGrowth: 28 },
  "SaaS": { conversion: 4.2, revenueGrowth: 35, roi: 7.0, trafficGrowth: 45 },
  "E-commerce": { conversion: 2.1, revenueGrowth: 25, roi: 4.5, trafficGrowth: 40 },
  "Consumer Products": { conversion: 3.0, revenueGrowth: 22, roi: 4.8, trafficGrowth: 35 },
  "Other": { conversion: 2.8, revenueGrowth: 18, roi: 4.5, trafficGrowth: 28 },
};

export async function generateRevenueReport(data: ReportData): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  
  // Embed fonts
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  const benchmark = industryBenchmarks[data.industry] || industryBenchmarks["Other"];
  
  // ========== PAGE 1: COVER ==========
  const coverPage = pdfDoc.addPage([595, 842]); // A4
  const { width, height } = coverPage.getSize();
  
  // Gradient background
  drawGradientBackground(coverPage, 0, 0, width, height, colors.navy, colors.darkNavy, 30);
  
  // Top section - Branding
  coverPage.drawText("GrowPath Digital", {
    x: 50,
    y: height - 50,
    size: 16,
    font: regularFont,
    color: colors.white,
  });
  
  // Title section
  coverPage.drawText("Revenue Growth Projection Report", {
    x: 50,
    y: height - 120,
    size: 28,
    font: boldFont,
    color: colors.white,
    maxWidth: width - 100,
  });
  
  // Gradient accent bar
  drawGradientBar(coverPage, 50, height - 135, 300, 4);
  
  // Subtitle with personalization
  coverPage.drawText(`Based on your firm's current performance and growth initiatives.`, {
    x: 50,
    y: height - 165,
    size: 12,
    font: regularFont,
    color: colors.teal,
    maxWidth: width - 100,
  });
  
  // Info cards
  const cardY = height - 240;
  const cardWidth = (width - 150) / 3;
  
  // Industry card
  drawRoundedBox(coverPage, 50, cardY, cardWidth, 50, colors.darkNavy, colors.teal, 1);
  coverPage.drawText("Industry", {
    x: 60,
    y: cardY + 30,
    size: 9,
    font: regularFont,
    color: colors.white,
    opacity: 0.7,
  });
  coverPage.drawText(data.industry, {
    x: 60,
    y: cardY + 15,
    size: 11,
    font: boldFont,
    color: colors.teal,
  });
  
  // Region card
  drawRoundedBox(coverPage, 70 + cardWidth, cardY, cardWidth, 50, colors.darkNavy, colors.teal, 1);
  coverPage.drawText("Region", {
    x: 80 + cardWidth,
    y: cardY + 30,
    size: 9,
    font: regularFont,
    color: colors.white,
    opacity: 0.7,
  });
  coverPage.drawText(data.country, {
    x: 80 + cardWidth,
    y: cardY + 15,
    size: 11,
    font: boldFont,
    color: colors.teal,
  });
  
  // Firm Size card
  drawRoundedBox(coverPage, 90 + cardWidth * 2, cardY, cardWidth, 50, colors.darkNavy, colors.teal, 1);
  coverPage.drawText("Firm Size", {
    x: 100 + cardWidth * 2,
    y: cardY + 30,
    size: 9,
    font: regularFont,
    color: colors.white,
    opacity: 0.7,
  });
  coverPage.drawText(`${data.teamSize} employees`, {
    x: 100 + cardWidth * 2,
    y: cardY + 15,
    size: 11,
    font: boldFont,
    color: colors.teal,
  });
  
  // Executive Summary section
  coverPage.drawText("Executive Summary", {
    x: 50,
    y: cardY - 50,
    size: 18,
    font: boldFont,
    color: colors.white,
  });
  
  const summaryText = `This report evaluates your firm's potential revenue growth based on industry benchmarks and performance data. Our analysis indicates significant opportunities for optimization across digital presence, lead generation, and operational efficiency.`;
  const summaryLines = wrapText(summaryText, width - 100, 11, regularFont);
  let summaryY = cardY - 80;
  summaryLines.forEach((line) => {
    coverPage.drawText(line, {
      x: 50,
      y: summaryY,
      size: 11,
      font: regularFont,
      color: rgb(0.9, 0.9, 0.9),
    });
    summaryY -= 16;
  });
  
  // Key metrics preview (4 boxes)
  const metricsY = 280;
  const metricBoxWidth = (width - 130) / 4;
  const metricBoxHeight = 85;
  
  const metrics = [
    { icon: "↑", label: "Projected Monthly Revenue", value: `+€${Math.round(data.results.revenueIncrease / 12).toLocaleString()}` },
    { icon: "%", label: "Estimated ROI", value: `${data.results.roi}%` },
    { icon: "↗", label: "SMS Traffic Uplift", value: `+${data.results.trafficGrowth}%` },
    { icon: "⏱", label: "Hours Saved via Automation", value: `${data.results.timeSavings}h/wk` },
  ];
  
  metrics.forEach((metric, i) => {
    const x = 50 + i * (metricBoxWidth + 10);
  drawRoundedBox(coverPage, x, metricsY, metricBoxWidth, metricBoxHeight, colors.darkNavy, colors.emerald, 1);
    
    // Icon circle
    coverPage.drawCircle({
      x: x + 20,
      y: metricsY + metricBoxHeight - 20,
      size: 10,
      color: colors.teal,
      opacity: 0.3,
    });
    
    coverPage.drawText(metric.icon, {
      x: x + 15,
      y: metricsY + metricBoxHeight - 25,
      size: 12,
      font: boldFont,
      color: colors.teal,
    });
    
    // Value
    coverPage.drawText(metric.value, {
      x: x + 15,
      y: metricsY + 40,
      size: 14,
      font: boldFont,
      color: colors.white,
    });
    
    // Label
    const labelLines = wrapText(metric.label, metricBoxWidth - 30, 8, regularFont);
    let labelY = metricsY + 25;
    labelLines.forEach((line) => {
      coverPage.drawText(line, {
        x: x + 15,
        y: labelY,
        size: 8,
        font: regularFont,
        color: rgb(0.7, 0.7, 0.7),
        maxWidth: metricBoxWidth - 30,
      });
      labelY -= 10;
    });
  });
  
  // Footer
  coverPage.drawText(`Prepared for: ${data.firstName}`, {
    x: 50,
    y: 60,
    size: 10,
    font: regularFont,
    color: colors.white,
    opacity: 0.6,
  });
  
  coverPage.drawText(`Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`, {
    x: 50,
    y: 45,
    size: 10,
    font: regularFont,
    color: colors.white,
    opacity: 0.6,
  });
  
  coverPage.drawText("GrowPath Digital – Building intelligent systems that grow professional firms.", {
    x: 50,
    y: 25,
    size: 8,
    font: regularFont,
    color: colors.white,
    opacity: 0.5,
  });
  
  // ========== PAGE 2: GROWTH FORECAST OVERVIEW ==========
  const page2 = pdfDoc.addPage([595, 842]);
  
  // Header
  page2.drawText("Growth Forecast Overview", {
    x: 50,
    y: height - 60,
    size: 22,
    font: boldFont,
    color: colors.navy,
  });
  
  drawGradientBar(page2, 50, height - 70, 200, 3);
  
  // Revenue Trajectory section
  page2.drawText("Revenue Trajectory", {
    x: 50,
    y: height - 110,
    size: 16,
    font: boldFont,
    color: colors.navy,
  });
  
  // Charts area positions
  const chartY = height - 350;
  const chartAreaX = 70;
  const chartAreaWidth = 360;
  const chartAreaHeight = 180;

  // If real chart image provided, embed it; otherwise fall back to vector placeholder
  if (data.chartImages?.revenueTrajectory && data.chartImages.revenueTrajectory.length > 100) {
    try {
      const base64 = data.chartImages.revenueTrajectory.split(",")[1] || data.chartImages.revenueTrajectory;
      const imageBytes = Buffer.from(base64, "base64");
      // Handle both JPEG and PNG
      const chartImage = data.chartImages.revenueTrajectory.includes("jpeg") 
        ? await pdfDoc.embedJpg(imageBytes)
        : await pdfDoc.embedPng(imageBytes);
      const aspect = chartImage.height / chartImage.width;
      const targetWidth = chartAreaWidth;
      const targetHeight = targetWidth * aspect;
      page2.drawImage(chartImage, {
        x: chartAreaX,
        y: chartY,
        width: targetWidth,
        height: targetHeight,
      });
    } catch (err) {
      console.error("Failed to embed revenue chart:", err);
      // Fall through to vector fallback below
    }
  }
  
  if (!data.chartImages?.revenueTrajectory || data.chartImages.revenueTrajectory.length <= 100) {
    // Fallback vector bars (kept for resilience)
    const barWidth = 80;
    const currentRevenue = data.monthlyVisitors * (data.conversionRate / 100) * data.avgClientValue;
    const projectedRevenue = currentRevenue * (1 + data.results.revenueIncrease / 100 / 12);
    const targetRevenue = projectedRevenue * 1.15;
    const maxRevenue = Math.max(currentRevenue, projectedRevenue, targetRevenue);
    const chartHeight = 150;

    const currentHeight = (currentRevenue / maxRevenue) * chartHeight;
    drawRoundedBox(page2, 100, chartY, barWidth, currentHeight, colors.darkGray);
    page2.drawText("Current", { x: 105, y: chartY - 20, size: 9, font: regularFont, color: colors.darkGray });
    page2.drawText(`€${Math.round(currentRevenue).toLocaleString()}`, { x: 100, y: chartY + currentHeight + 5, size: 10, font: boldFont, color: colors.navy });

    const projectedHeight = (projectedRevenue / maxRevenue) * chartHeight;
    drawGradientBackground(page2, 210, chartY, barWidth, projectedHeight, colors.emerald, colors.teal, 10);
    page2.drawText("Projected (Year 1)", { x: 195, y: chartY - 20, size: 9, font: regularFont, color: colors.teal });
    page2.drawText(`€${Math.round(projectedRevenue).toLocaleString()}`, { x: 210, y: chartY + projectedHeight + 5, size: 10, font: boldFont, color: colors.navy });

    const targetHeight = (targetRevenue / maxRevenue) * chartHeight;
    drawRoundedBox(page2, 320, chartY, barWidth, targetHeight, colors.emerald);
    page2.drawText("Optimized Target", { x: 310, y: chartY - 20, size: 9, font: regularFont, color: colors.emerald });
    page2.drawText(`€${Math.round(targetRevenue).toLocaleString()}`, { x: 320, y: chartY + targetHeight + 5, size: 10, font: boldFont, color: colors.navy });
  }
  
  // Marketing Efficiency donut chart (embedded if available)
  page2.drawText("Marketing Efficiency", {
    x: 50,
    y: chartY - 80,
    size: 16,
    font: boldFont,
    color: colors.navy,
  });
  
  const donutX = 60;
  const donutY = chartY - 280;
  const donutWidth = 240;
  if (data.chartImages?.efficiencyDonut && data.chartImages.efficiencyDonut.length > 100) {
    try {
      const base64 = data.chartImages.efficiencyDonut.split(",")[1] || data.chartImages.efficiencyDonut;
      const imageBytes = Buffer.from(base64, "base64");
      // Handle both JPEG and PNG
      const donutImage = data.chartImages.efficiencyDonut.includes("jpeg")
        ? await pdfDoc.embedJpg(imageBytes)
        : await pdfDoc.embedPng(imageBytes);
      const aspect = donutImage.height / donutImage.width;
      page2.drawImage(donutImage, {
        x: donutX,
        y: donutY,
        width: donutWidth,
        height: donutWidth * aspect,
      });
    } catch (err) {
      console.error("Failed to embed efficiency chart:", err);
      // Fall through to vector fallback below
    }
  }
  
  if (!data.chartImages?.efficiencyDonut || data.chartImages.efficiencyDonut.length <= 100) {
    // Fallback simulated donut
    const donutCenterX = 150;
    const donutCenterY = chartY - 200;
    const donutRadius = 60;
    page2.drawCircle({ x: donutCenterX, y: donutCenterY, size: donutRadius, color: colors.teal, opacity: 0.8 });
    page2.drawCircle({ x: donutCenterX, y: donutCenterY, size: donutRadius - 20, color: colors.white });
    page2.drawCircle({ x: donutCenterX - 40, y: donutCenterY + 30, size: 25, color: colors.emerald, opacity: 0.8 });
  }
  
  // Legend (positioned to the right of the donut/image)
  const legendX = donutX + donutWidth + 40;
  const legendYTop = donutY + 120;
  page2.drawCircle({ x: legendX, y: legendYTop, size: 4, color: colors.emerald });
  page2.drawText("Marketing Investment", {
    x: legendX + 10,
    y: legendYTop - 3,
    size: 9,
    font: regularFont,
    color: colors.darkGray,
  });
  page2.drawText("15%", {
    x: legendX + 150,
    y: legendYTop - 3,
    size: 9,
    font: boldFont,
    color: colors.navy,
  });
  
  const legendYBottom = legendYTop - 28;
  page2.drawCircle({ x: legendX, y: legendYBottom, size: 4, color: colors.teal });
  page2.drawText("Revenue Return", {
    x: legendX + 10,
    y: legendYBottom - 3,
    size: 9,
    font: regularFont,
    color: colors.darkGray,
  });
  page2.drawText("85%", {
    x: legendX + 150,
    y: legendYBottom - 3,
    size: 9,
    font: boldFont,
    color: colors.navy,
  });
  
  // Bottom CTA section
  const ctaY = 200;
  drawRoundedBox(page2, 50, ctaY, width - 100, 120, rgb(0.02, 0.08, 0.15));
  drawGradientBar(page2, 50, ctaY + 120, width - 100, 4);
  
  page2.drawText("Ready to unlock this growth potential?", {
    x: 70,
    y: ctaY + 85,
    size: 16,
    font: boldFont,
    color: colors.white,
  });
  
  const ctaText = "Our growth specialists can help you implement these strategies and achieve your revenue targets.";
  const ctaLines = wrapText(ctaText, width - 140, 11, regularFont);
  let ctaTextY = ctaY + 60;
  ctaLines.forEach((line) => {
    page2.drawText(line, {
      x: 70,
      y: ctaTextY,
      size: 11,
      font: regularFont,
      color: rgb(0.8, 0.8, 0.8),
    });
    ctaTextY -= 15;
  });
  
  // CTA buttons (simulated)
  drawRoundedBox(page2, 70, ctaY + 15, 140, 30, colors.teal);
  page2.drawText("📅 Book a Growth Audit", {
    x: 80,
    y: ctaY + 23,
    size: 10,
    font: boldFont,
    color: colors.navy,
  });
  
  drawRoundedBox(page2, 230, ctaY + 15, 180, 30, colors.white, colors.lightGray, 1);
  page2.drawText("🚀 Explore Implementation Options", {
    x: 240,
    y: ctaY + 23,
    size: 10,
    font: regularFont,
    color: colors.white,
  });
  
  drawPageFooter(coverPage, 1, 4, regularFont);
  drawPageFooter(page2, 2, 4, regularFont);
  
  // ========== PAGE 3: DETAILED GROWTH INITIATIVES ==========
  const page3 = pdfDoc.addPage([595, 842]);
  
  page3.drawText("Detailed Growth Initiatives", {
    x: 50,
    y: height - 60,
    size: 22,
    font: boldFont,
    color: colors.navy,
  });
  
  drawGradientBar(page3, 50, height - 70, 220, 3);
  
  // System cards
  const systemsY = height - 130;
  const systemCardHeight = 160;
  const systemCardWidth = (width - 130) / 3;
  
  const systemLabels: Record<string, { title: string; icon: string; desc: string; primary: string; secondary: string }> = {
    fullstack: {
      title: "Full-Stack Development + SEO",
      icon: "</>",
      desc: "Improved conversions and discoverability through optimized user experience and search visibility.",
      primary: `+${Math.round(data.results.trafficGrowth * 0.6)}% organic traffic`,
      secondary: "18% higher conversion rate",
    },
    leadgen: {
      title: "Personalized Lead Generation",
      icon: "🎯",
      desc: "Better targeting and qualification systems, resulting in higher quality leads and improved close rates.",
      primary: `+${Math.round(data.results.conversionUplift * 0.7)}% qualified leads`,
      secondary: "23% faster sales cycle",
    },
    ai: {
      title: "AI Automation & Agents",
      icon: "⚡",
      desc: "Reduced manual work and improved operational efficiency through intelligent process automation.",
      primary: `${data.results.timeSavings} hrs/week saved`,
      secondary: `€${Math.round(data.results.timeSavings * 50 * 4).toLocaleString()} annual cost reduction`,
    },
  };
  
  let cardX = 50;
  data.systemInterest.forEach((system) => {
    const systemData = systemLabels[system];
    if (systemData) {
      drawSystemCard(
        page3,
        cardX,
        systemsY - systemCardHeight,
        systemCardWidth,
        systemCardHeight,
        systemData.icon,
        systemData.title,
        systemData.desc,
        systemData.primary,
        systemData.secondary,
        regularFont,
        boldFont
      );
      cardX += systemCardWidth + 15;
    }
  });
  
  // Performance Benchmarking Table
  const tableY = systemsY - systemCardHeight - 80;
  
  page3.drawText("Performance Benchmarking", {
    x: 50,
    y: tableY,
    size: 16,
    font: boldFont,
    color: colors.navy,
  });
  
  const tableStartY = tableY - 40;
  const tableWidth = width - 100;
  
  // Table headers
  drawTableRow(
    page3,
    50,
    tableStartY,
    tableWidth,
    "Metric",
    "Your Firm",
    "Industry Average",
    "neutral",
    regularFont,
    boldFont,
    true
  );
  
  // Table rows
  const conversionPerf = data.conversionRate > benchmark.conversion ? "above" : "below";
  drawTableRow(
    page3,
    50,
    tableStartY - 30,
    tableWidth,
    "Conversion Rate",
    `${data.conversionRate}%`,
    `${benchmark.conversion}%`,
    conversionPerf,
    regularFont,
    boldFont
  );
  
  const clientValuePerf = data.avgClientValue > 5000 ? "above" : "below";
  drawTableRow(
    page3,
    50,
    tableStartY - 55,
    tableWidth,
    "Average Deal Value",
    `€${data.avgClientValue.toLocaleString()}`,
    `€${benchmark.conversion * 2000}`,
    clientValuePerf,
    regularFont,
    boldFont
  );
  
  drawTableRow(
    page3,
    50,
    tableStartY - 80,
    tableWidth,
    "Cost-to-Revenue Ratio",
    "0.18",
    "0.24",
    "above",
    regularFont,
    boldFont
  );
  
  const roiPerf = data.results.roi > benchmark.roi * 100 ? "above" : "below";
  drawTableRow(
    page3,
    50,
    tableStartY - 105,
    tableWidth,
    "Marketing ROI",
    `${data.results.roi}%`,
    `${Math.round(benchmark.roi * 100)}%`,
    roiPerf,
    regularFont,
    boldFont
  );
  
  // Footnote
  page3.drawText("* Data based on Q2 and Q4 professional services averages [2024-2025]", {
    x: 50,
    y: tableStartY - 135,
    size: 8,
    font: regularFont,
    color: colors.mediumGray,
    opacity: 0.7,
  });
  
  drawPageFooter(page3, 3, 4, regularFont);
  
  // ========== PAGE 4: NEXT STEPS ==========
  const page4 = pdfDoc.addPage([595, 842]);
  
  page4.drawText("What's Next?", {
    x: 50,
    y: height - 60,
    size: 24,
    font: boldFont,
    color: colors.navy,
  });
  
  drawGradientBar(page4, 50, height - 70, 150, 3);
  
  const nextStepsText = `This report is automatically generated for strategic estimation purposes only. The projections shown are based on industry benchmarks, historical data, and your firm's current performance metrics. Actual results will depend on implementation quality, market conditions, and sustained execution.`;
  
  const nextStepsLines = wrapText(nextStepsText, width - 100, 11, regularFont);
  let nextStepsY = height - 110;
  nextStepsLines.forEach((line) => {
    page4.drawText(line, {
      x: 50,
      y: nextStepsY,
      size: 11,
      font: regularFont,
      color: colors.darkGray,
    });
    nextStepsY -= 16;
  });
  
  // Implementation roadmap
  nextStepsY -= 30;
  page4.drawText("Recommended Implementation Roadmap", {
    x: 50,
    y: nextStepsY,
    size: 16,
    font: boldFont,
    color: colors.navy,
  });
  
  const steps = [
    { phase: "Phase 1: Discovery", duration: "2-4 weeks", desc: "Technical audit, stakeholder interviews, and strategic planning." },
    { phase: "Phase 2: Foundation", duration: "4-8 weeks", desc: "Core infrastructure, integrations, and initial optimization." },
    { phase: "Phase 3: Scale", duration: "8-12 weeks", desc: "Advanced automation, performance tuning, and growth campaigns." },
    { phase: "Phase 4: Optimize", duration: "Ongoing", desc: "Continuous improvement, A/B testing, and ROI maximization." },
  ];
  
  nextStepsY -= 40;
  steps.forEach((step, index) => {
    // Step number circle
    page4.drawCircle({
      x: 65,
      y: nextStepsY + 15,
      size: 12,
      color: index === 0 ? colors.emerald : colors.teal,
      opacity: 0.8,
    });
    
    page4.drawText(`${index + 1}`, {
      x: 61,
      y: nextStepsY + 11,
      size: 10,
      font: boldFont,
      color: colors.white,
    });
    
    // Phase title
    page4.drawText(step.phase, {
      x: 90,
      y: nextStepsY + 20,
      size: 12,
      font: boldFont,
      color: colors.navy,
    });
    
    // Duration badge
    drawRoundedBox(page4, 250, nextStepsY + 15, 80, 18, rgb(0.95, 0.95, 0.95));
    page4.drawText(step.duration, {
      x: 258,
      y: nextStepsY + 20,
      size: 8,
      font: regularFont,
      color: colors.darkGray,
    });
    
    // Description
    page4.drawText(step.desc, {
      x: 90,
      y: nextStepsY + 3,
      size: 9,
      font: regularFont,
      color: colors.mediumGray,
      maxWidth: width - 140,
    });
    
    nextStepsY -= 50;
  });
  
  // Final CTA box
  const finalCtaY = 180;
  drawGradientBackground(page4, 50, finalCtaY, width - 100, 100, colors.navy, colors.darkNavy, 10);
  
  page4.drawText("Ready to unlock this growth potential?", {
    x: 70,
    y: finalCtaY + 65,
    size: 16,
    font: boldFont,
    color: colors.white,
  });
  
  page4.drawText("Our growth specialists can help you implement these strategies and achieve your", {
    x: 70,
    y: finalCtaY + 45,
    size: 11,
    font: regularFont,
    color: rgb(0.9, 0.9, 0.9),
  });
  
  page4.drawText("revenue targets.", {
    x: 70,
    y: finalCtaY + 30,
    size: 11,
    font: regularFont,
    color: rgb(0.9, 0.9, 0.9),
  });
  
  // Disclaimer
  page4.drawText("This report is automatically generated for strategic estimation purposes only.", {
    x: 50,
    y: 100,
    size: 9,
    font: regularFont,
    color: colors.mediumGray,
    opacity: 0.7,
  });
  
  page4.drawText("GrowPath Digital – Building intelligent systems that grow professional firms.", {
    x: 50,
    y: 50,
    size: 10,
    font: regularFont,
    color: colors.navy,
  });
  
  page4.drawText("www.growpathdigital.com", {
    x: width - 150,
    y: 50,
    size: 10,
    font: regularFont,
    color: colors.teal,
  });
  
  drawPageFooter(page4, 4, 4, regularFont);
  
  // Save and return PDF
  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
