"use client";

import { Shield, Award, CheckCircle } from "lucide-react";

const badges = [
  { icon: Shield, label: "GDPR Compliant" },
  { icon: Award, label: "ISO 27001 In Progress" },
  { icon: CheckCircle, label: "SOC 2 Type II" }
];

export default function Badges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 py-8">
      {badges.map((badge) => (
        <div
          key={badge.label}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium"
        >
          <badge.icon size={16} />
          <span>{badge.label}</span>
        </div>
      ))}
    </div>
  );
}
