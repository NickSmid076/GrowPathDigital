import type { Metadata } from "next";

const baseUrl = "https://growpath.digital";

export const metadata: Metadata = {
  title: "Full-Stack Development for Professional Services",
  description:
    "Custom web applications, client portals, and automation platforms built for law firms, accounting practices, and consulting agencies. Enterprise-grade full-stack development by GrowPath Digital.",
  keywords: [
    "full stack development professional services",
    "professional services website development",
    "client portal development law firms",
    "custom web applications accounting",
    "web development consulting firms",
    "enterprise web development",
    "portal development professional services",
  ],
  openGraph: {
    title: "Full-Stack Development for Professional Services | GrowPath Digital",
    description:
      "Enterprise-grade web applications, client portals, and custom platforms built for law, accounting, and consulting firms — secure, scalable, and tailored to your workflows.",
    url: `${baseUrl}/services/fullstack`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-fullstack.jpg`,
        width: 1200,
        height: 630,
        alt: "Full-Stack Development for Professional Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack Development for Professional Services",
    description:
      "Custom web applications and client portals for law, accounting, and consulting firms.",
  },
  alternates: {
    canonical: `${baseUrl}/services/fullstack`,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Web Development Services",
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
    "Full-stack web development and custom application development for professional services including law firms, accounting practices, and consulting agencies.",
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
      name: "What is a client portal for professional services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A client portal is a secure web platform where clients can access documents, track project status, communicate with your team, make payments, and manage their account — improving client experience and reducing administrative overhead.",
      },
    },
    {
      "@type": "Question",
      name: "How long does custom web development take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most custom web applications take 8-16 weeks from discovery to launch, depending on complexity. Simple client portals can be deployed in 6-8 weeks, while enterprise platforms may take 4-6 months.",
      },
    },
    {
      "@type": "Question",
      name: "Is full-stack development secure for client data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. All applications are built with enterprise-grade security including SOC 2 compliance, encryption at rest and in transit, multi-factor authentication, role-based access controls, and regular security audits.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies do you use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build with modern, proven stacks including Next.js, React, TypeScript, Node.js, PostgreSQL, and AWS infrastructure — chosen for security, scalability, and long-term maintainability.",
      },
    },
  ],
};

export default function FullStackLayout({ children }: { children: React.ReactNode }) {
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
