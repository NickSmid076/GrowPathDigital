"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Dialog, Transition } from "@headlessui/react";
import { navigationGroups } from "@/types/content";
import { useMotionPrefs } from "@/lib/motion";

const primaryLinks = navigationGroups.map(({ label, href }) => ({ label, href }));

const Navigation = () => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { fade } = useMotionPrefs();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeDropdown = useCallback(() => setOpenIndex(null), []);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    closeDropdown();
    closeMobileMenu();
  }, [pathname, closeDropdown, closeMobileMenu]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDropdown();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openIndex, closeDropdown]);

  useEffect(() => {
    if (openIndex === null) return;
    const onPointer = (event: PointerEvent) => {
      if (!menuRef.current || menuRef.current.contains(event.target as Node)) return;
      closeDropdown();
    };
    document.addEventListener("pointerdown", onPointer, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [openIndex, closeDropdown]);

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) {
        clearTimeout(hoverTimeout.current);
        hoverTimeout.current = null;
      }
    };
  }, []);

  const hoverHandlers = useMemo(
    () => ({
      onEnter: (index: number) => {
        if (hoverTimeout.current) {
          clearTimeout(hoverTimeout.current);
          hoverTimeout.current = null;
        }
        setOpenIndex(index);
      },
      onLeave: () => {
        if (reduceMotion) {
          closeDropdown();
          return;
        }
        hoverTimeout.current = globalThis.setTimeout(() => closeDropdown(), 120);
      },
    }),
    [closeDropdown, reduceMotion]
  );

  return (
    <>
      <header className="pointer-events-none fixed left-1/2 top-4 sm:top-6 z-50 w-full max-w-[1200px] -translate-x-1/2 px-4">
        <nav
          className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 rounded-full border border-white/15 bg-white/10 px-4 sm:px-6 py-2.5 sm:py-3 shadow-[0_24px_64px_-32px_rgba(12,35,64,0.4)] backdrop-blur-xl"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 rounded-full transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2"
            aria-label="GrowPath Digital Home"
          >
            <Image
              src="/logo-transparent.png"
              alt="GrowPath Digital"
              width={180}
              height={56}
              priority
              className="h-8 sm:h-10 md:h-11 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex flex-1 items-center justify-center gap-2 text-sm font-medium text-gp-slate">
            {primaryLinks.map((link, index) => {
              const dropdown = navigationGroups.find((group) => group.label === link.label);
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              const isOpen = openIndex === index;

              if (!dropdown || !dropdown.items || dropdown.items.length === 0) {
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={[
                        "inline-flex items-center rounded-full px-4 lg:px-6 py-2 transition duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-[#00E0C6]",
                        isActive
                          ? "bg-gradient-to-r from-gp-emerald to-gp-teal text-white shadow-[0_18px_44px_-24px_rgba(0,224,198,0.6)]"
                          : "hover:bg-white/20 hover:text-gp-navy",
                      ].join(" ")}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              }

              const dropdownItems = dropdown.items;

              return (
                <li
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => hoverHandlers.onEnter(index)}
                  onMouseLeave={hoverHandlers.onLeave}
                >
                  <button
                    type="button"
                    className={[
                      "inline-flex items-center gap-1 rounded-full px-4 lg:px-6 py-2 transition duration-200 ease-in-out focus-visible:ring-2 focus-visible:ring-[#00E0C6]",
                      isActive || isOpen
                        ? "bg-gradient-to-r from-gp-emerald to-gp-teal text-white shadow-[0_18px_44px_-24px_rgba(0,224,198,0.6)]"
                        : "hover:bg-white/20 hover:text-gp-navy",
                    ].join(" ")}
                    aria-haspopup="menu"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    onFocus={() => hoverHandlers.onEnter(index)}
                  >
                    {link.label}
                    <ChevronDown className={`h-4 w-4 transition duration-200 ${isOpen ? "rotate-180 text-white" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        key={link.label}
                        ref={menuRef}
                        className="absolute left-1/2 top-[calc(100%+14px)] w-[340px] -translate-x-1/2 rounded-3xl border border-white/20 bg-white/90 p-4 text-left shadow-[0_32px_80px_-48px_rgba(12,35,64,0.45)] backdrop-blur-2xl"
                        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
                        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.97 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <ul className="flex flex-col gap-2">
                          {dropdownItems.map((item, itemIndex) => (
                            <Fragment key={item.label}>
                              <motion.li variants={fade(12)}>
                                <Link
                                  href={item.href}
                                  className="group flex flex-col gap-1 rounded-2xl px-3 py-2 text-left transition duration-200 hover:bg-white focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#00E0C6]"
                                  onClick={closeDropdown}
                                >
                                  <span className="text-sm font-semibold text-gp-navy group-hover:text-gp-emerald">
                                    {item.label}
                                  </span>
                                  {item.description && (
                                    <span className="text-xs text-gp-slate/75">{item.description}</span>
                                  )}
                                </Link>
                              </motion.li>
                              {itemIndex === dropdownItems.length - 1 ? null : (
                                <li className="mx-4 h-px bg-gp-lightgray/30" />
                              )}
                            </Fragment>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Contact Button - Desktop */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-gp-emerald to-gp-teal px-5 lg:px-6 py-2.5 text-sm font-semibold text-white shadow-[0_20px_48px_-24px_rgba(0,224,198,0.6)] transition-all duration-200 ease-in-out hover:brightness-110 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#00E0C6] focus-visible:ring-offset-2 min-h-[44px]"
          >
            Contact
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden rounded-full p-2.5 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#00E0C6] transition-colors min-h-[44px] min-w-[44px]"
            aria-label="Open mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Dialog */}
      <Transition appear show={mobileMenuOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={closeMobileMenu}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-3xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-6">
                    <Dialog.Title as="h3" className="text-lg font-semibold text-gp-navy">
                      Menu
                    </Dialog.Title>
                    <button
                      type="button"
                      onClick={closeMobileMenu}
                      className="rounded-full p-2 text-gp-slate hover:bg-gp-soft focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[44px] min-w-[44px]"
                      aria-label="Close menu"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
                    {navigationGroups.map((group) => (
                      <div key={group.label} className="flex flex-col gap-2">
                        {!group.items || group.items.length === 0 ? (
                          <Link
                            href={group.href}
                            onClick={closeMobileMenu}
                            className="rounded-xl px-4 py-3 text-base font-semibold text-gp-navy transition-colors hover:bg-gp-emerald/10 hover:text-gp-emerald focus-visible:bg-gp-emerald/10 focus-visible:text-gp-emerald focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[48px]"
                          >
                            {group.label}
                          </Link>
                        ) : (
                          <>
                            <span className="px-4 text-xs font-semibold uppercase tracking-wider text-gp-slate/80">
                              {group.label}
                            </span>
                            {group.items.map((link) => (
                              <Link
                                key={link.label}
                                href={link.href}
                                onClick={closeMobileMenu}
                                className="rounded-xl px-4 py-3 text-base font-medium text-gp-navy transition-colors hover:bg-gp-emerald/10 hover:text-gp-emerald focus-visible:bg-gp-emerald/10 focus-visible:text-gp-emerald focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[48px]"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </>
                        )}
                      </div>
                    ))}
                    <Link
                      href="/contact"
                      onClick={closeMobileMenu}
                      className="mt-4 rounded-xl bg-gradient-to-r from-gp-emerald to-gp-teal px-6 py-3 text-center text-base font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[#00E0C6] min-h-[48px]"
                    >
                      Contact Us
                    </Link>
                  </nav>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default Navigation;
