"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageLink from "@/components/PageLink";
import type { SectorFeatureBlock } from "@/lib/sectors";
import { cardGrid } from "./cardGrid";

interface FeatureSectionProps {
  block: SectorFeatureBlock;
  /** Faint background, used to alternate neighbouring sections. */
  tinted?: boolean;
}

const CTA_BUTTON =
  "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 py-4 text-base font-semibold text-black shadow-lg shadow-accent/10 transition-shadow hover:shadow-xl hover:shadow-accent/20 sm:w-auto sm:px-8";

export default function FeatureSection({ block, tinted = false }: FeatureSectionProps) {
  const grid = cardGrid(block.items.length);
  const intro = block.intro ?? [];
  const lead = intro.slice(0, -1);
  const bridge = intro.at(-1);

  return (
    <section
      className={`px-6 py-24 sm:px-10 sm:py-28 lg:px-24 lg:py-32 ${tinted ? "bg-white/[0.01]" : ""}`}
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={intro.length ? "lg:col-span-5" : "lg:col-span-12"}
          >
            {block.eyebrow && (
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/80">
                {block.eyebrow}
              </span>
            )}
            <h2
              className={`text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl ${block.eyebrow ? "mt-4" : ""}`}
            >
              {block.heading}
            </h2>
          </motion.div>

          {intro.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="space-y-5 lg:col-span-6 lg:col-start-7 lg:mt-10"
            >
              {lead.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-white/70">
                  {paragraph}
                </p>
              ))}
              {bridge && (
                <p className="text-lg font-medium leading-relaxed text-accent/90">
                  {bridge}
                </p>
              )}
            </motion.div>
          )}
        </div>

        {block.bullets && block.bullets.length > 0 && (
          <div className="mt-12">
            {block.bulletsLabel && (
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-accent/85">
                {block.bulletsLabel}
              </p>
            )}
            <ul className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
              {block.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/80">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className={`mt-14 grid grid-cols-1 gap-6 ${grid.list} ${block.items.length === 0 ? "hidden" : ""}`}>
          {block.items.map((item, index) => {
            const [first, ...rest] = item.description.split("\n\n");
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.1 }}
                className={`${grid.item(index)} group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/35 hover:shadow-2xl hover:shadow-accent/5 sm:p-10`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/10 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
                />

                {block.numbered && (
                  <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/5 font-mono text-sm font-semibold tracking-wider text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                )}

                <h3 className="relative text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                {item.tagline && (
                  <p className="relative mt-3 text-[17px] font-medium leading-relaxed text-accent/90">
                    {item.tagline}
                  </p>
                )}
                <p className="relative mt-4 text-[15px] leading-relaxed text-white/75 sm:text-base">
                  {first}
                </p>
                {rest.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="relative mt-4 text-[15px] leading-relaxed text-white/60 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {item.bullets && item.bullets.length > 0 && (
                  <div className="relative mt-6">
                    {item.bulletsLabel && (
                      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-accent/85">
                        {item.bulletsLabel}
                      </p>
                    )}
                    <ul className="space-y-2.5">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-sm text-white/70">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.closing &&
                  item.closing.split("\n\n").map((paragraph) => (
                    <p
                      key={paragraph}
                      className="relative mt-5 text-[15px] leading-relaxed text-white/60 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                {item.link && (
                  <Link
                    href={item.link.href}
                    className="relative mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-accent transition-colors hover:text-white"
                  >
                    {item.link.label}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                {item.href && (
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-accent after:absolute after:inset-0 after:z-10 after:content-['']"
                  >
                    Explore <span aria-hidden="true">→</span>
                  </Link>
                )}
              </motion.li>
            );
          })}
        </ul>

        {block.link && (
          <div className="mt-10">
            <Link
              href={block.link.href}
              className="group inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white"
            >
              {block.link.label}
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                →
              </span>
            </Link>
          </div>
        )}

        {block.closing ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 flex flex-col items-start gap-6 rounded-3xl border border-accent/20 bg-accent/[0.04] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
          >
            <p className="max-w-3xl text-lg leading-relaxed text-white/85">
              {block.closing}
            </p>
            {block.ctaLabel && (
              <PageLink href="#cta" className={CTA_BUTTON}>
                {block.ctaLabel}
              </PageLink>
            )}
          </motion.div>
        ) : (
          // Without a closing line, a panel would hold nothing but the button.
          block.ctaLabel && (
            <div className="mt-12 flex justify-center">
              <PageLink href="#cta" className={CTA_BUTTON}>
                {block.ctaLabel}
              </PageLink>
            </div>
          )
        )}
      </div>
    </section>
  );
}
