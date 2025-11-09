"use client";

import BlogPostLayout, { BlogPostData } from "@/components/blog/BlogPostLayout";
import { notFound, useParams } from "next/navigation";
import { Cpu, BrainCircuit, ScanText } from "lucide-react";

// Mock content map – this would eventually be replaced by CMS fetch.
const posts: Record<string, BlogPostData> = {
  "ai-automation-transforming-professional-services": {
    title: "How AI Automation is Transforming Professional Services",
    category: "AI & Automation",
    author: { name: "Sarah Mitchell", role: "Head of Strategy" },
    date: new Date().toISOString(),
    readTime: "8 min read",
    heroImage: "/blog/automation-placeholder.jpg",
    excerpt:
      "Discover how intelligent automation is revolutionizing the way law firms, accounting practices, and consulting agencies operate in 2025.",
    quote:
      "AI automation isn’t about replacing human expertise—it’s about amplifying it. Firms are reducing administrative overhead by 60% while improving client satisfaction scores.",
    intro:
      "The landscape of professional services is undergoing a dramatic transformation. As we move through 2025, artificial intelligence and automation are no longer futuristic concepts—they’re essential tools that forward-thinking firms are using to gain a competitive edge.",
    currentState:
      "Professional service firms face unique challenges in the digital age. Client expectations are higher than ever, competition is fierce, and operational efficiency can make or break a practice. This is where intelligent automation comes into play.",
    impacts: [
      {
        title: "Lead Generation & Qualification",
        description:
          "AI-powered systems can identify high-quality leads, score them based on conversion likelihood, and nurture them through personalized communication sequences.",
        icon: <Cpu className="h-5 w-5 text-teal-300" />,
      },
      {
        title: "Client Onboarding",
        description:
          "Automated workflows streamline document collection, contract signing, and initial consultations, reducing onboarding time from weeks to days.",
        icon: <BrainCircuit className="h-5 w-5 text-teal-300" />,
      },
      {
        title: "Research & Analysis",
        description:
          "Natural language processing enables rapid analysis of case law, financial documents, and market research that would take human researchers hours or days.",
        icon: <ScanText className="h-5 w-5 text-teal-300" />,
      },
    ],
    results: [
      { label: "Reduction in admin time", value: "60%" },
      { label: "Increase in qualified leads", value: "38%" },
      { label: "Faster client onboarding", value: "3×" },
    ],
    steps: [
      { order: 1, text: "Audit your current workflows to identify repetitive tasks" },
      { order: 2, text: "Prioritize automation opportunities based on time savings and ROI" },
      { order: 3, text: "Start with a pilot program in one area of your practice" },
      { order: 4, text: "Measure results and iterate based on data" },
      { order: 5, text: "Scale successful automations across your entire firm" },
    ],
    finalCta: {
      heading: "Ready to Transform Your Practice?",
      body: "We specialize in building intelligent automation systems for law firms, accounting practices, and consulting agencies. Let’s discuss how we can help you work smarter, not harder.",
      actionLabel: "Schedule a Consultation",
      actionHref: "/contact",
    },
    related: [
      {
        title: "Building a Lead Generation System That Actually Works",
        href: "/blog/growth-systems",
        image: "/blog/related-lead.jpg",
        category: "Lead Generation",
      },
      {
        title: "Full-Stack Development for Professional Services",
        href: "/blog/high-performing-growth",
        image: "/blog/related-stack.jpg",
        category: "Development",
      },
    ],
    categoriesSummary: [
      { label: "AI & Automation", count: 12 },
      { label: "Lead Generation", count: 9 },
      { label: "Development", count: 15 },
      { label: "Case Studies", count: 6 },
      { label: "Industry Trends", count: 10 },
    ],
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const data = posts[slug];
  if (!data) return notFound();
  return <BlogPostLayout data={data} />;
}
