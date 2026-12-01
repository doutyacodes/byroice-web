"use client";

import { motion } from "framer-motion";
import type { CapitalStrategy } from "@/lib/capital";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Dedicated strategy grid for Private Capital's seven investment &
 * value-creation strategies. The seventh strategy spans full width on desktop
 * so the 2-column layout stays visually balanced.
 */
export default function StrategyGrid({ items }: { items: CapitalStrategy[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {items.map((strategy, index) => {
        const isLastOdd = items.length % 2 === 1 && index === items.length - 1;
        return (
          <motion.li
            key={strategy.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.08 }}
            className={`flex flex-col justify-between overflow-hidden rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/15 sm:p-10 ${
              isLastOdd ? "lg:col-span-2" : ""
            }`}
          >
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                  {pad(index + 1)}
                </span>
                <h3 className="font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                  {strategy.title}
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {strategy.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-4xl text-base leading-relaxed text-white/75">
                    {paragraph}
                  </p>
                ))}
              </div>

              {strategy.bullets && strategy.bullets.length > 0 && (
                <div className="mt-7">
                  {strategy.bulletsLabel && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE100]/85">
                      {strategy.bulletsLabel}
                    </p>
                  )}
                  <ul
                    className={`mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 ${
                      isLastOdd ? "lg:grid-cols-3" : ""
                    }`}
                  >
                    {strategy.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {strategy.closing && (
              <p className="mt-7 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/60">
                {strategy.closing}
              </p>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}
