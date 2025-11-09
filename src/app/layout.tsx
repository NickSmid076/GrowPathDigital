import type { Metadata, Viewport } from "next";
import "./globals.css";
import "../styles/3d.css";
import AppShell from "@/components/AppShell";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { WebVitals } from "@/components/WebVitals";
import CookieConsent from "@/components/cookies/CookieConsent";
import localFont from "next/font/local";

const baseUrl = "https://growpath.digital";
const defaultTitle =
  "GrowPath Digital | AI-Powered Growth Systems for Professional Services";
const defaultDescription =
  "GrowPath Digital builds intelligent marketing, automation, and full-stack systems for law, accounting, and consulting firms. AI-driven growth, lead generation, and digital strategy experts.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: defaultTitle,
    template: "%s · GrowPath Digital",
  },
  description: defaultDescription,
  keywords: [
    "digital marketing professional services",
    "AI automation professional services",
    "lead generation systems B2B",
    "full stack development professional services",
    "GrowPath Digital",
    "growth systems advisory firms",
    "AI agents accounting firms",
    "AI agents law firms",
    "marketing automation agency accountants",
    "professional services website development",
    "AI-driven marketing funnels",
    "SEO automation legal firms",
    "AI website automation",
    "intelligent growth systems B2B",
    "revenue operations",
    "demand generation",
    "digital transformation",
  ],
  authors: [{ name: "GrowPath Digital" }],
  creator: "GrowPath Digital",
  publisher: "GrowPath Digital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    title: "GrowPath Digital | Intelligent Growth Systems for Professional Services",
    description:
      "AI-driven automation and marketing systems for professional service firms — powering lead generation and digital transformation.",
    siteName: "GrowPath Digital",
    locale: "en_US",
    images: [
      {
        url: `${baseUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "GrowPath Digital — AI-Powered Growth Systems for Professional Services",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowPath Digital | AI Growth Systems for Professional Services",
    description:
      "AI-driven automation and marketing systems for law, accounting, and consulting firms.",
    creator: "@GrowPathDigital",
    site: "@GrowPathDigital",
    images: [`${baseUrl}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "business",
  alternates: {
    canonical: baseUrl,
  },
  verification: {
    // Add your verification codes when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F9FAFB" },
    { media: "(prefers-color-scheme: dark)", color: "#0C2340" },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "GrowPath Digital",
  alternateName: ["GrowPath", "GrowPath Agency"],
  url: baseUrl,
  logo: `${baseUrl}/logo-transparent.png`,
  image: `${baseUrl}/og-image.jpg`,
  sameAs: [
    "https://www.linkedin.com/company/growpathdigital",
    "https://x.com/GrowPathDigital",
    "https://growpathdigital.substack.com",
    "https://youtube.com/@growpathdigital",
  ],
  description:
    "GrowPath Digital builds intelligent AI automation and marketing systems for professional services firms including law, accounting, and consulting practices.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chicago",
    addressRegion: "IL",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "hello@growpath.digital",
    availableLanguage: "en",
  },
  foundingDate: "2021",
  slogan: "Intelligent Growth Systems for Professional Services",
  knowsAbout: [
    "AI Automation",
    "Digital Marketing",
    "Lead Generation",
    "Full-Stack Development",
    "Marketing Automation",
    "Professional Services Marketing",
    "AI Agents",
    "Revenue Operations",
  ],
};

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/inter-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/inter-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/space-grotesk-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/space-grotesk-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-gp-soft text-gp-navy font-sans antialiased">
        <WebVitals />
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
        <CookieConsent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
};

export default RootLayout;
