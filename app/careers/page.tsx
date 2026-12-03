import type { Metadata } from "next";
import Link from "next/link";
import { withSocial } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import {
  CAREERS_CULTURE,
  CAREERS_HERO,
  CAREERS_INTEREST,
  CAREERS_INTRO,
  CAREERS_PATHWAYS,
  CAREERS_VALUES,
} from "@/lib/careers";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/careers", {
  title: "Careers — ByRoice",
  description:
    "Independent thinkers. Relentless builders. Explore career pathways, specialist collaboration, internships, and venture leadership at ByRoice.",
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const H2_COMPACT =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.75rem,3.4vw,3.1rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function CareersPage() {
  return (
    <div style={pageThemeStyle("careers")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero (Black) */}
        <SolutionsSplitHero
          title={CAREERS_HERO.title}
          subtitle={CAREERS_HERO.subtitle}
          image={CAREERS_HERO.image}
          imageAlt={CAREERS_HERO.imageAlt}
          actions={CAREERS_HERO.actions}
        />

        {/* 2. Overview & Working at ByRoice (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <ScrollRevealText
              text={CAREERS_INTRO.leadStatement}
              className="max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.65rem,3.4vw,3rem)]"
            />
            <Reveal delay={0.08}>
              <p className="mt-8 text-xl font-light text-accent sm:text-2xl">
                {CAREERS_INTRO.subStatement}
              </p>
            </Reveal>

            <div className="mt-20 border-t border-white/15 pt-16">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-5">
                  <SectionLabel>{CAREERS_INTRO.eyebrow}</SectionLabel>
                  <h2 className={`${H2_COMPACT} mt-6 text-white`}>{CAREERS_INTRO.heading}</h2>
                </Reveal>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-7 lg:gap-10">
                  {CAREERS_INTRO.paragraphs.map((paragraph, index) => (
                    <Reveal
                      key={paragraph}
                      delay={index * 0.06}
                      className="border-t border-white/15 pt-5"
                    >
                      <p className="text-base leading-relaxed text-white/75">{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Career Pathways — Warm Grey sculpted band */}
        <section
          id="pathways"
          className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden py-24 lg:scroll-mt-28 lg:py-32`}
        >
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{CAREERS_PATHWAYS.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{CAREERS_PATHWAYS.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {CAREERS_PATHWAYS.items.map((pathway, index) => {
                const isLastOdd =
                  index === CAREERS_PATHWAYS.items.length - 1 &&
                  CAREERS_PATHWAYS.items.length % 2 === 1;

                return (
                  <Reveal
                    key={pathway.number}
                    delay={Math.min(index * 0.05, 0.2)}
                    className={`h-full ${isLastOdd ? "lg:col-span-2" : ""}`}
                  >
                    <article className="flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10">
                      <div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                          {pathway.number}
                        </span>
                        <h3 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                          {pathway.title}
                        </h3>

                        <div
                          className={`mt-5 gap-5 border-t border-white/15 pt-5 ${
                            isLastOdd ? "grid grid-cols-1 md:grid-cols-2" : "space-y-4"
                          }`}
                        >
                          {pathway.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="text-[15px] leading-relaxed text-white/75 sm:text-base"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        {pathway.bullets && pathway.bullets.length > 0 && (
                          <div className="mt-7 border-t border-white/15 pt-5">
                            {pathway.bulletsLabel && (
                              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                                {pathway.bulletsLabel}
                              </p>
                            )}
                            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                              {pathway.bullets.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {pathway.closing && (
                          <p className="mt-6 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/65">
                            {pathway.closing}
                          </p>
                        )}
                      </div>

                      {pathway.link && (
                        <div className="mt-8 border-t border-white/15 pt-5">
                          <Link
                            href={pathway.link.href}
                            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-accent transition-colors hover:text-white"
                          >
                            <span>{pathway.link.label}</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                              →
                            </span>
                          </Link>
                        </div>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. What We Value (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionLabel>{CAREERS_VALUES.eyebrow}</SectionLabel>
              <h2 className={`${H2_COMPACT} mt-6 text-white`}>{CAREERS_VALUES.heading}</h2>
              <p className="mt-6 text-base leading-relaxed text-white/75 lg:text-lg">
                {CAREERS_VALUES.intro}
              </p>
              <p className="mt-6 border-t border-white/15 pt-6 text-base leading-relaxed text-white/85">
                {CAREERS_VALUES.closing}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {CAREERS_VALUES.listLabel}
              </p>
              <ul className="mt-6 grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
                {CAREERS_VALUES.items.map((item, index) => (
                  <li
                    key={item}
                    className="flex flex-col justify-between gap-6 border-b border-r border-white/10 p-6 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="font-mono text-xs font-bold tracking-[0.18em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base leading-snug text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 5. Our Work Culture (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{CAREERS_CULTURE.eyebrow}</SectionLabel>
                <h2 className={`${H2_COMPACT} mt-6 text-black`}>{CAREERS_CULTURE.heading}</h2>
              </Reveal>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                {CAREERS_CULTURE.paragraphs.map((paragraph, index) => (
                  <Reveal
                    key={paragraph}
                    delay={index * 0.06}
                    className={`border-t pt-5 ${
                      index === CAREERS_CULTURE.paragraphs.length - 1
                        ? "border-black font-medium text-black"
                        : "border-black/20 text-black/80"
                    }`}
                  >
                    <p className="text-base leading-relaxed">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Expressions of Interest (Black closing band) */}
        <section
          id="expressions-of-interest"
          className="relative scroll-mt-24 overflow-hidden border-t border-white/10 px-6 py-28 sm:px-10 lg:scroll-mt-28 lg:px-24 lg:py-36"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-extrabold uppercase leading-none tracking-tight text-transparent text-[clamp(7rem,18vw,16rem)] [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
          >
            BYROICE
          </span>

          <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionLabel>{CAREERS_INTEREST.eyebrow}</SectionLabel>
              <h2 className={`${H2_COMPACT} mt-6 text-white`}>{CAREERS_INTEREST.heading}</h2>
              <div className="mt-6 space-y-4">
                {CAREERS_INTEREST.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-white/75 lg:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-8 border-t border-white/15 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                {CAREERS_INTEREST.location.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[32px] rounded-tl-[16px] bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] p-8 text-black sm:rounded-[48px] sm:rounded-tl-[16px] sm:p-12 lg:p-14">
                <div className="divide-y divide-black/15">
                  {CAREERS_INTEREST.channels.map((channel) => (
                    <div key={channel.label} className="py-5 first:pt-0 last:pb-0">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-black/65">
                        {channel.label}
                      </p>
                      <a
                        href={`mailto:${channel.email}`}
                        className="mt-2 inline-block font-light text-2xl text-black underline-offset-4 transition-opacity hover:underline sm:text-3xl"
                      >
                        {channel.email}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="mt-10 border-t border-black/15 pt-8">
                  <a
                    href={CAREERS_INTEREST.ctaHref}
                    className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[13px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                  >
                    <span>{CAREERS_INTEREST.ctaLabel}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
