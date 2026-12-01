"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import PageLink from "@/components/PageLink";
import type { NavItem, NavSection } from "@/lib/navigation";

/** Warm grey used for the open menu panels (the footer uses the same one). */
const WARM_GREY_GRADIENT =
  "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)]";

const TOP_LINK =
  "flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.15em] transition-colors";

/** Large outlined wordmark used as decoration in the menu panels. */
function OutlineWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-extrabold uppercase leading-[0.85] tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(0,0,0,0.16)] ${className}`}
    >
      By
      <br />
      Roice
    </span>
  );
}

/** A panel entry: a link when it has a page, muted text when it doesn't. */
function PanelItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  if (!item.href) {
    return (
      <span className="block cursor-default text-2xl text-black/30">{item.label}</span>
    );
  }
  return (
    <PageLink
      href={item.href}
      onClick={onNavigate}
      className="group inline-flex items-center gap-3 text-2xl text-black transition-opacity hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none"
    >
      {item.label}
      <ArrowRight
        aria-hidden="true"
        className="h-5 w-5 -translate-x-2 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100"
      />
    </PageLink>
  );
}

function MegaPanel({ section, onNavigate }: { section: NavSection; onNavigate: () => void }) {
  const learnMore = section.overview ?? (section.href ? { label: "Learn More", href: section.href } : null);

  return (
    <motion.div
      key={section.label}
      id={`nav-panel-${section.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      // Only the content fades here; the header animates the panel's height
      // and paints the grey surface behind it.
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8 border-t border-black/10 px-24 pb-16 pt-10">
        <div className="col-span-5 flex items-end">
          <OutlineWordmark className="text-[112px] xl:text-[136px]" />
        </div>

        <div className="col-span-7 flex flex-col">
          <p className="text-[12px] font-medium uppercase tracking-[0.15em] text-black/70">
            {section.label}
          </p>
          <ul className="mt-6 space-y-4">
            {section.children?.map((item) => (
              <li key={item.label}>
                <PanelItem item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
          {learnMore && (
            <PageLink
              href={learnMore.href}
              onClick={onNavigate}
              className="mt-10 self-end rounded-full border border-black px-5 py-2 text-[12px] text-black transition-colors hover:bg-black hover:text-[#CCC7C5]"
            >
              {learnMore.label}
            </PageLink>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function NavbarClient({ sections }: { sections: NavSection[] }) {
  // Desktop: which section's panel is open (opened by hovering, not clicking).
  const [openSection, setOpenSection] = useState<string | null>(null);
  // Mobile: the full-screen menu and which of its submenus is expanded.
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerType = useRef<string>("mouse");

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const closePanel = () => setOpenSection(null);
  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setOpenMobileSection(null);
  };

  // Close the desktop panel on Escape or a tap/click outside the header.
  useEffect(() => {
    if (!openSection) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenSection(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenSection(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openSection]);

  // The full-screen mobile menu stops the page behind it from scrolling.
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  useEffect(() => cancelClose, []);

  const activeSection = sections.find((s) => s.label === openSection && s.children);
  const isPanelOpen = Boolean(activeSection);

  return (
    <motion.header
      ref={headerRef}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50"
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(closePanel, 150);
      }}
      onPointerEnter={cancelClose}
    >
      {/* Warm-grey surface behind the bar and the open panel. It fades in
          while the panel's height grows, so the two read as one sheet, and its
          rounded corner shows the page behind once the content is pushed down. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden rounded-br-[100px] shadow-2xl shadow-black/50 transition-opacity duration-300 lg:block ${WARM_GREY_GRADIENT} ${
          isPanelOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Bar: 80px tall (1.25× the reference’s 64px); black over the page, transparent
          (showing the grey surface) while a panel is open. */}
      <div
        className={`relative transition-colors duration-300 ${
          isPanelOpen ? "bg-black lg:bg-transparent" : "bg-black"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-24">
          {/* Both logos are stacked and crossfade as the panel opens and closes. */}
          <Link href="/" aria-label="ByRoice home" className="relative block shrink-0" onClick={closePanel}>
            <Image
              src="/assets/logo-white.png"
              alt="ByRoice"
              width={669}
              height={237}
              priority
              className={`h-8 w-auto transition-opacity duration-300 lg:h-9 ${isPanelOpen ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src="/assets/logo-black.png"
              alt=""
              aria-hidden="true"
              width={669}
              height={238}
              className={`absolute inset-0 h-8 w-auto transition-opacity duration-300 lg:h-9 ${isPanelOpen ? "opacity-100" : "opacity-0"}`}
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex xl:gap-14">
            {sections.map((section) => {
              const isOpen = openSection === section.label && Boolean(section.children);
              const color = isPanelOpen
                ? isOpen
                  ? "text-black"
                  : "text-black/60 hover:text-black"
                : "text-white/80 hover:text-white";

              const openOnHover = (event: React.PointerEvent) => {
                lastPointerType.current = event.pointerType;
                if (event.pointerType !== "mouse") return;
                cancelClose();
                setOpenSection(section.children ? section.label : null);
              };

              // Touch screens can't hover: there, the first tap opens the panel.
              const onClick = (event: React.MouseEvent) => {
                if (!section.children || lastPointerType.current === "mouse") return;
                if (!isOpen) {
                  event.preventDefault();
                  setOpenSection(section.label);
                }
              };

              const content = (
                <>
                  {section.label}
                  {section.children && (
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  )}
                </>
              );

              const shared = {
                onPointerEnter: openOnHover,
                onPointerDown: (event: React.PointerEvent) => {
                  lastPointerType.current = event.pointerType;
                },
                // Keyboard users open a panel by focusing its heading.
                onFocus: () => setOpenSection(section.children ? section.label : null),
                "aria-expanded": section.children ? isOpen : undefined,
                className: `${TOP_LINK} ${color}`,
              };

              return section.href ? (
                <Link
                  key={section.label}
                  href={section.href}
                  {...shared}
                  onClick={(event) => {
                    onClick(event);
                    if (!event.defaultPrevented) closePanel();
                  }}
                >
                  {content}
                </Link>
              ) : (
                <button key={section.label} type="button" {...shared} onClick={onClick}>
                  {content}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen(true)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className="h-px w-7 bg-white" />
            <span className="h-px w-7 bg-white" />
            <span className="h-px w-7 bg-white" />
          </button>
        </div>
      </div>

      {/* Desktop panel, opened by hovering a section. It sits in the header's
          normal flow and animates its height, so it pushes the page content
          down (as on the reference site) instead of covering it. */}
      <AnimatePresence initial={false}>
        {activeSection && (
          <motion.div
            key="mega-panel"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="relative hidden overflow-hidden lg:block"
          >
            <AnimatePresence mode="wait" initial={false}>
              <MegaPanel key={activeSection.label} section={activeSection} onNavigate={closePanel} />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile: full-screen warm-grey menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto lg:hidden ${WARM_GREY_GRADIENT}`}
          >
            <div className="flex h-20 shrink-0 items-center justify-between px-6 sm:px-10">
              <Link href="/" aria-label="ByRoice home" onClick={closeMobileMenu}>
                <Image
                  src="/assets/logo-black.png"
                  alt="ByRoice"
                  width={669}
                  height={238}
                  className="h-8 w-auto"
                />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMobileMenu}
                className="flex h-10 w-10 items-center justify-center text-black"
              >
                <X className="h-7 w-7" strokeWidth={1.25} />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="px-6 pt-6 sm:px-10">
              <ul>
                {sections.map((section) => {
                  const isOpen = openMobileSection === section.label;
                  const rowClass =
                    "flex w-full items-center justify-between px-4 py-6 text-left text-lg font-bold uppercase tracking-[0.2em] text-black";

                  return (
                    <li key={section.label} className="border-b border-black/10 last:border-b-0">
                      {section.children ? (
                        <>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenMobileSection(isOpen ? null : section.label)}
                            className={rowClass}
                          >
                            {section.label}
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-5 w-5 text-black/50 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                className="overflow-hidden px-4"
                              >
                                {section.children.map((item) => (
                                  <li key={item.label}>
                                    {item.href ? (
                                      <PageLink
                                        href={item.href}
                                        onClick={closeMobileMenu}
                                        className="block py-2.5 text-lg text-black/80 transition-colors hover:text-black"
                                      >
                                        {item.label}
                                      </PageLink>
                                    ) : (
                                      <span className="block cursor-default py-2.5 text-lg text-black/30">
                                        {item.label}
                                      </span>
                                    )}
                                  </li>
                                ))}
                                {section.href && (
                                  <li className="pb-5 pt-3">
                                    <PageLink
                                      href={section.href}
                                      onClick={closeMobileMenu}
                                      className="inline-block rounded-full border border-black px-5 py-2 text-xs text-black"
                                    >
                                      Learn More
                                    </PageLink>
                                  </li>
                                )}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : section.href ? (
                        <Link href={section.href} onClick={closeMobileMenu} className={rowClass}>
                          {section.label}
                        </Link>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto overflow-hidden pt-16">
              <OutlineWordmark className="-mb-3 block text-[96px] sm:text-[128px]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
