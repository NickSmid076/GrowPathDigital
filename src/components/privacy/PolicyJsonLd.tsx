"use client";

export default function PolicyJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy & Compliance - GrowPath Digital",
    "url": "https://growpath.digital/privacy",
    "description": "Transparency, compliance, and privacy details for all GrowPath Digital tools, calculators, and AI systems.",
    "publisher": {
      "@type": "Organization",
      "name": "GrowPath Digital",
      "url": "https://growpath.digital"
    },
    "inLanguage": "en",
    "dateModified": "2025-11-01"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
