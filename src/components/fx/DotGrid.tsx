"use client";
import React from "react";

type DotGridProps = {
  className?: string;
  density?: number; // number of dots per row/col (approx)
  radius?: number; // dot radius in px
};

// Simple placeholder dot grid; props are accepted for compatibility with callers.
export default function DotGrid({ className, density = 10, radius = 2 }: DotGridProps) {
  const count = Math.max(4, Math.min(24, Math.round(density)));
  const dotR = Math.max(0.5, Math.min(3, radius));
  const size = 200;
  const gap = size / (count + 1);

  return (
    <svg className={className} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, row) =>
        Array.from({ length: count }).map((_, col) => {
          const cx = gap + col * gap;
          const cy = gap + row * gap;
          return <circle key={`${row}-${col}`} cx={cx} cy={cy} r={dotR} fill="#0C2340" />;
        })
      )}
    </svg>
  );
}
