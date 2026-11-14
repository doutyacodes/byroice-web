"use client";

import { motion } from "framer-motion";
import PageLink from "@/components/PageLink";
import type { SectorFeatureBlock } from "@/lib/sectors";
import { cardGrid } from "./cardGrid";

interface FeatureSectionProps {
  block: SectorFeatureBlock;
  /** Faint background, used to alternate neighbouring sections. */
  tinted?: boolean;
}

const CTA_BUTTON =
  "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFE100] px-5 py-4 text-base font-semibold text-black shadow-lg shadow-[#FFE100]/10 transition-shadow hover:shadow-xl hover:shadow-[#FFE100]/20 sm:w-auto sm:px-8";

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
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE100]/80">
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
                <p className="text-lg font-medium leading-relaxed text-[#FFE100]/90">
                  {bridge}
                </p>
              )}
            </motion.div>
          )}
        </div>

        <ul className={`mt-14 grid grid-cols-1 gap-6 ${grid.list}`}>
          {block.items.map((item, index) => {
            const [first, ...rest] = item.description.split("\n\n");
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.1 }}
                className={`${grid.item(index)} group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-[#FFE100]/35 hover:shadow-2xl hover:shadow-[#FFE100]/5 sm:p-10`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FFE100]/10 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
                />

                {block.numbered && (
                  <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFE100]/25 bg-[#FFE100]/5 font-mono text-sm font-semibold tracking-wider text-[#FFE100]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                )}

                <h3 className="relative text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                {item.tagline && (
                  <p className="relative mt-3 text-[17px] font-medium leading-relaxed text-[#FFE100]/90">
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
              </motion.li>
            );
          })}
        </ul>

        {block.closing ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-8 flex flex-col items-start gap-6 rounded-3xl border border-[#FFE100]/20 bg-[#FFE100]/[0.04] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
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
