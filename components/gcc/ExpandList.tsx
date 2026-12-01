"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Numbered list where one item at a time opens to show its description.
 * Hover opens an item on desktop; tapping toggles it on any device.
 */
export default function ExpandList({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  const [open, setOpen] = useState(0);

  return (
    <ol className="border-t border-white/10">
      {items.map((item, index) => {
        const isOpen = index === open;
        return (
          <li key={item.title} className="border-b border-white/10">
            <button
              type="button"
              aria-expanded={isOpen}
              onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
              onClick={() => setOpen(index)}
              className="group flex w-full items-baseline gap-6 py-7 text-left lg:gap-10"
            >
              <span
                className={`w-8 shrink-0 text-[12px] font-bold tracking-[0.2em] transition-colors duration-300 ${
                  isOpen ? "text-[#FFE100]" : "text-white/30"
                }`}
              >
                {pad(index + 1)}
              </span>
              <span className="flex-1">
                <span
                  className={`block font-extralight uppercase leading-tight tracking-[0.03em] text-[clamp(1.4rem,2.6vw,2.2rem)] transition-colors duration-300 ${
                    isOpen ? "text-white" : "text-white/45 group-hover:text-white/75"
                  }`}
                >
                  {item.title}
                </span>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.span
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="block overflow-hidden"
                    >
                      {item.description.split("\n\n").map((paragraph) => (
                        <span
                          key={paragraph}
                          className="block max-w-2xl pt-4 text-base leading-relaxed text-white/70 lg:text-lg"
                        >
                          {paragraph}
                        </span>
                      ))}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span
                aria-hidden="true"
                className={`relative mt-2 h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
              >
                <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-white/60" />
                <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-white/60" />
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
