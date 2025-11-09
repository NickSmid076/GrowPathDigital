import type { Metadata } from "next";

const baseUrl = "https://growpath.digital";

export const metadata: Metadata = {
  title: "Lead Generation Simulator & ROI Calculator",
  description:
    "Simulate lead generation performance and calculate ROI for your professional services firm. Estimate lead volume, conversion rates, and revenue impact with GrowPath Digital's Lead Simulator.",
  keywords: [
    "lead generation calculator",
    "lead ROI calculator",
    "lead generation simulator",
    "marketing ROI calculator",
    "lead funnel calculator",
    "B2B lead calculator",
  ],
  openGraph: {
    title: "Lead Generation Simulator | GrowPath Digital",
    description:
      "Estimate lead volume, conversion rates, and revenue impact for your professional services firm with our interactive lead generation simulator.",
    url: `${baseUrl}/lead-simulator`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-lead-simulator.jpg`,
        width: 1200,
        height: 630,
        alt: "Lead Generation Simulator for Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation Simulator & ROI Calculator",
    description:
      "Simulate lead performance and calculate ROI — estimate lead volume, conversions, and revenue for your firm.",
  },
  alternates: {
    canonical: `${baseUrl}/lead-simulator`,
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Lead Generation Simulator",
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
    "Free lead generation simulator for professional services firms to estimate lead volume, conversion rates, and revenue impact.",
};

export default function LeadSimulatorLayout({ children }: { children: React.ReactNode }) {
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
