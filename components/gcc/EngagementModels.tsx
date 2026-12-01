"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Five engagement models as a selector with a large animated detail panel. */
export default function EngagementModels({
  models,
}: {
  models: { title: string; description: string }[];
}) {
  const [active, setActive] = useState(0);
  const model = models[active];
  const go = (step: number) => setActive((i) => (i + step + models.length) % models.length);

  return (
    <div>
      {/* Selector */}
      <div role="tablist" aria-label="Engagement models" className="grid grid-cols-1 border-t border-black/15 sm:grid-cols-3 lg:grid-cols-6">
        {models.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
              // Top-aligned so labels of different lengths line up.
              className="relative flex flex-col items-start justify-start border-b border-black/15 py-5 text-left sm:border-b-0 sm:pr-4"
            >
              {isActive && (
                <motion.span
                  layoutId="engagement-indicator"
                  className="absolute -top-px left-0 right-0 h-[3px] bg-black sm:right-4"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className={`block text-[11px] font-bold tracking-[0.2em] ${isActive ? "text-black" : "text-black/40"}`}>
                {pad(index + 1)}
              </span>
              <span
                className={`mt-2 block text-[13px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  isActive ? "text-black" : "text-black/50 hover:text-black/80"
                }`}
              >
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail */}
      <div role="tabpanel" className="relative mt-14 min-h-[260px] lg:mt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <span className="font-extralight leading-none text-black/20 text-[clamp(5rem,12vw,10rem)] lg:col-span-3">
              {pad(active + 1)}
            </span>
            <div className="lg:col-span-9">
              <h3 className="font-extralight uppercase leading-[1.02] tracking-[0.03em] text-black text-[clamp(2rem,4.5vw,4rem)]">
                {model.title}
              </h3>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/75 sm:text-xl">
                {model.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center gap-3 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0">
          <button
            type="button"
            aria-label="Previous engagement model"
            onClick={() => go(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-black/40 text-black transition-colors hover:bg-black hover:text-[#CCC7C5]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Next engagement model"
            onClick={() => go(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-black/40 text-black transition-colors hover:bg-black hover:text-[#CCC7C5]"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
