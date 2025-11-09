import type { Metadata } from "next";

const baseUrl = "https://growpath.digital";

export const metadata: Metadata = {
  title: "Lead Generation Systems for Professional Services",
  description:
    "AI-driven lead generation and demand generation systems for law firms, accounting practices, and consulting agencies. Build predictable client acquisition pipelines with GrowPath Digital.",
  keywords: [
    "lead generation professional services",
    "lead generation systems B2B",
    "demand generation law firms",
    "lead generation accounting firms",
    "B2B lead generation agency",
    "marketing funnels professional services",
    "client acquisition systems",
    "AI-driven lead generation",
  ],
  openGraph: {
    title: "Lead Generation Systems for Professional Services | GrowPath Digital",
    description:
      "Build predictable client acquisition systems with AI-powered lead generation, smart funnels, and multi-channel nurture campaigns for professional services firms.",
    url: `${baseUrl}/services/lead-generation`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-lead-generation.jpg`,
        width: 1200,
        height: 630,
        alt: "Lead Generation Systems for Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation Systems for Professional Services",
    description:
      "AI-powered lead generation and demand generation for law, accounting, and consulting firms.",
  },
  alternates: {
    canonical: `${baseUrl}/services/lead-generation`,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Lead Generation Services",
  provider: {
    "@type": "Organization",
    name: "GrowPath Digital",
    url: baseUrl,
  },
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  description:
    "Lead generation and demand generation systems for professional services including law firms, accounting practices, and consulting agencies.",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "USD",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best lead generation strategy for law firms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The most effective lead generation for law firms combines SEO-optimized content marketing, targeted LinkedIn outreach, referral automation, and conversion-focused landing pages with automated nurture sequences.",
      },
    },
    {
      "@type": "Question",
      name: "How much does professional services lead generation cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Lead generation systems typically range from $3,000-$15,000/month depending on campaign complexity, channels used, and lead volume targets. Most firms see ROI within 90-120 days.",
      },
    },
    {
      "@type": "Question",
      name: "How many leads can I expect per month?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Lead volume varies by industry and budget. Typical results: 15-40 qualified leads/month for law firms, 20-60 for accounting practices, and 30-80 for consulting agencies — with 15-30% conversion rates.",
      },
    },
    {
      "@type": "Question",
      name: "Do you guarantee lead quality?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We use AI-powered lead scoring, qualification criteria, and intent signals to ensure leads match your ideal client profile. All systems include real-time quality monitoring and optimization.",
      },
    },
  ],
};

export default function LeadGenerationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
