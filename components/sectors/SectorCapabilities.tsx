"use client";

import { motion } from "framer-motion";
import { PillarCard } from "@/components/services/ExpertiseGrid";
import type { SectorCapability } from "@/lib/sectors";
import { capabilityGrid } from "./cardGrid";

interface SectorCapabilitiesProps {
  heading: string;
  items: SectorCapability[];
}

export default function SectorCapabilities({ heading, items }: SectorCapabilitiesProps) {
  const grid = capabilityGrid(items.length);

  return (
    <section
      id="capabilities"
      className="scroll-mt-28 bg-white/[0.01] px-6 py-24 sm:px-10 sm:py-28 lg:scroll-mt-32 lg:px-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          {heading}
        </motion.h2>

        <ol className={`mt-16 grid grid-cols-1 gap-6 ${grid.list}`}>
          {items.map((item, index) => (
            <li key={item.title} className={`flex ${grid.item(index)}`}>
              <PillarCard item={item} index={index} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
