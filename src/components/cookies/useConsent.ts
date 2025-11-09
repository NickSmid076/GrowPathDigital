"use client";

import { useState, useEffect } from "react";

export interface ConsentPreferences {
  v: number;
  ts: string;
  essential: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  dnt: boolean;
}

const CONSENT_COOKIE_NAME = "gp_consent";
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year in seconds

export function useConsent() {
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Read existing consent
    const existing = getConsent();
    setConsent(existing);
    setIsLoaded(true);
  }, []);

  const saveConsent = (preferences: Omit<ConsentPreferences, "v" | "ts" | "dnt">) => {
    const dnt = checkDoNotTrack();
    const fullPreferences: ConsentPreferences = {
      v: 1,
      ts: new Date().toISOString(),
      dnt,
      ...preferences,
      // Force off if DNT is enabled
      analytics: dnt ? false : preferences.analytics,
      functional: dnt ? false : preferences.functional,
      marketing: dnt ? false : preferences.marketing,
    };

    // Save to cookie
    document.cookie = `${CONSENT_COOKIE_NAME}=${JSON.stringify(fullPreferences)}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax; Secure`;
    
    setConsent(fullPreferences);
    
    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent("consentUpdated", { detail: fullPreferences }));
  };

  const hasConsent = (category: keyof Omit<ConsentPreferences, "v" | "ts" | "dnt">) => {
    return consent?.[category] ?? false;
  };

  return {
    consent,
    isLoaded,
    saveConsent,
    hasConsent,
  };
}

function getConsent(): ConsentPreferences | null {
  if (typeof document === "undefined") return null;
  
  const cookies = document.cookie.split(";");
  const consentCookie = cookies.find((c) => c.trim().startsWith(`${CONSENT_COOKIE_NAME}=`));
  
  if (!consentCookie) return null;
  
  try {
    const value = consentCookie.split("=")[1];
    return JSON.parse(decodeURIComponent(value));
  } catch {
    return null;
  }
}

function checkDoNotTrack(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.doNotTrack === "1" || (window as any).doNotTrack === "1";
}
