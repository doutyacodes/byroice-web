"use client";

import { motion } from "framer-motion";
import { LightbulbIcon, TransformIcon, PhoenixIcon } from "./icons";
import type { ComponentType, SVGProps } from "react";

interface Track {
  /** Anchor the navbar's Services menu links to (e.g. /services#create). */
  id: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const TRACKS: Track[] = [
  {
    id: "create",
    title: "Create something that does not yet exist.",
    description:
      "Develop a new business, product, service, technology, brand, commercial asset or project from concept to launch.\n\nYou don’t need to arrive with a fully formed idea. We can begin with an opportunity, problem, capability, asset or ambition—and determine what should be developed and how to make it commercially viable.",
    icon: LightbulbIcon,
  },
  {
    id: "transform",
    title: "Take an existing business further.",
    description:
      "Help an established business or asset improve performance, enter new markets, develop new revenue streams, expand operations or adopt a different commercial model.\n\nWe can work alongside existing teams, lead specific transformation initiatives or undertake broader commercial and operational management responsibilities.",
    icon: TransformIcon,
  },
  {
    id: "revive",
    title: "Bring something valuable back.",
    description:
      "Investigate, reposition and revive dormant businesses, heritage brands, discontinued products, neglected assets, stalled projects or intellectual property.\n\nWe identify what remains commercially valuable and develop a viable path to restoration, relaunch or renewed commercial use—including execution and management where required.",
    icon: PhoenixIcon,
  },
];

function TrackCard({ track, index }: { track: Track; index: number }) {
  const Icon = track.icon;
  return (
    <motion.div
      id={track.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      className="group relative flex scroll-mt-28 flex-col overflow-hidden rounded-3xl lg:scroll-mt-36 border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-[#FFE100]/35 hover:shadow-2xl hover:shadow-[#FFE100]/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FFE100]/10 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
      />

      <div>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FFE100]/25 bg-[#FFE100]/5 text-[#FFE100]">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold text-white">{track.title}</h3>
      </div>

      <div className="mt-5 flex-1">
        <p className="leading-relaxed text-white/60 text-[15px] whitespace-pre-line">
          {track.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function OurServices() {
  return (
    <section
      id="how-we-can-help"
      className="scroll-mt-28 px-6 py-24 sm:px-10 sm:py-28 lg:scroll-mt-32 lg:px-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          How we can help
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRACKS.map((track, index) => (
            <TrackCard key={track.title} track={track} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
