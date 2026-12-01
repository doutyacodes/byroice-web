"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { AssetCategory } from "@/lib/realEstate";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Architectural photography grid for the eight Real Estate asset categories.
 * Cards echo the asymmetric rounded corner geometry of the reference aesthetic
 * and soften to uniform corners on hover.
 */
export default function AssetCategoriesGrid({ items }: { items: AssetCategory[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.08 }}
          className="group relative aspect-[4/5] overflow-hidden rounded-[18px] rounded-tr-[64px] rounded-bl-[64px] bg-black shadow-xl shadow-black/20 transition-[border-radius] duration-500 hover:rounded-[20px]"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 94vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15 transition-opacity duration-500 group-hover:via-black/55"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-7">
            <span className="text-[12px] font-bold tracking-[0.2em] text-[#FFE100]">
              {pad(index + 1)}
            </span>

            <div>
              <h3 className="font-light uppercase leading-tight tracking-[0.04em] text-xl text-white lg:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {item.description}
              </p>
            </div>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
