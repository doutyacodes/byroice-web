"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";
import {
  SearchCheck,
  Map,
  FlaskConical,
  Building2,
  TrendingUp,
  Settings2,
} from "lucide-react";

export interface Pillar {
  title: string;
  /** Separate paragraphs with a blank line ("\n\n"). */
  description: string;
  /** Lead-in line shown above the bullets. */
  bulletsLabel?: string;
  bullets: string[];
  /** Separate paragraphs with a blank line ("\n\n"). */
  closing?: string;
  link?: { label: string; href: string };
  /** Without an icon, the card's number takes the icon's place. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}

const PILLARS: Pillar[] = [
  {
    title: "Opportunity Discovery & Feasibility",
    description:
      "We identify opportunities, assess commercial potential and determine what is worth developing, improving or transforming.",
    bullets: [
      "Opportunity identification and market research",
      "Asset, business and product assessment",
      "Technical, commercial and financial feasibility",
      "Concept validation and risk assessment",
    ],
    icon: SearchCheck,
  },
  {
    title: "Strategy & Business Architecture",
    description:
      "We develop the strategies, business models and operating structures needed to establish, expand or transform businesses.",
    bullets: [
      "Business models, strategy and financial planning",
      "Organisational and operational architecture",
      "Product, brand and market positioning",
      "Growth, expansion and transformation strategies",
    ],
    icon: Map,
  },
  {
    title: "Design, R&D & Development",
    description:
      "We turn ideas and opportunities into tangible products, services, systems and commercially viable solutions.",
    bullets: [
      "Product, service and experience design",
      "Research, engineering and prototyping",
      "Software, AI and technology development",
      "Brand identity, packaging and product development",
    ],
    icon: FlaskConical,
  },
  {
    title: "Business & Project Establishment",
    description:
      "We coordinate the resources, specialists and execution required to turn approved concepts into operating businesses and commercial projects.",
    bullets: [
      "Business establishment and launch",
      "Project development and execution coordination",
      "Partner, vendor and consortium development",
      "Team building and operational readiness",
    ],
    icon: Building2,
  },
  {
    title: "Commercialisation & Transformation",
    description:
      "We develop new revenue opportunities, expand existing businesses and improve the commercial performance of businesses and assets.",
    bullets: [
      "Market entry, sales and distribution development",
      "Revenue generation and business expansion",
      "Asset commercialisation and repositioning",
      "Business restructuring, turnaround and revival",
    ],
    icon: TrendingUp,
  },
  {
    title: "Operations & Business Management",
    description:
      "We undertake defined management responsibilities, working alongside existing teams or managing agreed business functions and operations.",
    bullets: [
      "Full or partial business management",
      "Commercial and asset management",
      "Operational systems, procurement and vendor oversight",
      "Performance improvement and ongoing management",
    ],
    icon: Settings2,
  },
];

export function PillarCard({ item, index }: { item: Pillar; index: number }) {
  const Icon = item.icon;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.1 }}
      className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/35 hover:shadow-2xl hover:shadow-accent/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/10 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
      />

      {Icon ? (
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/5 text-accent">
            <Icon className="h-6 w-6" />
          </div>
          <span className="font-mono text-sm font-semibold tracking-widest text-accent/60">
            {number}
          </span>
        </div>
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/5 font-mono text-sm font-semibold tracking-wider text-accent">
          {number}
        </div>
      )}

      <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
      {item.description.split("\n\n").map((paragraph) => (
        <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-white/70">
          {paragraph}
        </p>
      ))}

      <div className="mt-6 flex-1">
        {item.bullets.length > 0 && (
          <>
            {item.bulletsLabel && (
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-accent/85">
                {item.bulletsLabel}
              </p>
            )}
            <ul className="space-y-3">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start text-sm text-white/65">
                  <span className="mr-3 mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        {item.closing &&
          item.closing.split("\n\n").map((paragraph) => (
            <p
              key={paragraph}
              className={`text-[15px] leading-relaxed text-white/70 ${item.bullets.length > 0 ? "mt-6" : "mt-3"}`}
            >
              {paragraph}
            </p>
          ))}
        {item.link && (
          <Link
            href={item.link.href}
            className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-accent transition-colors hover:text-white"
          >
            {item.link.label}
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}

export default function ExpertiseGrid() {
  return (
    <section
      id="what-we-do"
      className="scroll-mt-28 px-6 py-24 sm:px-10 sm:py-28 lg:scroll-mt-32 lg:px-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            What we do
          </h2>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {PILLARS.map((item, index) => (
            <li key={item.title} className="flex">
              <PillarCard item={item} index={index} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
