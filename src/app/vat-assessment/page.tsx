"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, CheckCircle, FileText, Calendar, Download, Info } from "lucide-react";
import Link from "next/link";
import { INDUSTRIES, COUNTRIES, type VatInput } from "@/lib/vatLogic";
import VatGauge from "@/components/vat/VatGauge";
import VatInsights from "@/components/vat/VatInsights";
import DataDisclosure from "@/components/privacy/DataDisclosure";

interface VatResult {
  score: number;
  riskLevel: "Low" | "Moderate" | "High";
  insights: string[];
}

export default function VatAssessmentPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VatResult | null>(null);
  const [formData, setFormData] = useState<Partial<VatInput>>({
    industry: "",
    country: "",
    turnover: 0,
    numCountries: 1,
    oss: false,
    collectAll: true,
    filingFrequency: "Quarterly",
    automation: "Partial",
    digitalInvoices: false,
    vatPolicy: false,
    trackChanges: false,
    validateVies: false,
    auditFrequency: "Occasionally",
    advisors: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/vat-assessment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Assessment failed");
      }

      const data = await response.json();
      setResult(data);

      // Scroll to results
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (error) {
      console.error("VAT assessment error:", error);
      alert("Failed to calculate risk assessment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#050C17] relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00E0C6]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00A86B]/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="text-[#00E0C6]" size={20} />
            <span className="text-[#00E0C6] text-sm font-semibold uppercase tracking-wider">
              Privacy & Compliance
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight">
            How We Handle and{" "}
            <span className="bg-gradient-to-r from-[#00A86B] to-[#00E0C6] bg-clip-text text-transparent">
              Protect Your Data
            </span>
          </h1>

          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            AI-assisted VAT risk detection for cross-border transactions, digital services, and platform operations — compliant with EU 2025 standards.
          </p>

          {/* Compliance pills */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Shield size={16} className="text-[#00A86B]" />
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Lock size={16} className="text-[#00E0C6]" />
              <span>Data Confidentiality</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <CheckCircle size={16} className="text-blue-400" />
              <span>EU Legal Framework</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                document.getElementById("form")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="px-8 py-4 bg-gradient-to-r from-[#00A86B] to-[#00E0C6] hover:from-[#00A86B]/90 hover:to-[#00E0C6]/90 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#00E0C6]/25 hover:scale-105 inline-flex items-center gap-2"
            >
              <FileText size={20} />
              Start VAT Risk Scan
            </button>

            <Link
              href="/resources"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all duration-300 inline-flex items-center gap-2"
            >
              <Info size={20} />
              Learn About EU VAT Compliance
            </Link>
          </div>
        </motion.div>

        {/* Form Section */}
        <motion.div
          id="form"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12"
        >
          <h2 className="text-3xl font-bold text-white mb-8">Complete Privacy Documentation</h2>

          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Company Profile */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00A86B] to-[#00E0C6] flex items-center justify-center text-sm font-bold">
                  1
                </div>
                Company Profile
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Industry <span className="text-red-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00E0C6] focus:border-transparent"
                  >
                    <option value="">Select industry</option>
                    {INDUSTRIES.map((industry) => (
                      <option key={industry} value={industry} className="bg-[#0C2340]">
                        {industry}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Country of Registration <span className="text-red-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00E0C6] focus:border-transparent"
                  >
                    <option value="">Select country</option>
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country} className="bg-[#0C2340]">
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Annual Turnover (€) <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.turnover}
                    onChange={(e) => setFormData({ ...formData, turnover: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00E0C6] focus:border-transparent"
                    placeholder="e.g., 1000000"
                  />
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Number of Countries: {formData.numCountries}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={formData.numCountries}
                    onChange={(e) => setFormData({ ...formData, numCountries: Number(e.target.value) })}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #00E0C6 0%, #00E0C6 ${((formData.numCountries || 1) - 1) / 19 * 100}%, rgba(255,255,255,0.2) ${((formData.numCountries || 1) - 1) / 19 * 100}%, rgba(255,255,255,0.2) 100%)`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* VAT Operations */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00A86B] to-[#00E0C6] flex items-center justify-center text-sm font-bold">
                  2
                </div>
                VAT Operations
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Toggle switches */}
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Use One-Stop Shop (OSS)?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, oss: !formData.oss })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.oss ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.oss ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Collect VAT in all countries?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, collectAll: !formData.collectAll })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.collectAll ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.collectAll ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Filing Frequency
                  </label>
                  <select
                    value={formData.filingFrequency}
                    onChange={(e) => setFormData({ ...formData, filingFrequency: e.target.value as "Monthly" | "Quarterly" | "Annually" })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00E0C6] focus:border-transparent"
                  >
                    <option value="Monthly" className="bg-[#0C2340]">Monthly</option>
                    <option value="Quarterly" className="bg-[#0C2340]">Quarterly</option>
                    <option value="Annually" className="bg-[#0C2340]">Annually</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Automation Level
                  </label>
                  <select
                    value={formData.automation}
                    onChange={(e) => setFormData({ ...formData, automation: e.target.value as "Manual" | "Partial" | "Full" })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00E0C6] focus:border-transparent"
                  >
                    <option value="Manual" className="bg-[#0C2340]">Manual</option>
                    <option value="Partial" className="bg-[#0C2340]">Partial</option>
                    <option value="Full" className="bg-[#0C2340]">Fully Automated</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Digital invoices with VAT IDs?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, digitalInvoices: !formData.digitalInvoices })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.digitalInvoices ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.digitalInvoices ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Compliance Controls */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00A86B] to-[#00E0C6] flex items-center justify-center text-sm font-bold">
                  3
                </div>
                Compliance Controls
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Internal VAT policy manual?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, vatPolicy: !formData.vatPolicy })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.vatPolicy ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.vatPolicy ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Track VAT rate changes?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, trackChanges: !formData.trackChanges })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.trackChanges ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.trackChanges ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Validate VAT numbers (VIES)?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, validateVies: !formData.validateVies })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.validateVies ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.validateVies ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Internal VAT audit frequency
                  </label>
                  <select
                    value={formData.auditFrequency}
                    onChange={(e) => setFormData({ ...formData, auditFrequency: e.target.value as "Never" | "Occasionally" | "Annually" })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00E0C6] focus:border-transparent"
                  >
                    <option value="Never" className="bg-[#0C2340]">Never</option>
                    <option value="Occasionally" className="bg-[#0C2340]">Occasionally</option>
                    <option value="Annually" className="bg-[#0C2340]">Annually</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-white/80">Use tax advisors/tools?</span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, advisors: !formData.advisors })}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      formData.advisors ? "bg-[#00E0C6]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        formData.advisors ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center gap-4 pt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="px-12 py-4 bg-gradient-to-r from-[#00A86B] to-[#00E0C6] hover:from-[#00A86B]/90 hover:to-[#00E0C6]/90 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#00E0C6]/25 hover:scale-105 inline-flex items-center gap-2 text-lg"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Calculating Risk...
                  </>
                ) : (
                  <>
                    <FileText size={20} />
                    Assess My VAT Risk
                  </>
                )}
              </button>

              <DataDisclosure variant="inline" />
            </div>
          </form>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div
              id="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              {/* Risk Score */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    Your VAT Risk Assessment
                  </h2>
                  <p className="text-white/70">
                    Based on your current compliance posture
                  </p>
                </div>

                <VatGauge score={result.score} riskLevel={result.riskLevel} />
              </div>

              {/* Insights */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12">
                <VatInsights insights={result.insights} />
              </div>

              {/* CTA Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-12 text-center"
              >
                <h2 className="text-3xl font-bold text-white mb-4">
                  Ready to optimize your VAT compliance?
                </h2>
                <p className="text-white/70 mb-8 max-w-2xl mx-auto">
                  Get a comprehensive VAT risk report and personalized compliance roadmap from our tax advisory team.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => alert("PDF download feature coming soon")}
                    className="px-8 py-4 bg-gradient-to-r from-[#00A86B] to-[#00E0C6] hover:from-[#00A86B]/90 hover:to-[#00E0C6]/90 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#00E0C6]/25 hover:scale-105 inline-flex items-center gap-2"
                  >
                    <Download size={20} />
                    Download VAT Risk Report (PDF)
                  </button>

                  <Link
                    href="/contact"
                    className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all duration-300 inline-flex items-center gap-2"
                  >
                    <Calendar size={20} />
                    Book a Compliance Consultation
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
