"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Log to console in development
    if (process.env.NODE_ENV === "development") {
      console.log(`[Web Vitals] ${metric.name}:`, {
        value: metric.value,
        rating: metric.rating,
        delta: metric.delta,
        id: metric.id,
      });
    }

    // Send to analytics in production (e.g., Google Analytics, Vercel Analytics)
    if (process.env.NODE_ENV === "production") {
      // Example: Send to your analytics endpoint
      // fetch("/api/analytics", {
      //   method: "POST",
      //   body: JSON.stringify(metric),
      // });

      // Or use window.gtag for Google Analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", metric.name, {
          value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
          event_label: metric.id,
          non_interaction: true,
        });
      }
    }

    // Performance targets validation
    const thresholds = {
      LCP: 2500, // 2.5s
      FID: 100, // 100ms
      INP: 200, // 200ms
      CLS: 0.1,
      FCP: 1800, // 1.8s
      TTFB: 800, // 800ms
    };

    const threshold = thresholds[metric.name as keyof typeof thresholds];
    if (threshold && metric.value > threshold) {
      console.warn(
        `⚠️ [Performance] ${metric.name} (${metric.value}) exceeds target (${threshold})`
      );
    }
  });

  return null;
}
