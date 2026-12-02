"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { HOME_HERO } from "@/lib/home";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.65], ["0%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative flex h-[calc(100svh-80px)] min-h-[620px] flex-col justify-center overflow-hidden bg-black"
    >
      {/* Ambient looping background video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src={HOME_HERO.video} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black"
        />
      </div>

      {/* Subtle architectural contour silhouettes echoing the reference identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          backgroundImage:
            "radial-gradient(50% 45% at 50% 35%, rgba(255,225,0,0.06), transparent 70%)",
        }}
      />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-center px-6 text-center sm:px-10 lg:px-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[12px] font-bold uppercase tracking-[0.35em] text-[#FFE100]"
        >
          {HOME_HERO.eyebrow}
        </motion.p>

        <h1 className="mt-8 font-extralight uppercase leading-[1.04] tracking-[0.06em] text-[clamp(2.5rem,7.2vw,6.2rem)]">
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span
              className="block bg-gradient-to-r from-white via-white/90 to-[#CCC7C5]/60 bg-clip-text text-transparent"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              {HOME_HERO.line1}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span
              className="block bg-gradient-to-r from-[#CCC7C5]/60 via-white/95 to-white bg-clip-text text-transparent"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
            >
              {HOME_HERO.line2}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-8 max-w-3xl text-base font-light leading-relaxed text-white/85 sm:text-xl lg:text-2xl"
        >
          {HOME_HERO.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full bg-[#FFE100] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
          >
            Explore Services
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href="/our-work/client-mandate"
            className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/40 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            Our Work
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-px bg-[#FFE100]"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
