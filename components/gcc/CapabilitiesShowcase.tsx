"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { GccCapability } from "@/lib/gcc";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Desktop: a pinned photo frame beside the list; the capability crossing the
 * middle of the screen lights up and swaps the photo. Mobile: each item
 * carries its own photo.
 */
export default function CapabilitiesShowcase({ items }: { items: GccCapability[] }) {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      // Only the band through the middle of the viewport counts as "active".
      { rootMargin: "-45% 0px -45% 0px" },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Pinned photo frame (desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[140px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] rounded-tr-[90px] bg-white/5">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={items[active].image}
                  alt={items[active].title}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between">
              <span className="font-extralight text-[88px] leading-none text-white">{pad(active + 1)}</span>
              <span className="pb-3 text-[12px] font-bold uppercase tracking-[0.2em] text-white/70">
                / {pad(items.length)}
              </span>
            </div>
          </div>
          {/* Progress */}
          <div className="mt-6 flex gap-1.5">
            {items.map((item, index) => (
              <span
                key={item.title}
                className={`h-[2px] flex-1 transition-colors duration-500 ${
                  index <= active ? "bg-[#FFE100]" : "bg-white/15"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* List */}
      <ol className="lg:col-span-7">
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <li
              key={item.title}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              data-index={index}
              className="border-t border-white/10 py-10 last:border-b lg:py-14"
            >
              <div className="flex gap-6 lg:gap-10">
                <span
                  className={`pt-2 text-[12px] font-bold tracking-[0.2em] transition-colors duration-500 ${
                    isActive ? "text-[#FFE100]" : "text-white/30"
                  }`}
                >
                  {pad(index + 1)}
                </span>
                <div className="flex-1">
                  <h3
                    className={`font-extralight uppercase leading-[1.05] tracking-[0.03em] text-[clamp(1.6rem,3vw,2.6rem)] transition-colors duration-500 ${
                      isActive ? "text-white" : "lg:text-white/30 text-white"
                    }`}
                  >
                    {item.title}
                  </h3>
                  {item.description.split("\n\n").map((paragraph) => (
                    <p
                      key={paragraph}
                      className={`mt-4 max-w-xl text-base leading-relaxed transition-colors duration-500 ${
                        isActive ? "text-white/75" : "lg:text-white/25 text-white/70"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* Mobile photo */}
                  <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                    <Image src={item.image} alt={item.title} fill sizes="100vw" className="object-cover" />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
