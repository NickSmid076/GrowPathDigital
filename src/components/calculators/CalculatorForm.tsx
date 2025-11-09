"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, Globe, Users, MousePointer, TrendingUp, Euro, CreditCard, Code, Target, Zap } from "lucide-react";

export interface CalculatorInputs {
  industry: string;
  country: string;
  teamSize: number;
  monthlyVisitors: number;
  conversionRate: number;
  avgClientValue: number;
  marketingSpend: number;
  systemInterest: string[];
}

interface CalculatorFormProps {
  onCalculate: (inputs: CalculatorInputs) => void;
}

const industries = [
  "Accounting Firm",
  "Law Firm",
  "Financial Advisory",
  "Consulting",
  "SaaS",
  "E-commerce",
  "Consumer Products",
  "Other"
];

const countries = [
  "United States",
  "United Kingdom",
  "Netherlands",
  "Germany",
  "France",
  "Spain",
  "Sweden",
  "Belgium",
  "Switzerland",
  "Norway",
  "Portugal"
];

const systemOptions = [
  { id: "fullstack", label: "Full-Stack Development + SEO", icon: Code },
  { id: "leadgen", label: "Lead Generation System", icon: Target },
  { id: "ai", label: "AI Automation & Agents", icon: Zap }
];

export default function CalculatorForm({ onCalculate }: CalculatorFormProps) {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    industry: "",
    country: "",
    teamSize: 10,
    monthlyVisitors: 5000,
    conversionRate: 2,
    avgClientValue: 5000,
    marketingSpend: 2000,
    systemInterest: []
  });

  const handleSystemToggle = (systemId: string) => {
    setInputs(prev => ({
      ...prev,
      systemInterest: prev.systemInterest.includes(systemId)
        ? prev.systemInterest.filter(id => id !== systemId)
        : [...prev.systemInterest, systemId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate(inputs);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto"
    >
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl">
        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Left Column - Business Profile */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Building2 size={20} className="text-emerald-400" />
              Business Profile
            </h3>

            {/* Industry */}
            <div>
              <label htmlFor="industry" className="block text-sm font-medium text-white/90 mb-2">
                Industry
              </label>
              <select
                id="industry"
                value={inputs.industry}
                onChange={(e) => setInputs({ ...inputs, industry: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none cursor-pointer"
                required
              >
                <option value="" className="bg-[#0C2340]">Select your industry</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind} className="bg-[#0C2340]">
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            {/* Country */}
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-white/90 mb-2 flex items-center gap-2">
                <Globe size={16} className="text-teal-400" />
                Country
              </label>
              <select
                id="country"
                value={inputs.country}
                onChange={(e) => setInputs({ ...inputs, country: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none cursor-pointer"
                required
              >
                <option value="" className="bg-[#0C2340]">Select your country</option>
                {countries.map((country) => (
                  <option key={country} value={country} className="bg-[#0C2340]">
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Team Size */}
            <div>
              <label htmlFor="teamSize" className="block text-sm font-medium text-white/90 mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users size={16} className="text-blue-400" />
                  Team Size
                </span>
                <span className="text-emerald-400 font-bold">{inputs.teamSize}</span>
              </label>
              <input
                type="range"
                id="teamSize"
                min="0"
                max="250"
                value={inputs.teamSize}
                onChange={(e) => setInputs({ ...inputs, teamSize: parseInt(e.target.value) })}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-white/50 mt-1">
                <span>0</span>
                <span>250</span>
              </div>
            </div>
          </div>

          {/* Right Column - Marketing Data */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <TrendingUp size={20} className="text-teal-400" />
              Marketing Data
            </h3>

            {/* Monthly Visitors */}
            <div>
              <label htmlFor="visitors" className="block text-sm font-medium text-white/90 mb-2 flex items-center gap-2">
                <MousePointer size={16} className="text-purple-400" />
                Monthly Website Visitors
              </label>
              <input
                type="number"
                id="visitors"
                value={inputs.monthlyVisitors}
                onChange={(e) => setInputs({ ...inputs, monthlyVisitors: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 transition-colors"
                placeholder="5000"
                min="0"
                required
              />
            </div>

            {/* Conversion Rate */}
            <div>
              <label htmlFor="conversion" className="block text-sm font-medium text-white/90 mb-2 flex items-center gap-2">
                <Target size={16} className="text-pink-400" />
                Current Conversion Rate (%)
              </label>
              <input
                type="number"
                id="conversion"
                value={inputs.conversionRate}
                onChange={(e) => setInputs({ ...inputs, conversionRate: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 transition-colors"
                placeholder="2.0"
                step="0.1"
                min="0"
                max="100"
                required
              />
            </div>

            {/* Average Client Value */}
            <div>
              <label htmlFor="clientValue" className="block text-sm font-medium text-white/90 mb-2 flex items-center gap-2">
                <Euro size={16} className="text-yellow-400" />
                Average Client Value (€)
              </label>
              <input
                type="number"
                id="clientValue"
                value={inputs.avgClientValue}
                onChange={(e) => setInputs({ ...inputs, avgClientValue: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 transition-colors"
                placeholder="5000"
                min="0"
                required
              />
            </div>

            {/* Marketing Spend */}
            <div>
              <label htmlFor="spend" className="block text-sm font-medium text-white/90 mb-2 flex items-center gap-2">
                <CreditCard size={16} className="text-orange-400" />
                Marketing Spend per Month (€)
              </label>
              <input
                type="number"
                id="spend"
                value={inputs.marketingSpend}
                onChange={(e) => setInputs({ ...inputs, marketingSpend: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-400 transition-colors"
                placeholder="2000"
                min="0"
                required
              />
            </div>
          </div>
        </div>

        {/* System Interest - Full Width */}
        <div className="border-t border-white/10 pt-8">
          <h3 className="text-xl font-bold text-white mb-4">
            What systems are you interested in?
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {systemOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = inputs.systemInterest.includes(option.id);
              
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSystemToggle(option.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    isSelected
                      ? "bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-emerald-400 shadow-lg shadow-emerald-500/25"
                      : "bg-white/5 border-white/10 hover:border-white/30"
                  }`}
                >
                  <Icon className={`mb-2 ${isSelected ? "text-emerald-400" : "text-white/60"}`} size={24} />
                  <p className={`text-sm font-medium ${isSelected ? "text-white" : "text-white/70"}`}>
                    {option.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button
            type="submit"
            className="px-12 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 hover:scale-105 text-lg"
          >
            Calculate My Growth
          </button>
        </div>
      </div>
    </motion.form>
  );
}
