"use client";

import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import Navigation from "./Navigation";
import Footer from "./Footer";
import OrbBackground3D from "./fx/OrbBackground3D";
import PageLoader from "./PageLoader";
import { ease } from "@/lib/motion";

type AppShellProps = {
  children: ReactNode;
};

const defer = (cb: () => void) => {
  if (typeof window === "undefined") return;
  const idle =
    (window as typeof window & {
      requestIdleCallback?: (callback: () => void) => number;
    }).requestIdleCallback ?? null;

  if (idle) {
    idle(cb);
    return;
  }

  globalThis.setTimeout(cb, 32);
};

const AppShell = ({ children }: AppShellProps) => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [showFx, setShowFx] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    defer(() => setShowFx(true));
  }, [reduceMotion]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#050c17]">
      <PageLoader />
      <Navigation />
      <div className="pointer-events-none fixed inset-0 -z-10">
        {showFx && <OrbBackground3D />}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          className="flex flex-1 flex-col"
          initial={
            reduceMotion ? { opacity: 1 } : { opacity: 0, y: 28, filter: "blur(12px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, filter: "blur(0px)", transition: { ease } }
          }
          exit={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: -18, filter: "blur(6px)", transition: { ease } }
          }
          transition={reduceMotion ? { duration: 0.2 } : { duration: 0.55, ease }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export { AppShell };
export default AppShell;
