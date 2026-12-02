import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import Ticker from "@/components/gcc/Ticker";
import ExpandList from "@/components/gcc/ExpandList";
import FunctionsGrid from "@/components/gcc/FunctionsGrid";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import PageLink from "@/components/PageLink";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { SECTOR_PAGES } from "@/lib/sectors";
import {
  SERVICES_CONTACT,
  SERVICES_HERO,
  SERVICES_OVERVIEW,
  SERVICES_PILLARS,
  SERVICES_SECTORS,
  SERVICES_STARTING_POINTS,
  SERVICES_TICKER,
  SERVICES_TRACKS,
  SERVICES_WAYS,
} from "@/lib/services";

export const metadata: Metadata = withSocial("/services", {
  title: "Services — ByRoice",
  description:
    "We build what comes next. From the first idea to the full management of a business, asset or project.",
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function ServicesPage() {
  const publishedSlugs = SECTOR_PAGES.map((sector) => sector.slug);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero */}
        <SolutionsSplitHero
          title={SERVICES_HERO.title}
          subtitle={SERVICES_HERO.subtitle}
          image={SERVICES_HERO.image}
          imageAlt={SERVICES_HERO.imageAlt}
          actions={SERVICES_HERO.actions}
        />

        {/* 2. Overview & Your External Creation Engine */}
        <SolutionsOverview label="Your skunkworks on hire" paragraphs={SERVICES_OVERVIEW} />

        {/* 3. How we can help (Create / Transform / Revive + Audit & Advisory) */}
        <section
          id="how-we-can-help"
          className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden lg:scroll-mt-28`}
        >
          <div className={`${SECTION} mx-auto max-w-[1600px] pb-16 pt-24 lg:pt-32`}>
            <div className="mb-14 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
              <Reveal>
                <SectionLabel tone="dark">Mandates</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>How we can help</h2>
              </Reveal>
              <Reveal delay={0.1} className="flex flex-wrap gap-3">
                <Link
                  href="/services/audit"
                  className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                >
                  Audit
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                <Link
                  href="/services/advisory"
                  className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                >
                  Advisory
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICES_TRACKS.map((track, index) => (
                <Reveal
                  key={track.id}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <div
                    id={track.id}
                    className="group flex h-full scroll-mt-28 flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:scroll-mt-36"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-6 font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white">
                        {track.title}
                      </h3>
                      <div className="mt-5 space-y-4 border-t border-white/15 pt-5">
                        {track.description.split("\n\n").map((paragraph) => (
                          <p key={paragraph} className="text-[15px] leading-relaxed text-white/70">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={track.href}
                      className="mt-8 inline-flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFE100] transition-colors hover:text-white"
                    >
                      <span>{track.ctaLabel}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Ticker
            words={SERVICES_TICKER}
            className="border-t border-black/15 py-8 text-black/80 text-[clamp(2rem,5vw,4.5rem)]"
          />
        </section>

        {/* 4. What we do — 6 Expandable Capability Pillars */}
        <section
          id="what-we-do"
          className={`${SECTION} scroll-mt-24 py-28 lg:scroll-mt-28 lg:py-40`}
        >
          <div className="mx-auto max-w-[1600px]">
            <Reveal className="mb-14 lg:mb-20">
              <SectionLabel>Capabilities</SectionLabel>
              <h2 className={`${H2} mt-6`}>What we do</h2>
            </Reveal>
            <ExpandList items={SERVICES_PILLARS} openOnHover={false} allowCollapse />
          </div>
        </section>

        {/* 5. Sectors we work across */}
        <section
          id="sectors"
          className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden lg:scroll-mt-28`}
        >
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <SectionLabel tone="dark">Industries &amp; Domains</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>Sectors we work across</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6 lg:self-end">
                <p className="text-lg leading-relaxed text-black/75">
                  ByRoice focuses its business development, commercialisation, transformation and management capabilities on selected industries where we can contribute specialist knowledge, practical execution and commercial understanding.
                </p>
              </Reveal>
            </div>

            <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {SERVICES_SECTORS.map((sector, index) => {
                const href = publishedSlugs.includes(sector.slug)
                  ? `/sectors/${sector.slug}`
                  : "#cta";
                return (
                  <li key={sector.slug} className="h-full">
                    <Reveal delay={(index % 2) * 0.08} className="h-full">
                      <div className="flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/15 sm:p-10">
                        <div>
                          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3 className="mt-5 font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                            {sector.title}
                          </h3>
                          <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                            {sector.scope}
                          </p>
                          <p className="mt-4 border-t border-white/15 pt-4 text-[15px] leading-relaxed text-white/60">
                            {sector.approach}
                          </p>
                        </div>

                        <div className="mt-8">
                          <PageLink
                            href={href}
                            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FFE100] transition-colors hover:text-white"
                          >
                            <span>{sector.cta}</span>
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                          </PageLink>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 6. Ways to work with ByRoice */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal className="mb-14 lg:mb-20">
              <SectionLabel>Engagement</SectionLabel>
              <h2 className={`${H2} mt-6`}>Ways to work with ByRoice</h2>
            </Reveal>
            <FunctionsGrid items={SERVICES_WAYS} columns={4} />
          </div>
        </section>

        {/* 7. You do not need to begin with an idea */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Reveal>
                  <SectionLabel tone="dark">{SERVICES_STARTING_POINTS.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>
                    {SERVICES_STARTING_POINTS.heading}
                  </h2>
                  <p className="mt-8 text-lg leading-relaxed text-black/75">
                    {SERVICES_STARTING_POINTS.intro}
                  </p>
                </Reveal>
                <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
                  <PageLink
                    href="#cta"
                    className="group inline-flex items-center gap-3 rounded-full bg-black py-2 pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                  >
                    Tell Us What You Have
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </PageLink>
                  <PageLink
                    href="#how-we-can-help"
                    className="inline-flex items-center gap-2 rounded-full border border-black/30 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-black transition-colors hover:bg-black hover:text-white"
                  >
                    Let Us Find What It Could Become
                  </PageLink>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-black/60">
                    {SERVICES_STARTING_POINTS.lead}
                  </p>
                  <ul className="mt-6 border-t border-black/15">
                    {SERVICES_STARTING_POINTS.items.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-5 border-b border-black/15 py-5"
                      >
                        <span className="font-mono text-xs font-bold tracking-[0.16em] text-black/45">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base leading-relaxed text-black/85 lg:text-lg">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Contact / CTA */}
        <div id="cta" className="scroll-mt-24 lg:scroll-mt-28">
          <SolutionsContactSection
            label={SERVICES_CONTACT.label}
            heading={SERVICES_CONTACT.heading}
            description={SERVICES_CONTACT.description}
            buttonLabel={SERVICES_CONTACT.button.label}
            buttonHref={SERVICES_CONTACT.button.href}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
