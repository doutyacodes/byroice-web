"use client";

import { motion } from "framer-motion";
import type { SectorStage } from "@/lib/sectors";

interface LifecycleStagesProps {
  heading: string;
  intro?: string;
  items: SectorStage[];
  closing?: string;
}

export default function LifecycleStages({ heading, intro, items, closing }: LifecycleStagesProps) {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-40">
              {/* Stays at 4xl until xl: the lg column is too narrow for long words at 5xl. */}
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-5xl">
                {heading}
              </h2>
              {intro && (
                <p className="mt-6 text-lg font-medium leading-relaxed text-accent/90 sm:text-xl">
                  {intro}
                </p>
              )}
            </div>
          </motion.div>

          {/* Vertical timeline: a gold rail with one marker per stage. */}
          <div className="relative lg:col-span-7 lg:col-start-6">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-accent/60 via-accent/30 to-accent/0"
            />

            <ol className="relative space-y-12 sm:space-y-14">
              {items.map((stage, index) => (
                <motion.li
                  key={stage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
                  className="group relative pl-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-black transition-colors duration-300 group-hover:bg-accent"
                  />
                  <h3 className="text-xl font-semibold text-white">
                    {stage.title}
                  </h3>
                  {stage.description.split("\n\n").map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/65 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.li>
              ))}
            </ol>
            {closing && (
              <p className="mt-14 max-w-2xl border-t border-white/10 pt-8 text-lg font-medium leading-relaxed text-accent/90">
                {closing}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
