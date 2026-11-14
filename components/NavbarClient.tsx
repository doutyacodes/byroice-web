"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export interface SectorNavItem {
  name: string;
  slug: string;
}

// "Sectors" sits between these two groups as a dropdown.
const LINKS_BEFORE_SECTORS = [{ label: "Services", href: "/services" }] as const;
const LINKS_AFTER_SECTORS = [
  { label: "Businesses", href: "/business" },
  { label: "Careers", href: "/careers" },
  // { label: "Media", href: "#media" },
  { label: "Company", href: "/company" },
] as const;

const ALL_SECTORS_HREF = "/services#sectors";

const DESKTOP_LINK =
  "text-[15px] font-medium text-white/90 transition-colors hover:text-white";
const MOBILE_LINK =
  "block py-3 text-base font-medium text-white/90 transition-colors hover:text-white";

function SectorsDropdown({ sectors }: { sectors: SectorNavItem[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  // Close on a click outside the menu or on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => cancelClose, []);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      // Hover opens it for mouse users only; touch taps go through onClick,
      // otherwise a tap would open it on pointerenter and shut it on click.
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelClose();
        setIsOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setIsOpen(false), 150);
      }}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="sectors-menu"
        onClick={() => setIsOpen((open) => !open)}
        className={`flex items-center gap-1.5 ${DESKTOP_LINK}`}
      >
        Sectors
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          // The top padding drops the panel just below the header bar (which
          // extends ~47px below the button on desktop) and keeps that gap part
          // of the hover area, so the pointer can reach the panel.
          <div className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-14">
            <motion.div
              id="sectors-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-md"
            >
              <ul>
                {sectors.map((sector) => (
                  <li key={sector.slug}>
                    <Link
                      href={`/sectors/${sector.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:bg-white/[0.06] focus-visible:text-white focus-visible:outline-none"
                    >
                      {sector.name}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 -translate-x-1 text-[#FFE100] opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-1 border-t border-white/10 pt-1">
                <Link
                  href={ALL_SECTORS_HREF}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE100]/80 transition-colors hover:bg-white/[0.06] hover:text-[#FFE100] focus-visible:bg-white/[0.06] focus-visible:outline-none"
                >
                  View all sectors
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function NavbarClient({ sectors }: { sectors: SectorNavItem[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSectorsOpen, setIsMobileSectorsOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setIsMobileSectorsOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-black"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 sm:px-10 lg:px-24 lg:py-9">
        <Link href="/" aria-label="ByRoice home" className="shrink-0">
          <Image
            src="/assets/logo-white.png"
            alt="ByRoice"
            width={669}
            height={237}
            priority
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex xl:gap-12"
        >
          {LINKS_BEFORE_SECTORS.map((link) => (
            <Link key={link.label} href={link.href} className={DESKTOP_LINK}>
              {link.label}
            </Link>
          ))}
          {sectors.length > 0 && <SectorsDropdown sectors={sectors} />}
          {LINKS_AFTER_SECTORS.map((link) => (
            <Link key={link.label} href={link.href} className={DESKTOP_LINK}>
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => (isMenuOpen ? closeMobileMenu() : setIsMenuOpen(true))}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <motion.span
            animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-6 origin-center bg-white"
          />
          <motion.span
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="h-0.5 w-6 bg-white"
          />
          <motion.span
            animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-6 origin-center bg-white"
          />
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile primary"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            // The header is sticky, so a long menu has to scroll inside itself.
            className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 pb-6 sm:px-10">
              {LINKS_BEFORE_SECTORS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} onClick={closeMobileMenu} className={MOBILE_LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}

              {sectors.length > 0 && (
                <li>
                  <button
                    type="button"
                    aria-expanded={isMobileSectorsOpen}
                    aria-controls="mobile-sectors"
                    onClick={() => setIsMobileSectorsOpen((open) => !open)}
                    className={`flex w-full items-center justify-between text-left ${MOBILE_LINK}`}
                  >
                    Sectors
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 transition-transform duration-200 ${isMobileSectorsOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isMobileSectorsOpen && (
                      <motion.ul
                        id="mobile-sectors"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden border-l border-[#FFE100]/30 pl-4"
                      >
                        {sectors.map((sector) => (
                          <li key={sector.slug}>
                            <Link
                              href={`/sectors/${sector.slug}`}
                              onClick={closeMobileMenu}
                              className="block py-2.5 text-[15px] text-white/75 transition-colors hover:text-white"
                            >
                              {sector.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href={ALL_SECTORS_HREF}
                            onClick={closeMobileMenu}
                            className="block py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE100]/80 transition-colors hover:text-[#FFE100]"
                          >
                            View all sectors
                          </Link>
                        </li>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              )}

              {LINKS_AFTER_SECTORS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} onClick={closeMobileMenu} className={MOBILE_LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
