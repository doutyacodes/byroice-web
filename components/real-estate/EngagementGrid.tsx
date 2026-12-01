"use client";

import { motion } from "framer-motion";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Structured editorial grid for the seven Real Estate engagement models,
 * paired with a dedicated commercial-terms cell to balance the 4-column matrix.
 */
export default function EngagementGrid({
  models,
  closing,
  closingLabel = "Commercial Alignment",
  columns = 4,
}: {
  models: { title: string; description: string }[];
  closing: string;
  closingLabel?: string;
  columns?: 2 | 4;
}) {
  const gridCols = columns === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-4";
  const closingSpan = columns === 2 ? "md:col-span-2 min-h-0" : "min-h-[260px]";

  return (
    <ul className={`grid grid-cols-1 border-l border-t border-white/10 ${gridCols}`}>
      {models.map((item, index) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.06 }}
          className="group relative min-h-[260px] overflow-hidden border-b border-r border-white/10"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
          />

          <div className="relative flex h-full flex-col justify-between p-8 lg:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-6 select-none font-extrabold leading-none text-transparent text-[132px] [-webkit-text-stroke:1px_rgba(255,255,255,0.12)] transition-[-webkit-text-stroke-color] duration-500 group-hover:[-webkit-text-stroke:1px_rgba(0,0,0,0.18)]"
            >
              {pad(index + 1)}
            </span>

            <span className="text-[12px] font-bold tracking-[0.2em] text-[#FFE100] transition-colors duration-500 group-hover:text-black/50">
              {pad(index + 1)}
            </span>

            <div className="mt-14">
              <h3 className="font-light uppercase leading-tight tracking-[0.04em] text-xl text-white transition-colors duration-500 group-hover:text-black lg:text-2xl">
                {item.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65 transition-colors duration-500 group-hover:text-black/75">
                {item.description}
              </p>
            </div>
          </div>
        </motion.li>
      ))}

      {/* Commercial structures note balancing the grid */}
      <motion.li
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
        className={`flex flex-col justify-between border-b border-r border-white/10 bg-[#FFE100]/[0.05] p-8 lg:p-10 ${closingSpan}`}
      >
        <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFE100]">
          {closingLabel}
        </span>
        <p className="mt-6 max-w-4xl text-[15px] leading-relaxed text-white/80">
          {closing}
        </p>
      </motion.li>
    </ul>
  );
}
