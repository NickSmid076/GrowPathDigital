"use client";

import Link from "next/link";
import { FileText, Mail } from "lucide-react";

const docs = [
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Cookie Policy", href: "/privacy#cookies" },
  { label: "AI Transparency", href: "/privacy#ai" },
  { label: "Terms of Service", href: "/terms" }
];

export default function RelatedDocs() {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="text-[#00E0C6]" size={24} />
        <h3 className="text-2xl font-bold text-white">Related Documents</h3>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {docs.map((doc) => (
          <Link
            key={doc.label}
            href={doc.href}
            className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/80 hover:text-white transition-colors text-sm"
          >
            {doc.label}
          </Link>
        ))}
      </div>
      
      <a
        href="mailto:privacy@growpath.digital"
        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-emerald-500/25"
      >
        <Mail size={18} />
        Contact Privacy Team
      </a>
    </div>
  );
}
