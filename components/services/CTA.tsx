"use client";

import { motion } from "framer-motion";

interface ServicesCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  tagline?: string;
}

export default function ServicesCTA({
  eyebrow = "From Concept to Commercial Success",
  title = "What can we accomplish together?",
  description = "Whether you’re starting something new, developing an opportunity, transforming an existing business or seeking professional management, tell us what you’re working with. We’ll explore how ByRoice can help.",
  buttonLabel = "Discuss a Project",
  buttonHref = "#",
  tagline,
}: ServicesCTAProps) {
  return (
    <section id="cta" className="relative scroll-mt-28 lg:scroll-mt-32 px-6 py-24 sm:px-10 sm:py-32 lg:px-24 lg:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] px-6 py-16 text-center backdrop-blur-sm sm:px-12 sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[520px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/20 blur-[100px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/80">
              {eyebrow}
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {description.split("\n\n").map((paragraph) => (
              <p key={paragraph} className="mx-auto mt-5 max-w-2xl text-base text-white/60 sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.a
                href={buttonHref}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-black shadow-lg shadow-accent/10 transition-shadow hover:shadow-xl hover:shadow-accent/20 sm:w-auto"
              >
                {buttonLabel}
              </motion.a>
            </div>
            {tagline && (
              <p className="mt-10 text-sm font-semibold tracking-wide text-white/70">{tagline}</p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
