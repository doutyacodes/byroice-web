"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BLOG_CATEGORIES, formatBlogDate, type BlogCategory, type BlogPost } from "@/lib/blog";

/** Category filter + card grid. Every card leads to its detail page. */
export default function BlogList({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState<BlogCategory | "All">("All");

  const categories = useMemo(
    () => BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c)),
    [posts],
  );
  const visible = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="group" aria-label="Filter stories by category">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
              active === c
                ? "border-black bg-black text-white"
                : "border-black/30 text-black/75 hover:border-black hover:text-black"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {visible.map((post, i) => (
            <motion.li
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 5) * 0.05 }}
              className="h-full"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] rounded-tr-[56px] bg-black text-white shadow-xl shadow-black/20 transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-accent px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                    {formatBlogDate(post.date)} · {post.readMinutes} min read
                  </p>
                  <h3 className="mt-4 text-xl font-light uppercase leading-snug tracking-[0.03em] text-white sm:text-[1.4rem]">
                    {post.title}
                  </h3>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/70">{post.excerpt}</p>
                  <span className="mt-7 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    Read more
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <p className="mt-12 text-black/70">No stories in this category yet.</p>
      )}
    </div>
  );
}
