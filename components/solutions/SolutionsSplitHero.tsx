"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import PageLink from "@/components/PageLink";

const WAVE_PATHS = Array.from({ length: 18 }, (_, i) => {
  const t = i / 17;
  const xStart = 80 + t * 280;
  const ctrl1X = 480 + t * 180;
  const ctrl1Y = 120 + t * 240;
  const ctrl2X = 640 + t * 160;
  const ctrl2Y = 560 - t * 220;
  const xEnd = 960 + t * 440;
  return {
    d: `M ${xStart} -40 C ${ctrl1X} ${ctrl1Y}, ${ctrl2X} ${ctrl2Y}, ${xEnd} 780`,
    opacity: 0.08 + Math.sin(t * Math.PI) * 0.2,
    isAccent: i === 6 || i === 11,
  };
});

export interface HeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface HeroBreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Asymmetric split hero pairing left-aligned editorial typography with
 * flowing parametric contour lines and a right-anchored architectural photo
 * smoothly blended into the black canvas.
 */
export default function SolutionsSplitHero({
  eyebrow = "ByRoice · Solutions",
  breadcrumb,
  title,
  subtitle,
  image,
  imageAlt = "",
  actions,
}: {
  eyebrow?: string;
  breadcrumb?: HeroBreadcrumbItem[];
  title: string;
  subtitle: string;
  image: string;
  imageAlt?: string;
  actions?: HeroAction[];
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], ["0%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-80px)] min-h-[600px] items-center overflow-hidden bg-black"
    >
      {/* Subtle deep ambient warmth on the left editorial side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 75% at 15% 45%, rgba(40,40,40,0.55) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      {/* Right-anchored architectural photography blended horizontally into black */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[60%]">
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-center opacity-40 lg:opacity-90"
          />
        </motion.div>
        {/* Horizontal gradient fade blending image cleanly into the dark left field */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/15 lg:from-black lg:via-black/55 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"
        />
      </div>

      {/* Flowing parametric contour lines sweeping across the transition */}
      <svg
        viewBox="0 0 1440 740"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      >
        {WAVE_PATHS.map((wave, idx) => (
          <path
            key={idx}
            d={wave.d}
            fill="none"
            stroke={wave.isAccent ? "#FFE100" : "#CCC7C5"}
            strokeOpacity={wave.isAccent ? 0.28 : wave.opacity}
            strokeWidth={wave.isAccent ? "1.1" : "0.75"}
          />
        ))}
      </svg>

      {/* Left-aligned editorial typography */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-20 sm:px-10 lg:px-24 lg:py-28"
      >
        <div className="max-w-2xl">
          {breadcrumb && breadcrumb.length > 0 ? (
            <motion.nav
              aria-label="Breadcrumb"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
            >
              <ol className="flex flex-wrap items-center gap-x-2.5 text-[12px] font-bold uppercase tracking-[0.28em] text-[#FFE100]">
                {breadcrumb.map((crumb, idx) => (
                  <li key={crumb.label} className="flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/35">
                        /
                      </span>
                    )}
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition-colors hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-white/75">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </motion.nav>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="text-[12px] font-bold uppercase tracking-[0.28em] text-[#FFE100]"
            >
              {eyebrow}
            </motion.p>
          )}

          <h1 className="mt-6 font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.5rem,6vw,5.4rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block bg-gradient-to-r from-white via-white to-[#CCC7C5]/75 bg-clip-text text-transparent"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              >
                {title}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-7 max-w-xl text-base font-light leading-relaxed text-white/80 sm:text-lg lg:text-xl"
          >
            {subtitle}
          </motion.p>

          {actions && actions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              {actions.map((action) => (
                <PageLink
                  key={action.label}
                  href={action.href}
                  className={
                    action.variant === "secondary"
                      ? "inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/40 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black"
                      : "group inline-flex items-center gap-3 rounded-full bg-[#FFE100] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
                  }
                >
                  {action.label}
                  {action.variant !== "secondary" && (
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  )}
                </PageLink>
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Subtle scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-6 z-10 flex items-center gap-3 sm:left-10 lg:left-24"
      >
        <span className="relative h-8 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-px bg-[#FFE100]"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/55">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
