"use client";

import { motion } from "framer-motion";
import PageLink from "@/components/PageLink";
import { ArrowRightIcon } from "./icons";

interface Action {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

interface WhoShouldApproachProps {
  title?: string;
  /** Pass null to leave out the intro paragraph. */
  intro?: string | null;
  lead?: string;
  items?: string[];
  actions?: Action[];
}

const STARTING_POINTS = [
  "A problem worth solving or an opportunity worth exploring",
  "An ambition without a defined route",
  "An existing business seeking growth, transformation or professional management",
  "An underutilised property, commercial asset or infrastructure",
  "A technology, manufacturing capability or intellectual property with untapped potential",
  "Capital, expertise, distribution or market access that could support a new venture",
  "A dormant business, stalled project, heritage brand or product worth reviving"
];

const ACTIONS: Action[] = [
  { label: "Tell Us What You Have", href: "#cta", variant: "primary" },
  {
    label: "Let Us Find What It Could Become",
    href: "#how-we-can-help",
    variant: "secondary",
  },
];

const ACTION_STYLES: Record<Action["variant"], string> = {
  primary:
    "bg-[#FFE100] text-black shadow-lg shadow-[#FFE100]/10 transition-shadow hover:shadow-xl hover:shadow-[#FFE100]/20",
  secondary:
    "border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/10 hover:border-white/30",
};

export default function WhoShouldApproach({
  title = "You do not need to begin with an idea.",
  intro = "ByRoice works with entrepreneurs, established businesses, corporations, family offices, institutions and asset owners. Whether you’re starting something new, developing an existing opportunity or seeking to improve a business, we can help determine the way forward.",
  lead = "A ByRoice engagement can begin with:",
  items = STARTING_POINTS,
  actions = ACTIONS,
}: WhoShouldApproachProps) {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-24 lg:py-32 bg-white/[0.01]">
      <div className="mx-auto max-w-[900px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl mb-6">
            {title}
          </h2>
          {intro && (
            <p className="text-lg text-white/70 mb-12">
              {intro}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className={`rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 shadow-lg shadow-black/40 backdrop-blur-sm text-left ${intro ? "" : "mt-12"}`}
        >
          <p className="text-xl text-[#FFE100]/90 mb-8 font-medium">
            {lead}
          </p>
          <ul className="space-y-6">
            {items.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-start text-lg text-white/80"
              >
                <span className="mr-5 mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#FFE100]" />
                <span className="leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
          className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {actions.map((action) => (
            <PageLink
              key={action.label}
              href={action.href}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold sm:w-auto ${ACTION_STYLES[action.variant]}`}
            >
              {action.label}
              {action.variant === "secondary" && (
                <ArrowRightIcon className="h-4 w-4" />
              )}
            </PageLink>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
