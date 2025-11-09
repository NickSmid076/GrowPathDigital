"use client";

import { useConsent } from "./useConsent";

interface ConsentGateProps {
  when: "analytics" | "functional" | "marketing";
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function ConsentGate({ when, children, fallback = null }: ConsentGateProps) {
  const { hasConsent, isLoaded } = useConsent();

  if (!isLoaded) return <>{fallback}</>;
  if (!hasConsent(when)) return <>{fallback}</>;

  return <>{children}</>;
}
