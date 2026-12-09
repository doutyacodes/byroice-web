"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A vertical timeline of steps. A yellow line fills down the rail as the list
 * scrolls through the viewport, and each step's numeral lights up on arrival.
 */
export default function ApproachSteps({
  steps,
}: {
  steps: { title: string; description: string; marker?: string }[];
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      {/* Rail and its scroll-driven fill */}
      <span aria-hidden="true" className="absolute bottom-0 left-7 top-0 w-px bg-black/15 lg:left-12" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute bottom-0 left-7 top-0 w-px origin-top bg-black lg:left-12"
      />

      {steps.map((step, index) => {
        const marker = step.marker ?? pad(index + 1);
        // Long markers (e.g. "2023 onwards") wrap onto two smaller lines inside the circle.
        const markerSize = marker.length > 5 ? "px-1 text-center text-[10px] leading-tight lg:text-base" : marker.length > 2 ? "text-sm lg:text-2xl" : "text-lg lg:text-3xl";
        return (
        <motion.li
          key={step.title}
          initial="idle"
          whileInView="active"
          viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
          className="relative grid grid-cols-[56px_1fr] gap-6 pb-16 last:pb-0 lg:grid-cols-[96px_1fr] lg:gap-12 lg:pb-24"
        >
          <span className={`relative z-10 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-black/20 bg-[#CCC7C5] font-light text-black/35 lg:h-24 lg:w-24 ${markerSize}`}>
            <span>{marker}</span>
            <motion.span
              variants={{
                idle: { opacity: 0 },
                active: { opacity: 1 },
              }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-black text-accent"
            >
              {marker}
            </motion.span>
          </span>

          <motion.div
            variants={{ idle: { opacity: 0.35, y: 16 }, active: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pt-2 lg:pt-5"
          >
            <h3 className="font-extralight uppercase leading-[1.05] tracking-[0.03em] text-black text-[clamp(1.6rem,3.2vw,2.8rem)]">
              {step.title}
            </h3>
            {step.description.split("\n\n").map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-2xl text-base leading-relaxed text-black/75 lg:text-lg">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </motion.li>
        );
      })}
    </ol>
  );
}
