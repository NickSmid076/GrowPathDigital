"use client";
import React from "react";

type OrbFieldProps = {
  className?: string;
  intensity?: number; // 0..2 suggested
  count?: number; // number of orbs
};

// Lightweight decorative orbs background. Non-interactive placeholder that respects props.
export default function OrbField({ className, intensity = 1, count = 2 }: OrbFieldProps) {
  const clamped = Math.max(0.5, Math.min(2, intensity));
  const items = Math.max(1, Math.min(12, Math.round(count)));

  const orbs = Array.from({ length: items }).map((_, i) => {
    const size = 56 + (i * 24) % 120; // vary sizes
    const styles = [
      "bg-indigo-500/20",
      "bg-cyan-400/20",
      "bg-violet-500/20",
      "bg-emerald-400/20",
    ];
    const color = styles[i % styles.length];
    const pos = i % 4;
    const positions = [
      "-top-16 -left-16",
      "top-10 right-[15%]",
      "bottom-6 left-[20%]",
      "bottom-0 right-0",
    ];
    return (
      <div
        key={i}
        className={`pointer-events-none absolute ${positions[pos]} h-${size} w-${size} rounded-full ${color}`}
        style={{ filter: `blur(${24 * clamped}px)` }}
      />
    );
  });

  return (
    <div className={className} aria-hidden="true">
      {orbs}
    </div>
  );
}
