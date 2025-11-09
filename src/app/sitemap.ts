import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://growpath.digital";
  const currentDate = new Date();

  // Static pages
  const routes = [
    { path: "", priority: 1.0, changeFreq: "daily" as const },
    { path: "/about", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFreq: "monthly" as const },
    
    // Services (high priority - target keywords)
    { path: "/services", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/services/ai-automation", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/services/lead-generation", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/services/fullstack", priority: 0.9, changeFreq: "weekly" as const },
    
    // Calculators (high priority - lead gen tools)
    { path: "/ai-roi", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/lead-simulator", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/vat-assessment", priority: 0.8, changeFreq: "weekly" as const },
    
    // Case Studies
    { path: "/case-studies", priority: 0.8, changeFreq: "weekly" as const },
    { path: "/case-studies/modern-cpa-portal", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/case-studies/tax-advisory-lead-engine", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/case-studies/cfo-as-a-service", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/case-studies/bookkeeping-automation", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/case-studies/corporate-services-registration", priority: 0.7, changeFreq: "monthly" as const },
    
    // Resources
    { path: "/resources/reports", priority: 0.7, changeFreq: "weekly" as const },
    { path: "/resources/guides", priority: 0.7, changeFreq: "weekly" as const },
    
    // Blog
    { path: "/blog", priority: 0.8, changeFreq: "daily" as const },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: currentDate,
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));

  return routes;
}
