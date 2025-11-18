"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const MIN_VISIBLE_MS = 420;
const ACTIVATION_DELAY_MS = 120;

export default function PageLoader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const initialLoad = useRef(true);
  const activateTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (activateTimeout.current) clearTimeout(activateTimeout.current);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (initialLoad.current) {
      // Skip the decorative loader on the very first render so content is visible immediately.
      initialLoad.current = false;
      return;
    }

    if (activateTimeout.current) {
      clearTimeout(activateTimeout.current);
      activateTimeout.current = null;
    }
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }

    activateTimeout.current = setTimeout(() => {
      setIsTransitioning(true);
      hideTimeout.current = setTimeout(() => {
        setIsTransitioning(false);
      }, MIN_VISIBLE_MS);
    }, ACTIVATION_DELAY_MS);
  }, [pathname, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      {isTransitioning && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#05232e]/95 via-[#061c2b]/95 to-[#04121d]/95"
        >
          {/* Animated background gradient orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.15, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute top-1/4 left-1/4 h-[420px] w-[420px] rounded-full bg-gradient-radial from-[#00E0C6] to-transparent blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="absolute bottom-1/4 right-1/4 h-[360px] w-[360px] rounded-full bg-gradient-radial from-[#00A86B] to-transparent blur-3xl"
            />
          </div>

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Animated logo/icon */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 h-20 w-20 rounded-full border-2 border-transparent border-t-[#00E0C6] border-r-[#00E0C6]/40"
              />

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-2 h-16 w-16 rounded-full border border-[#00E0C6]/30"
              />

              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    "0 0 16px rgba(0, 224, 198, 0.3)",
                    "0 0 28px rgba(0, 224, 198, 0.45)",
                    "0 0 16px rgba(0, 224, 198, 0.3)",
                  ],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#00E0C6] via-[#00A86B] to-[#00E0C6]"
              >
                <svg
                  className="h-8 w-8 text-[#032321]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </motion.div>
            </motion.div>

            {/* Animated text */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <motion.span
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-lg font-semibold tracking-wider text-[#00E0C6]"
                >
                  GROWPATH
                </motion.span>
                <motion.span
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, delay: 0.16, repeat: Infinity, ease: "easeInOut" }}
                  className="text-lg font-semibold tracking-wider text-white/70"
                >
                  DIGITAL
                </motion.span>
              </div>

              {/* Loading dots */}
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.25, 1],
                      opacity: [0.35, 1, 0.35],
                    }}
                    transition={{
                      duration: 1,
                      delay: i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-2 w-2 rounded-full bg-[#00E0C6]"
                  />
                ))}
              </div>
            </motion.div>

            {/* Slim progress bar to hint activity */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.7 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, scaleX: 0.8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-0.5 w-40 overflow-hidden rounded-full bg-white/10"
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-to-r from-[#00A86B] via-[#00E0C6] to-[#00A86B]"
              />
            </motion.div>
          </div>

          {/* Particle effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: typeof window !== "undefined" ? Math.random() * window.innerWidth : Math.random() * 800,
                  y: typeof window !== "undefined" ? Math.random() * window.innerHeight : Math.random() * 600,
                  opacity: 0,
                }}
                animate={{
                  y: [null, Math.random() * -160 - 80],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: Math.random() * 1.6 + 1.6,
                  delay: Math.random() * 1.2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="absolute h-1 w-1 rounded-full bg-[#00E0C6]"
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
