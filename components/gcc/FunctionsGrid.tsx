"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const pad = (n: number) => String(n).padStart(2, "0");

export interface FunctionGridItem {
  id?: string;
  title: string;
  description: string;
  href?: string;
}

/**
 * Typographic grid of business functions (no icons): each cell carries a large
 * outlined index; hovering floods the cell with warm grey.
 */
export default function FunctionsGrid({
  items,
  columns = 4,
}: {
  items: FunctionGridItem[];
  /** Cells per row on wide screens. */
  columns?: 3 | 4;
}) {
  return (
    <ul
      className={`grid grid-cols-1 border-l border-t border-white/10 ${
        columns === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"
      }`}
    >
      {items.map((item, index) => {
        const inner = (
          <>
            {/* Warm-grey flood on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-bottom scale-y-0 bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
            />

            <div className="relative flex h-full flex-col justify-between p-8 lg:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 select-none font-extrabold leading-none text-transparent text-[140px] [-webkit-text-stroke:1px_rgba(255,255,255,0.12)] transition-[-webkit-text-stroke-color] duration-500 group-hover:[-webkit-text-stroke:1px_rgba(0,0,0,0.18)]"
              >
                {pad(index + 1)}
              </span>

              <span className="text-[12px] font-bold tracking-[0.2em] text-[#FFE100] transition-colors duration-500 group-hover:text-black/50">
                {pad(index + 1)}
              </span>

              <div className="mt-16">
                <h3 className="font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white transition-colors duration-500 group-hover:text-black">
                  {item.title}
                </h3>
                {item.description.split("\n\n").map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-[15px] leading-relaxed text-white/60 transition-colors duration-500 group-hover:text-black/75"
                  >
                    {paragraph}
                  </p>
                ))}
                {item.href && (
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FFE100] transition-colors duration-500 group-hover:text-black">
                    Explore {item.title} →
                  </span>
                )}
              </div>
            </div>
          </>
        );

        return (
          <motion.li
            key={item.title}
            id={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.08 }}
            className="group relative min-h-[280px] scroll-mt-28 overflow-hidden border-b border-r border-white/10 lg:scroll-mt-36"
          >
            {item.href ? (
              <Link href={item.href} className="block h-full">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}
