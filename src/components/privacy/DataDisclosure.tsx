"use client";

import Link from "next/link";
import { Shield } from "lucide-react";

interface DataDisclosureProps {
  className?: string;
  variant?: "inline" | "small";
}

export default function DataDisclosure({ className = "", variant = "inline" }: DataDisclosureProps) {
  const isSmall = variant === "small";
  
  return (
    <div
      className={`flex items-start gap-2 ${
        isSmall ? "text-xs" : "text-sm"
      } text-gray-600 ${className}`}
    >
      <Shield className={`${isSmall ? "w-3 h-3" : "w-4 h-4"} text-emerald-500 flex-shrink-0 mt-0.5`} />
      <p className="leading-relaxed">
        We only use your inputs to run this calculation and generate your personalized report.{" "}
        <Link
          href="/privacy"
          className="text-emerald-600 hover:text-emerald-700 hover:underline font-medium transition-colors"
        >
          Learn how we handle your data
        </Link>
        .
      </p>
    </div>
  );
}
