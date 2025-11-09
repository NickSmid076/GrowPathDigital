import { PDFPage, RGB, rgb } from "pdf-lib";

// Brand colors matching design tokens
export const colors = {
  navy: rgb(0.047, 0.137, 0.251), // #0C2340
  darkNavy: rgb(0.019, 0.047, 0.09), // #050C17
  emerald: rgb(0, 0.659, 0.42), // #00A86B
  teal: rgb(0, 0.878, 0.776), // #00E0C6
  white: rgb(0.976, 0.980, 0.984), // #F9FAFB
  lightGray: rgb(0.9, 0.9, 0.9),
  mediumGray: rgb(0.6, 0.6, 0.6),
  darkGray: rgb(0.3, 0.3, 0.3),
};

// Draw a gradient background (simulated with overlapping rectangles)
export function drawGradientBackground(
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  height: number,
  colorStart: RGB,
  colorEnd: RGB,
  steps: number = 20
) {
  const stepHeight = height / steps;
  
  for (let i = 0; i < steps; i++) {
    const ratio = i / steps;
    const r = colorStart.red + (colorEnd.red - colorStart.red) * ratio;
    const g = colorStart.green + (colorEnd.green - colorStart.green) * ratio;
    const b = colorStart.blue + (colorEnd.blue - colorStart.blue) * ratio;
    
    page.drawRectangle({
      x,
      y: y + height - (i + 1) * stepHeight,
      width,
      height: stepHeight,
      color: rgb(r, g, b),
    });
  }
}

// Draw a rounded rectangle (simulated with rectangle)
export function drawRoundedBox(
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  height: number,
  color: RGB,
  borderColor?: RGB,
  borderWidth?: number
) {
  page.drawRectangle({
    x,
    y,
    width,
    height,
    color,
    borderColor,
    borderWidth,
  });
}

// Draw a metric card with icon placeholder, label, and value
export function drawMetricCard(
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  height: number,
  label: string,
  value: string,
  icon: string,
  font: any,
  boldFont: any
) {
  // Card background
  drawRoundedBox(page, x, y, width, height, colors.white, colors.lightGray, 1);
  
  // Icon circle (simulated)
  const iconSize = 24;
  page.drawCircle({
    x: x + 20,
    y: y + height - 30,
    size: 12,
    color: colors.teal,
    opacity: 0.2,
  });
  
  // Icon text
  page.drawText(icon, {
    x: x + 14,
    y: y + height - 35,
    size: 16,
    font: boldFont,
    color: colors.teal,
  });
  
  // Value (large)
  page.drawText(value, {
    x: x + 20,
    y: y + height / 2 + 5,
    size: 24,
    font: boldFont,
    color: colors.navy,
  });
  
  // Label (small)
  page.drawText(label, {
    x: x + 20,
    y: y + 20,
    size: 10,
    font,
    color: colors.mediumGray,
    maxWidth: width - 40,
  });
}

// Draw a horizontal gradient bar (accent line)
export function drawGradientBar(
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  height: number
) {
  const steps = 50;
  const stepWidth = width / steps;
  
  for (let i = 0; i < steps; i++) {
    const ratio = i / steps;
    const r = colors.emerald.red + (colors.teal.red - colors.emerald.red) * ratio;
    const g = colors.emerald.green + (colors.teal.green - colors.emerald.green) * ratio;
    const b = colors.emerald.blue + (colors.teal.blue - colors.emerald.blue) * ratio;
    
    page.drawRectangle({
      x: x + i * stepWidth,
      y,
      width: stepWidth,
      height,
      color: rgb(r, g, b),
    });
  }
}

// Draw a section header with gradient accent
export function drawSectionHeader(
  page: PDFPage,
  x: number,
  y: number,
  title: string,
  font: any,
  size: number = 20
) {
  // Draw gradient bar above text
  drawGradientBar(page, x, y + size + 5, 60, 3);
  
  // Draw title
  page.drawText(title, {
    x,
    y,
    size,
    font,
    color: colors.navy,
  });
}

