"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const pad = (n: number) => String(n).padStart(2, "0");

export interface ExpandListItem {
  title: string;
  description: string;
  bulletsLabel?: string;
  bullets?: string[];
  closing?: string;
  link?: { label: string; href: string };
}

/**
 * Numbered list where one item at a time opens to show its details.
 * Hover opens an item on desktop when `openOnHover` is true; tapping toggles it on any device.
 */
export default function ExpandList({
  items,
  openOnHover = true,
  allowCollapse = false,
}: {
  items: ExpandListItem[];
  openOnHover?: boolean;
  allowCollapse?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol className="border-t border-white/10">
      {items.map((item, index) => {
        const isOpen = index === open;
        return (
          <li key={item.title} className="border-b border-white/10">
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={isOpen}
                onPointerEnter={(event) =>
                  openOnHover && event.pointerType === "mouse" && setOpen(index)
                }
                onClick={() => setOpen(isOpen && allowCollapse ? null : index)}
                className="group flex w-full items-baseline gap-6 py-7 text-left lg:gap-10"
              >
                <span
                  className={`w-8 shrink-0 text-[12px] font-bold tracking-[0.2em] transition-colors duration-300 ${
                    isOpen ? "text-accent" : "text-white/60"
                  }`}
                >
                  {pad(index + 1)}
                </span>
                <span
                  className={`flex-1 block font-extralight uppercase leading-tight tracking-[0.03em] text-[clamp(1.4rem,2.6vw,2.2rem)] transition-colors duration-300 ${
                    isOpen ? "text-white" : "text-white/65 group-hover:text-white/85"
                  }`}
                >
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative mt-2 h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-white/60" />
                  <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-white/60" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-14 pr-4 lg:pl-[72px] lg:pr-10">
                      {item.description.split("\n\n").map((paragraph) => (
                        <p
                          key={paragraph}
                          className="max-w-3xl text-base leading-relaxed text-white/75 lg:text-lg"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {item.bullets && item.bullets.length > 0 && (
                        <div className="mt-6">
                          {item.bulletsLabel && (
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent/80">
                              {item.bulletsLabel}
                            </p>
                          )}
                          <ul className="mt-4 grid max-w-4xl grid-cols-1 gap-x-10 gap-y-2.5 sm:grid-cols-2">
                            {item.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-3 text-[15px] leading-relaxed text-white/70"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {item.closing && (
                        <p className="mt-6 max-w-3xl border-t border-white/10 pt-5 text-sm leading-relaxed text-white/60 lg:text-base">
                          {item.closing}
                        </p>
                      )}

                      {item.link && (
                        <Link
                          href={item.link.href}
                          className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-accent transition-colors hover:text-white"
                        >
                          {item.link.label}
                          <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
