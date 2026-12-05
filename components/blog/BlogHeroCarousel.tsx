"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { formatBlogDate, type BlogPost } from "@/lib/blog";

const subscribeNothing = () => () => {};
const SLIDE_MS = 7000;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-bleed hero carousel for achievements, launches and news: a cross-fading
 * full image per slide with its title and a short description, autoplay with a
 * progress bar, arrows, swipe and keyboard support.
 */
export default function BlogHeroCarousel({ posts }: { posts: BlogPost[] }) {
  const prefersReduced = useReducedMotion();
  // Server markup assumes motion is allowed; honour the user setting only after hydration.
  const mounted = useSyncExternalStore(subscribeNothing, () => true, () => false);
  const reduceMotion = mounted && !!prefersReduced;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = posts.length;

  const go = useCallback((next: number) => setIndex((next + count) % count), [count]);

  const running = !reduceMotion && !paused && !hovering && count > 1;

  // Advance on a timer; changing `index` restarts it so the progress bar and the timer stay in step.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, index, count]);

  const post = posts[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured stories and achievements"
      className="relative isolate h-[calc(100svh-5rem)] min-h-[620px] w-full overflow-hidden bg-black"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      {/* Images: every slide stays mounted so the next one is already loaded */}
      {posts.map((p, i) => (
        <motion.div
          key={p.slug}
          aria-hidden={i !== index}
          initial={false}
          animate={{ opacity: i === index ? 1 : 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            className="absolute inset-0"
            animate={i === index && !reduceMotion ? { scale: [1.0, 1.08] } : { scale: 1 }}
            transition={{ duration: (SLIDE_MS + 1100) / 1000, ease: "linear" }}
          >
            <Image
              src={p.image}
              alt={p.imageAlt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      ))}

      {/* Scrims keep the type readable on any image */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />

      {/* Slide copy */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-32 sm:px-10 lg:px-24 lg:pb-36">
        <AnimatePresence mode="wait">
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
            aria-live={running ? "off" : "polite"}
          >
            <div className="flex flex-wrap items-center gap-4">
              <span className="rounded-full bg-accent px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black">
                {post.category}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">
                {formatBlogDate(post.date)}
              </span>
            </div>

            <h1 className="mt-6 font-extralight uppercase leading-[1.04] tracking-[0.02em] text-white text-[clamp(2rem,5vw,4.6rem)]">
              {post.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {post.excerpt}
            </p>

            <Link
              href={`/blog/${post.slug}`}
              className="group mt-9 inline-flex items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-white/90"
            >
              <span>Read the story</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls + progress */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-8 sm:px-10 lg:px-24">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-8">
          <div className="flex flex-1 gap-2 sm:gap-3" role="tablist" aria-label="Choose a story">
            {posts.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Story ${i + 1}: ${p.title}`}
                onClick={() => go(i)}
                className="group flex-1 pt-4 text-left"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/25">
                  {i < index && <span className="absolute inset-0 bg-white" />}
                  {i === index && (
                    <motion.span
                      key={`${index}-${running}`}
                      className="absolute inset-y-0 left-0 bg-accent"
                      initial={{ width: running ? "0%" : "100%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: running ? SLIDE_MS / 1000 : 0, ease: "linear" }}
                    />
                  )}
                </span>
                <span
                  className={`mt-3 hidden text-[10px] font-bold uppercase tracking-[0.16em] transition-colors md:block ${
                    i === index ? "text-white" : "text-white/45 group-hover:text-white/75"
                  }`}
                >
                  {p.category}
                </span>
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden font-mono text-xs tracking-[0.2em] text-white/70 sm:block">
              {pad(index + 1)} / {pad(count)}
            </span>
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-accent hover:text-accent"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous story"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-accent hover:bg-accent hover:text-black"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next story"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-accent hover:bg-accent hover:text-black"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
