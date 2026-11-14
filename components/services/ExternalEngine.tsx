"use client";

import { motion } from "framer-motion";

export default function ExternalEngine() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28 lg:px-24 lg:py-32 bg-white/[0.01]">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE100]/80">
              Your External Creation Engine
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your skunkworks on hire.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="space-y-5 lg:col-span-6 lg:col-start-7 lg:mt-10"
          >
            <p className="text-lg leading-relaxed text-white/70">
              Whether you have an established internal team, need additional capabilities or require an independent unit, ByRoice can work alongside your organisation or operate as your external strategy, innovation, R&amp;D and business development team.
            </p>
            <p className="text-lg leading-relaxed text-white/70">
              We bring together capabilities normally divided among strategy firms, research teams, design studios, product laboratories, engineering partners and venture builders. Where required, we also develop strategic partnerships, joint ventures and consortiums to pursue larger commercial opportunities.
            </p>
            <p className="text-lg leading-relaxed text-[#FFE100]/90 font-medium">
              The team changes with the mission. We can complement your existing teams, lead specific assignments or take responsibility for an entire mandate—from conceptualisation and feasibility to development, execution, launch and ongoing management.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
