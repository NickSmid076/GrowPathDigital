import { useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useMemo } from "react";

export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeInUp = (distance = 24, reduced = false): Variants => {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.24, ease },
      },
    };
  }

  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease },
    },
  };
};

export const staggerContainer = (
  reduced = false,
  gap = 0.12,
): Variants => {
  if (reduced) {
    return {
      hidden: {},
      visible: { transition: { duration: 0.24 } },
    };
  }

  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: gap, delayChildren: gap / 2 },
    },
  };
};

export const useMotionPrefs = () => {
  const motionPref = useReducedMotion();
  const prefersReducedMotion = motionPref ?? false;

  const fade = useMemo(
    () => (distance = 24) => fadeInUp(distance, prefersReducedMotion),
    [prefersReducedMotion],
  );

  const stagger = useMemo(
    () => (gap = 0.12) => staggerContainer(prefersReducedMotion, gap),
    [prefersReducedMotion],
  );

  return {
    prefersReducedMotion,
    fade,
    stagger,
    // Backward compatibility aliases
    fadeInUp: fade,
    staggerContainer: stagger,
  };
};
