"use client";

import PageLink from "@/components/PageLink";
import { motion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";
import {
  Hotel,
  UtensilsCrossed,
  BrainCircuit,
  Trophy,
  Gem,
  MapPinned,
} from "lucide-react";
import { ArrowRightIcon } from "./icons";

interface Sector {
  title: string;
  scope: string;
  approach: string;
  cta: string;
  /**
   * Matches the sector's entry in lib/sectors.ts. Until that entry exists,
   * the CTA scrolls to the enquiry section instead of opening a sector page.
   */
  slug: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const SECTORS: Sector[] = [
  {
    title: "Real Estate & Hospitality",
    scope:
      "Commercial properties, shopping malls, hotels, resorts and underutilised assets.",
    approach:
      "From feasibility and project development to leasing, tenanting, commercial repositioning, asset transformation and ongoing management.",
    cta: "Explore Real Estate & Hospitality",
    slug: "real-estate-hospitality",
    icon: Hotel,
  },
  {
    title: "Food & Beverage",
    scope:
      "Restaurants, cafés, quick-service restaurants (QSRs), scalable food chains, beverages and packaged food businesses.",
    approach:
      "From opportunity discovery and restaurant establishment to franchise-ready operating systems, product development, supply chains, distribution and business management.",
    cta: "Explore Food & Beverage",
    slug: "food-beverage",
    icon: UtensilsCrossed,
  },
  {
    title: "Software & AI",
    scope:
      "Software products, digital platforms, artificial intelligence applications and business automation.",
    approach:
      "From product conceptualisation and technical feasibility to software development, MVPs, market entry, commercialisation and expansion.",
    cta: "Explore Software & AI",
    slug: "software-ai",
    icon: BrainCircuit,
  },
  {
    title: "Sports, Media & Entertainment",
    scope:
      "Sports properties, competitions, tournaments, corporate events and organised event businesses.",
    approach:
      "From concept development and event planning to execution, sponsorship development, commercial rights, licensing and property management.",
    cta: "Explore Sports, Media & Entertainment",
    slug: "sports-events",
    icon: Trophy,
  },
  {
    title: "Luxury Goods",
    scope:
      "Selected premium and luxury product categories, including watches, footwear, clothing, premium appliances, mechanical art and collectible objects.",
    approach:
      "From product conceptualisation and design to prototyping, manufacturing partnerships, brand development, launch and commercialisation.",
    cta: "Explore Luxury Goods",
    slug: "luxury-goods",
    icon: Gem,
  },
  {
    title: "Tourism",
    scope:
      "Tourism destinations, attractions, visitor experiences and tourism businesses.",
    approach:
      "From destination research and development to activation, visitor experience design, tourism assessments, commercialisation, transformation and ongoing management.",
    cta: "Explore Tourism",
    slug: "tourism",
    icon: MapPinned,
  },
];

function SectorRow({
  sector,
  index,
  href,
}: {
  sector: Sector;
  index: number;
  href: string;
}) {
  const Icon = sector.icon;

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/35 hover:shadow-2xl hover:shadow-accent/5 sm:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-accent/10 opacity-30 blur-3xl transition-opacity duration-300 group-hover:opacity-70"
      />

      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex items-start gap-5 lg:col-span-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/5 text-accent">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white">
              {sector.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/60">
              {sector.scope}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
          <p className="text-[15px] leading-relaxed text-white/75 sm:text-base">
            {sector.approach}
          </p>
          <PageLink
            href={href}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent/40 hover:bg-accent/10 hover:text-accent sm:whitespace-nowrap"
          >
            {sector.cta}
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </PageLink>
        </div>
      </div>
    </motion.li>
  );
}

export default function Sectors({
  publishedSlugs = [],
}: {
  /** Slugs that have a page at /sectors/[slug]. */
  publishedSlugs?: string[];
}) {
  return (
    <section
      id="sectors"
      className="scroll-mt-28 px-6 py-24 sm:px-10 sm:py-28 lg:scroll-mt-32 lg:px-24 lg:py-32 bg-white/[0.01]"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Sectors we work across
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            ByRoice focuses its business development, commercialisation, transformation and management capabilities on selected industries where we can contribute specialist knowledge, practical execution and commercial understanding.
          </p>
        </motion.div>

        <ul className="mt-16 flex flex-col gap-5">
          {SECTORS.map((sector, index) => (
            <SectorRow
              key={sector.title}
              sector={sector}
              index={index}
              href={
                publishedSlugs.includes(sector.slug)
                  ? `/sectors/${sector.slug}`
                  : "#cta"
              }
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
