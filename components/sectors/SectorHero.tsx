"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageLink from "@/components/PageLink";
import { ArrowRightIcon } from "@/components/services/icons";

interface SectorHeroProps {
  name: string;
  subtitle: string;
  paragraphs: string[];
}

export default function SectorHero({ name, subtitle, paragraphs }: SectorHeroProps) {
  return (
    <section className="px-6 pb-12 pt-16 sm:px-10 sm:pt-20 lg:px-24 lg:pb-16 lg:pt-28">
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center text-center"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#FFE100]/50" />
            <ol className="flex flex-wrap items-center justify-center gap-x-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE100]/80">
              <li>
                <Link
                  href="/services#sectors"
                  className="transition-colors hover:text-[#FFE100]"
                >
                  Sectors
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#FFE100]/40">
                /
              </li>
              <li aria-current="page">{name}</li>
            </ol>
            <span className="h-px w-8 bg-[#FFE100]/50" />
          </nav>

          <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
            {name}
          </h1>

          <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-[#FFE100]/90 sm:text-xl">
            {subtitle}
          </p>

          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <PageLink
              href="#cta"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFE100] px-8 py-4 text-base font-semibold text-black shadow-lg shadow-[#FFE100]/10 transition-shadow hover:shadow-xl hover:shadow-[#FFE100]/20 sm:w-auto"
            >
              Discuss a Project
            </PageLink>
            <PageLink
              href="#capabilities"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              Explore Our Capabilities
              <ArrowRightIcon className="h-4 w-4" />
            </PageLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