// Draw a performance table row
export function drawTableRow(
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  metric: string,
  yourValue: string,
  benchmark: string,
  performance: "above" | "below" | "neutral",
  font: any,
  boldFont: any,
  isHeader: boolean = false
) {
  const colWidth = width / 4;
  
  if (isHeader) {
    // Header row
    page.drawRectangle({
      x,
      y: y - 5,
      width,
      height: 30,
      color: rgb(0.95, 0.95, 0.95),
    });
    
    page.drawText(metric, { x: x + 10, y: y + 5, size: 10, font: boldFont, color: colors.navy });
    page.drawText(yourValue, { x: x + colWidth + 10, y: y + 5, size: 10, font: boldFont, color: colors.navy });
    page.drawText(benchmark, { x: x + colWidth * 2 + 10, y: y + 5, size: 10, font: boldFont, color: colors.navy });
    page.drawText("Performance", { x: x + colWidth * 3 + 10, y: y + 5, size: 10, font: boldFont, color: colors.navy });
  } else {
    // Data row
    page.drawRectangle({
      x,
      y: y - 5,
      width,
      height: 25,
      color: colors.white,
      borderColor: colors.lightGray,
      borderWidth: 0.5,
    });
    
    page.drawText(metric, { x: x + 10, y: y + 3, size: 9, font, color: colors.darkGray });
    page.drawText(yourValue, { x: x + colWidth + 10, y: y + 3, size: 9, font: boldFont, color: colors.navy });
    page.drawText(benchmark, { x: x + colWidth * 2 + 10, y: y + 3, size: 9, font, color: colors.mediumGray });
    
    // Performance indicator
    const perfColor = performance === "above" ? colors.emerald : performance === "below" ? rgb(0.9, 0.3, 0.3) : colors.mediumGray;
    const perfText = performance === "above" ? "↑ Above" : performance === "below" ? "↓ Below" : "~";
    
    page.drawText(perfText, { x: x + colWidth * 3 + 10, y: y + 3, size: 9, font: boldFont, color: perfColor });
  }
}

// Draw a system initiative card
export function drawSystemCard(
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  height: number,
  icon: string,
  title: string,
  description: string,
  primaryImpact: string,
  secondaryImpact: string,
  font: any,
  boldFont: any
) {
  // Card background with gradient
  drawGradientBackground(page, x, y, width, height, rgb(0.98, 0.99, 0.99), colors.white, 5);
  
  // Border
  page.drawRectangle({
    x,
    y,
    width,
    height,
    borderColor: colors.teal,
    borderWidth: 1,
    color: rgb(1, 1, 1),
    opacity: 0,
  });
  
  // Icon
  page.drawCircle({
    x: x + 30,
    y: y + height - 30,
    size: 15,
    color: colors.teal,
    opacity: 0.15,
  });
  
  page.drawText(icon, {
    x: x + 22,
    y: y + height - 36,
    size: 14,
    font: boldFont,
    color: colors.navy,
  });
  
  // Title
  page.drawText(title, {
    x: x + 55,
    y: y + height - 35,
    size: 12,
    font: boldFont,
    color: colors.navy,
  });
  
  // Description
  const descLines = wrapText(description, width - 30, 9, font);
  let descY = y + height - 60;
  descLines.forEach((line) => {
    page.drawText(line, {
      x: x + 15,
      y: descY,
      size: 9,
      font,
      color: colors.darkGray,
    });
    descY -= 12;
  });
  
  // Impact labels
  page.drawText("Primary impact", {
    x: x + 15,
    y: y + 45,
    size: 8,
    font,
    color: colors.mediumGray,
  });
  
  page.drawText(primaryImpact, {
    x: x + 15,
    y: y + 30,
    size: 10,
    font: boldFont,
    color: colors.emerald,
  });
  
  page.drawText("Secondary impact", {
    x: x + 15,
    y: y + 15,
    size: 8,
    font,
    color: colors.mediumGray,
  });
  
  page.drawText(secondaryImpact, {
    x: x + 15,
    y: y + 3,
    size: 8,
    font,
    color: colors.mediumGray,
  });
}

// Helper to wrap text
export function wrapText(text: string, maxWidth: number, fontSize: number, font: any): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  
  words.forEach((word) => {
    const testLine = currentLine + (currentLine ? " " : "") + word;
    const width = font.widthOfTextAtSize(testLine, fontSize);
    
    if (width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  });
  
  if (currentLine) {
    lines.push(currentLine);
  }
  
  return lines;
}

// Draw page number footer
export function drawPageFooter(
  page: PDFPage,
  pageNum: number,
  totalPages: number,
  font: any
) {
  const { width, height } = page.getSize();
  
  // Page number
  page.drawText(`${pageNum} / ${totalPages}`, {
    x: width - 50,
    y: 30,
    size: 9,
    font,
    color: colors.mediumGray,
  });
  
  // Brand footer
  page.drawText("GrowPath Digital – Building intelligent systems that grow professional firms.", {
    x: 50,
    y: 30,
    size: 8,
    font,
    color: colors.mediumGray,
    maxWidth: width - 150,
  });
}
