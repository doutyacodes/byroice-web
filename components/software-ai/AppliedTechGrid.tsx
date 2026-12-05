"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { AppliedTechDomain } from "@/lib/softwareAi";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Application-specific grid listing each
 * domain's capabilities and application list.
 */
export default function AppliedTechGrid({ domains }: { domains: AppliedTechDomain[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {domains.map((domain, index) => (
        <motion.li
          key={domain.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.08 }}
          className="flex flex-col justify-between overflow-hidden rounded-[24px] rounded-tr-[56px] border border-black/15 bg-black p-7 text-white shadow-xl shadow-black/20 sm:p-9"
        >
          <div>
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                {pad(index + 1)}
              </span>
              <h3 className="font-light uppercase leading-tight tracking-[0.04em] text-xl text-white sm:text-2xl">
                {domain.title}
              </h3>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-white/70">
              {domain.description}
            </p>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-accent/85">
              Applications include:
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {domain.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          {(domain.note || domain.inactiveLinkLabel) && (
            <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              {domain.note && (
                <p className="text-xs leading-relaxed text-white/60 sm:max-w-sm">
                  {domain.note}
                </p>
              )}
              {domain.inactiveLinkLabel && (
                <Link
                  href="/research/frameworks"
                  className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/25 bg-white/[0.03] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{domain.inactiveLinkLabel}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              )}
            </div>
          )}
        </motion.li>
      ))}
    </ul>
  );
}
