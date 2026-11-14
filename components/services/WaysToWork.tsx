"use client";

import { motion } from "framer-motion";

interface Way {
  title: string;
  description: string;
}

const WAYS: Way[] = [
  {
    title: "A Defined Assignment",
    description: "Engage ByRoice for a specific requirement—from research, feasibility and strategy to product development, project execution, commercialisation or business transformation.",
  },
  {
    title: "An Embedded Team",
    description: "ByRoice works alongside your existing teams or operates as an external unit, providing strategic, technical, creative or operational capabilities for a defined period.",
  },
  {
    title: "A Development Partnership",
    description: "We work with entrepreneurs, businesses, investors and institutions to create ventures, develop commercial projects, establish joint ventures or assemble strategic consortiums.",
  },
  {
    title: "A Management Mandate",
    description: "Entrust ByRoice with defined business functions, commercial assets or entire operations, including performance improvement, transformation and ongoing management.",
  }
];

export default function WaysToWork({
  title = "Ways to work with ByRoice",
  ways = WAYS,
}: {
  title?: string;
  ways?: Way[];
}) {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-3xl mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {ways.map((way, index) => (
            <motion.div
              key={way.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-[#FFE100]/35 hover:shadow-2xl hover:shadow-[#FFE100]/5 min-h-[220px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-[#FFE100]/10 opacity-30 blur-3xl transition-opacity duration-300 group-hover:opacity-60"
              />
              <h3 className="text-2xl font-bold text-white relative z-10">{way.title}</h3>
              <p className="mt-4 text-[17px] text-white/70 leading-relaxed relative z-10">{way.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
