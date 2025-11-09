"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const accordionData = [
  {
    title: "What We Collect (and Why)",
    content: (
      <>
        <p className="mb-4">We only collect information essential to deliver personalized insights and accurate calculations.</p>
        <p className="font-semibold mb-2">Collected Data Includes:</p>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Basic identifiers (name, email) for PDF generation or contact follow-up.</li>
          <li>Business profile inputs (industry, country, team size, revenue metrics) for calculators.</li>
          <li>Web analytics anonymized through first-party tools (no cross-site tracking).</li>
          <li>Technical logs (IP + user-agent for security only).</li>
        </ul>
        <p className="font-semibold mb-2">We never collect:</p>
        <p>Financial records, government IDs, biometric data, or sensitive personal details.</p>
      </>
    )
  },
  {
    title: "How We Use Your Data",
    content: (
      <>
        <p className="mb-4">We use your inputs to:</p>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Run real-time calculations (Revenue Calculator, VAT Risk Assessment, ROI tools).</li>
          <li>Generate personalized PDF reports securely.</li>
          <li>Offer follow-up advice only if you opt in.</li>
          <li>Improve models in aggregate form (no identifiable data).</li>
        </ul>
        <p className="font-semibold">We never sell your data or share it with third parties for ads.</p>
      </>
    )
  },
  {
    title: "Storage & Retention",
    content: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Inputs kept in encrypted storage &lt; 90 days unless account created.</li>
        <li>PDFs deleted after download or email delivery.</li>
        <li>Logs kept for security ≤ 12 months.</li>
        <li>All data stored in the European Economic Area (EEA) or adequacy-approved jurisdictions.</li>
      </ul>
    )
  },
  {
    title: "Legal Bases for Processing",
    content: (
      <>
        <p className="mb-2">We process data under:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Consent (marketing & submissions)</li>
          <li>Contractual necessity (generating reports)</li>
          <li>Legitimate interests (security & analytics)</li>
          <li>Compliance obligations (legal recordkeeping)</li>
        </ul>
      </>
    )
  },
  {
    title: "Data Protection & Security Measures",
    content: (
      <ul className="list-disc pl-6 space-y-2">
        <li>AES-256 encryption at rest; TLS 1.3 in transit.</li>
        <li>Role-based access control for employees.</li>
        <li>Annual penetration tests & Data Protection Impact Assessments.</li>
        <li>EU-based hosting; sub-processors under GDPR-compliant DPAs.</li>
        <li>24h breach notification response policy.</li>
      </ul>
    )
  },
  {
    title: "Your Rights (Globally Recognized)",
    content: (
      <>
        <p className="mb-4">You can at any time:</p>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Access, correct, or erase your data.</li>
          <li>Withdraw consent or object to processing.</li>
          <li>Export your data (machine-readable).</li>
          <li>File complaints with your local authority.</li>
        </ul>
        <p className="font-semibold">Contact: <a href="mailto:privacy@growpath.digital" className="text-[#00E0C6] hover:underline">privacy@growpath.digital</a></p>
      </>
    )
  },
  {
    title: "International Transfers",
    content: (
      <>
        <p className="mb-2">We transfer data only under:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>EU Standard Contractual Clauses (SCCs, 2021/914).</li>
          <li>UK Addendum for international transfers.</li>
          <li>Swiss FADP & Canada PIPEDA cross-border rules.</li>
          <li>U.S. Data Privacy Framework participants.</li>
        </ul>
      </>
    )
  },
  {
    title: "AI and Automation Transparency",
    content: (
      <>
        <p className="mb-2">When AI assists in calculations or insights:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Models process inputs anonymously and ephemerally.</li>
          <li>Human oversight and audit trails are maintained.</li>
          <li>You can opt out of AI-based recommendations.</li>
        </ul>
      </>
    )
  },
  {
    title: "Cookies & Analytics",
    content: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Only essential and first-party cookies.</li>
        <li>No third-party advertising trackers.</li>
        <li>Consent banner honors Do Not Track signals.</li>
        <li>Aggregated metrics retained ≤ 12 months.</li>
      </ul>
    )
  },
  {
    title: "Accountability & Updates",
    content: (
      <>
        <p className="mb-2">GrowPath Digital acts as Data Controller for all tools.</p>
        <p className="mb-2">We appoint a Data Protection Officer per GDPR Article 37.</p>
        <p className="mb-2">Policy reviewed quarterly and version-controlled.</p>
        <p className="font-semibold">Last updated: November 2025</p>
      </>
    )
  }
];

export default function PrivacyAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">
        Complete Privacy Documentation
      </h2>
      
      {accordionData.map((item, index) => (
        <div
          key={index}
          className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
          >
            <span className="text-lg font-semibold text-white">{item.title}</span>
            <ChevronDown
              className={`text-[#00E0C6] transition-transform ${
                openIndex === index ? "rotate-180" : ""
              }`}
              size={20}
            />
          </button>
          
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 text-white/80 leading-relaxed">
                  {item.content}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
