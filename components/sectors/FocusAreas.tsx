"use client";

import { motion } from "framer-motion";
import type { SectorFocusArea } from "@/lib/sectors";
import { cardGrid } from "./cardGrid";

interface FocusAreasProps {
  heading: string;
  areas: SectorFocusArea[];
}

export default function FocusAreas({ heading, areas }: FocusAreasProps) {
  const grid = cardGrid(areas.length);

  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          {heading}
        </motion.h2>

        <ul className={`mt-14 grid grid-cols-1 gap-6 ${grid.list}`}>
          {areas.map((area, index) => (
            <motion.li
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.1 }}
              className={`${grid.item(index)} group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/35 hover:shadow-2xl hover:shadow-accent/5`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/10 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
              />

              <h3 className="relative text-2xl font-semibold text-white">
                {area.title}
              </h3>
              <p className="relative mt-4 text-[15px] leading-relaxed text-white/75">
                {area.scope}
              </p>
              {area.approach && (
                <>
                  <span
                    aria-hidden="true"
                    className="relative my-6 block h-px w-12 bg-accent/50"
                  />
                  <p className="relative text-[15px] leading-relaxed text-white/60">
                    {area.approach}
                  </p>
                </>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
