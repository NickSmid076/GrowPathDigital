import type { Metadata } from "next";

const baseUrl = "https://growpath.digital";

export const metadata: Metadata = {
  title: "AI ROI Calculator for Professional Services",
  description:
    "Calculate the ROI of AI automation for your law firm, accounting practice, or consulting agency. Estimate time savings, cost reduction, and revenue impact with GrowPath Digital's AI ROI Calculator.",
  keywords: [
    "AI ROI calculator",
    "AI automation ROI",
    "AI investment calculator",
    "AI cost savings calculator",
    "professional services AI ROI",
    "AI efficiency calculator",
  ],
  openGraph: {
    title: "AI ROI Calculator | GrowPath Digital",
    description:
      "Estimate the financial impact of AI automation on your professional services firm — calculate time savings, cost reduction, and revenue uplift.",
    url: `${baseUrl}/ai-roi`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-ai-roi.jpg`,
        width: 1200,
        height: 630,
        alt: "AI ROI Calculator for Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI ROI Calculator for Professional Services",
    description:
      "Calculate the ROI of AI automation — estimate time savings, cost reduction, and revenue impact for your firm.",
  },
  alternates: {
    canonical: `${baseUrl}/ai-roi`,
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AI ROI Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  provider: {
    "@type": "Organization",
    name: "GrowPath Digital",
    url: baseUrl,
  },
  description:
    "Free AI ROI calculator for professional services firms to estimate the financial impact of AI automation investments.",
};

export default function AIROILayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }}
      />
    </>
  );
}
