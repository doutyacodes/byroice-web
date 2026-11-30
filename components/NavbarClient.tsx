"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import PageLink from "@/components/PageLink";
import type { NavItem, NavSection } from "@/lib/navigation";

const DESKTOP_LINK =
  "text-[15px] font-medium text-white/90 transition-colors hover:text-white";
const MOBILE_LINK =
  "block py-3 text-base font-medium text-white/90 transition-colors hover:text-white";

const menuId = (label: string) =>
  `nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/** A dropdown entry: a link when it has a page, muted plain text when it doesn't. */
function DropdownItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  if (!item.href) {
    return (
      <span className="block cursor-default rounded-xl px-4 py-3 text-sm font-medium text-white/35">
        {item.label}
      </span>
    );
  }
  return (
    <PageLink
      href={item.href}
      onClick={onNavigate}
      className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:bg-white/[0.06] focus-visible:text-white focus-visible:outline-none"
    >
      {item.label}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 -translate-x-1 text-[#FFE100] opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
      />
    </PageLink>
  );
}

function NavDropdown({
  section,
  align,
}: {
  section: NavSection;
  /** The last menu opens to the left so it stays inside the viewport. */
  align: "center" | "right";
}) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = menuId(section.label);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const close = () => setIsOpen(false);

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
        closeTimer.current = setTimeout(close, 150);
      }}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((open) => !open)}
        className={`flex items-center gap-1.5 ${DESKTOP_LINK}`}
      >
        {section.label}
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
          <div
            className={`absolute top-full z-50 w-72 pt-14 ${
              align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
            }`}
          >
            <motion.div
              id={id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-md"
            >
              <ul>
                {section.children?.map((item) => (
                  <li key={item.label}>
                    <DropdownItem item={item} onNavigate={close} />
                  </li>
                ))}
              </ul>
              {section.overview && (
                <div className="mt-1 border-t border-white/10 pt-1">
                  <PageLink
                    href={section.overview.href}
                    onClick={close}
                    className="block rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE100]/80 transition-colors hover:bg-white/[0.06] hover:text-[#FFE100] focus-visible:bg-white/[0.06] focus-visible:outline-none"
                  >
                    {section.overview.label}
                  </PageLink>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function NavbarClient({ sections }: { sections: NavSection[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Only one mobile submenu is open at a time.
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setOpenMobileSection(null);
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
          {sections.map((section, index) =>
            section.children ? (
              <NavDropdown
                key={section.label}
                section={section}
                align={index === sections.length - 1 ? "right" : "center"}
              />
            ) : section.href ? (
              <Link key={section.label} href={section.href} className={DESKTOP_LINK}>
                {section.label}
              </Link>
            ) : null,
          )}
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
              {sections.map((section) => {
                if (!section.children) {
                  return section.href ? (
                    <li key={section.label}>
                      <Link href={section.href} onClick={closeMobileMenu} className={MOBILE_LINK}>
                        {section.label}
                      </Link>
                    </li>
                  ) : null;
                }

                const isOpen = openMobileSection === section.label;
                const id = `mobile-${menuId(section.label)}`;
                return (
                  <li key={section.label}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpenMobileSection(isOpen ? null : section.label)}
                      className={`flex w-full items-center justify-between text-left ${MOBILE_LINK}`}
                    >
                      {section.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          id={id}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden border-l border-[#FFE100]/30 pl-4"
                        >
                          {section.children.map((item) => (
                            <li key={item.label}>
                              {item.href ? (
                                <PageLink
                                  href={item.href}
                                  onClick={closeMobileMenu}
                                  className="block py-2.5 text-[15px] text-white/75 transition-colors hover:text-white"
                                >
                                  {item.label}
                                </PageLink>
                              ) : (
                                <span className="block cursor-default py-2.5 text-[15px] text-white/35">
                                  {item.label}
                                </span>
                              )}
                            </li>
                          ))}
                          {section.overview && (
                            <li>
                              <PageLink
                                href={section.overview.href}
                                onClick={closeMobileMenu}
                                className="block py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE100]/80 transition-colors hover:text-[#FFE100]"
                              >
                                {section.overview.label}
                              </PageLink>
                            </li>
                          )}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
