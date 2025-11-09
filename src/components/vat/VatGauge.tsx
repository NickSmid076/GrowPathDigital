"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface VatGaugeProps {
  score: number; // 0-100
  riskLevel: "Low" | "Moderate" | "High";
}

export default function VatGauge({ score, riskLevel }: VatGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animate score counting up
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  // Color based on risk level
  const getColor = () => {
    if (riskLevel === "Low") return "#00A86B"; // Emerald
    if (riskLevel === "Moderate") return "#F59E0B"; // Amber
    return "#EF4444"; // Red
  };

  const color = getColor();

  // Calculate circle parameters
  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Circular gauge */}
      <div className="relative w-64 h-64">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 240 240">
          {/* Background circle */}
          <circle
            cx="120"
            cy="120"
            r={radius}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="20"
            fill="none"
          />
          
          {/* Animated progress circle */}
          <motion.circle
            cx="120"
            cy="120"
            r={radius}
            stroke={color}
            strokeWidth="20"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{
              filter: `drop-shadow(0 0 12px ${color}40)`,
            }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-6xl font-bold text-white mb-2">
              {animatedScore}
            </div>
            <div className="text-white/60 text-sm uppercase tracking-wider">
              Risk Score
            </div>
          </motion.div>
        </div>
      </div>

      {/* Risk level label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="flex flex-col items-center gap-2"
      >
        <div
          className="px-6 py-2 rounded-full font-semibold text-sm uppercase tracking-wider"
          style={{
            backgroundColor: `${color}20`,
            color: color,
            border: `2px solid ${color}`,
          }}
        >
          {riskLevel} Exposure
        </div>
        <p className="text-white/70 text-center max-w-md">
          {riskLevel === "Low" &&
            "Your VAT compliance posture is strong with minimal exposure to regulatory risk."}
          {riskLevel === "Moderate" &&
            "Your VAT operations show some compliance gaps that warrant attention."}
          {riskLevel === "High" &&
            "Significant compliance gaps detected — immediate action recommended."}
        </p>
      </motion.div>
    </div>
  );
}
