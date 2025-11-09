"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, socialLinks } from "@/types/content";
import CookieConsent from "./cookies/CookieConsent";

const Footer = () => {
  const [showCookieSettings, setShowCookieSettings] = useState(false);

  return (
    <footer className="relative border-t border-white/15 bg-[#0B1B33] text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E0C6]/70 to-transparent" />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-6 py-16 md:px-12 lg:px-[120px]">
        <div className="grid gap-12 lg:grid-cols-[2fr,1fr,1fr,1fr]">
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              className="flex items-center gap-3 text-left text-lg font-semibold"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-gp-emerald to-gp-teal text-base font-bold text-[#04121F] shadow-[0_18px_36px_-20px_rgba(0,224,198,0.8)]">
                GP
              </span>
              GrowPath Digital
            </Link>
            <p className="max-w-sm text-sm text-white/70">
              We architect experimentation systems, lifecycle journeys, and
              performance marketing that compound revenue growth for digital and
              SaaS teams.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-white/80">
              <a
                className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 transition duration-200 hover:border-gp-teal hover:text-gp-teal focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[48px]"
                href="mailto:hello@growpath.digital"
              >
                <Mail className="h-4 w-4 text-gp-teal" />
                hello@growpath.digital
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
              <a
                className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 transition duration-200 hover:border-gp-teal hover:text-gp-teal focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[48px]"
                href="tel:+13125551234"
              >
                <Phone className="h-4 w-4 text-gp-teal" />
                +1 (312) 555-1234
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/60">
              <MapPin className="h-4 w-4 text-gp-teal" />
              Remote-first • Chicago, New York, London
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
                {group.title}
              </p>
              <div className="flex flex-col gap-2 text-sm text-white/70">
                {group.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition duration-200 hover:text-gp-teal focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[44px]"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <p>© {new Date().getFullYear()} GrowPath Digital. All rights reserved.</p>
            <div className="flex items-center gap-3 text-xs">
              <Link href="/privacy" className="hover:text-gp-teal transition">
                Privacy & Compliance
              </Link>
              <span className="text-white/30">•</span>
              <button
                onClick={() => setShowCookieSettings(true)}
                className="hover:text-gp-teal transition"
              >
                Cookie Settings
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-white/70 transition duration-200 hover:border-gp-teal hover:text-gp-teal focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[48px]"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {showCookieSettings && (
        <CookieConsent onSettingsClick={() => setShowCookieSettings(true)} />
      )}
    </footer>
  );
};

export default Footer;
