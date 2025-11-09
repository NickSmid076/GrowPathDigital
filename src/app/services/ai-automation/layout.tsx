import type { Metadata } from "next";

const baseUrl = "https://growpath.digital";

export const metadata: Metadata = {
  title: "AI Automation for Professional Services",
  description:
    "Automate repetitive marketing, data, and client workflows using intelligent AI agents built for accountants, law firms, and consultants. Reduce manual work by 60%+ with GrowPath Digital's AI automation systems.",
  keywords: [
    "AI automation professional services",
    "AI agents accounting firms",
    "AI agents law firms",
    "AI automation consultants",
    "AI website automation",
    "marketing automation professional services",
    "process automation law firms",
    "intelligent automation B2B",
    "AI workflow automation",
  ],
  openGraph: {
    title: "AI Automation for Professional Services | GrowPath Digital",
    description:
      "Deploy intelligent AI agents that automate workflows, reduce manual tasks, and scale your firm's operations — built for law, accounting, and consulting practices.",
    url: `${baseUrl}/services/ai-automation`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-ai-automation.jpg`,
        width: 1200,
        height: 630,
        alt: "AI Automation for Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation for Professional Services",
    description:
      "Intelligent AI agents that automate workflows and scale operations for law, accounting, and consulting firms.",
  },
  alternates: {
    canonical: `${baseUrl}/services/ai-automation`,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "AI Automation Services",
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
    "AI automation and intelligent agent systems for professional services firms including law practices, accounting firms, and consulting agencies.",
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
      name: "How can AI agents help law firms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AI agents automate client intake, document review, case research, billing workflows, and appointment scheduling — reducing administrative overhead by 40-60% while improving client response times.",
      },
    },
    {
      "@type": "Question",
      name: "What AI automation works best for accounting firms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Accounting firms benefit from AI-powered bookkeeping automation, tax document processing, compliance monitoring, client communication workflows, and intelligent data extraction from financial documents.",
      },
    },
    {
      "@type": "Question",
      name: "How long does AI automation implementation take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most AI automation projects are deployed within 6-12 weeks, including discovery, design, implementation, and team training. Simple workflow automation can launch in 2-4 weeks.",
      },
    },
    {
      "@type": "Question",
      name: "Is AI automation secure for sensitive client data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. All AI automation systems are built with SOC 2 compliance, end-to-end encryption, role-based access controls, and audit trails — meeting legal and financial industry security standards.",
      },
    },
  ],
};

export default function AIAutomationLayout({ children }: { children: React.ReactNode }) {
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
