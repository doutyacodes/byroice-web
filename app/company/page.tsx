import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import ParallaxImage from "@/components/gcc/ParallaxImage";
import Ticker from "@/components/gcc/Ticker";
import FunctionsGrid from "@/components/gcc/FunctionsGrid";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import ContactForm from "@/components/company/ContactForm";
import {
  ACROSS_INDUSTRIES,
  COMPANY_DISCIPLINES,
  COMPANY_HERO,
  COMPANY_LEAD_STATEMENT,
  COMPANY_LEAD_SUPPORT,
  COMPANY_ORGANIZATION,
  COMPANY_PHILOSOPHIES,
  COMPANY_TICKER,
  EIGHTEEN_YEARS,
  FOUNDER_PROFILE,
  WHAT_BEGINS_HERE,
  WHY_BYROICE,
} from "@/lib/company";

export const metadata: Metadata = {
  title: "Company — ByRoice",
  description:
    "The company behind the companies. ByRoice is a venture architecture and 0→1 development firm building, transforming, and reviving businesses.",
};

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,5.5vw,5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.9rem,4.2vw,4rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function CompanyPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero (Black) */}
        <SolutionsSplitHero
          eyebrow={COMPANY_HERO.eyebrow}
          title={COMPANY_HERO.title}
          subtitle={COMPANY_HERO.subtitle}
          image={COMPANY_HERO.image}
          imageAlt={COMPANY_HERO.imageAlt}
          actions={COMPANY_HERO.actions}
        />

        {/* 2. Venture Architecture & Why ByRoice Exists (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>Venture Architecture</SectionLabel>
            </Reveal>
            <ScrollRevealText
              text={COMPANY_LEAD_STATEMENT}
              className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.7rem,3.6vw,3.2rem)]"
            />
            <Reveal delay={0.1} className="mt-10 max-w-3xl border-t border-white/15 pt-8">
              <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                {COMPANY_LEAD_SUPPORT}
              </p>
            </Reveal>

            <div className="mt-24 grid grid-cols-1 gap-12 border-t border-white/15 pt-16 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel>Rationale</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-white`}>{WHY_BYROICE.heading}</h2>
              </Reveal>

              <div className="space-y-6 lg:col-span-7">
                {WHY_BYROICE.paragraphs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.08}>
                    <p
                      className={`leading-relaxed ${
                        index === 1
                          ? "text-xl font-normal text-[#FFE100]"
                          : "text-base text-white/70 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Eighteen Years of Beginnings & Three Disciplines (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-6">
                <SectionLabel tone="dark">Heritage</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{EIGHTEEN_YEARS.heading}</h2>
                <div className="mt-8 space-y-5">
                  {EIGHTEEN_YEARS.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`leading-relaxed ${
                        index === 1
                          ? "text-lg font-semibold text-black"
                          : "text-base text-black/80 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.12} className="lg:col-span-6">
                <ParallaxImage
                  src={EIGHTEEN_YEARS.image}
                  alt={EIGHTEEN_YEARS.imageAlt}
                  className="h-[340px] rounded-2xl rounded-tr-[64px] sm:h-[440px] sm:rounded-tr-[80px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </Reveal>
            </div>

            <div className="mt-20 border-t border-black/15 pt-16">
              <Reveal>
                <SectionLabel tone="dark">What We Do</SectionLabel>
              </Reveal>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {COMPANY_DISCIPLINES.map((discipline, index) => (
                  <Reveal key={discipline.id} delay={index * 0.08} className="h-full">
                    <Link
                      href={discipline.href}
                      className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 transition-colors hover:bg-black/90 sm:p-10"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-6 text-2xl font-extralight uppercase tracking-[0.04em] text-white sm:text-3xl">
                          {discipline.title}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-white/75">
                          {discipline.description}
                        </p>
                      </div>

                      <div className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FFE100]">
                        <span>Explore {discipline.title}</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. How ByRoice Is Organised + Ticker (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal className="mb-14 lg:mb-18">
              <SectionLabel>Ecosystem</SectionLabel>
              <h2 className={`${H2} mt-6 max-w-4xl text-white`}>
                {COMPANY_ORGANIZATION.heading}
              </h2>
            </Reveal>

            <FunctionsGrid items={COMPANY_ORGANIZATION.units} columns={3} />
          </div>

          <div className="mt-20">
            <Ticker words={COMPANY_TICKER} />
          </div>
        </section>

        {/* 5. Operating Philosophy & Across Industries (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel tone="dark">Principles</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>Our operating philosophy</h2>
                </Reveal>

                <div className="mt-10 divide-y divide-black/15 border-y border-black/15">
                  {COMPANY_PHILOSOPHIES.map((principle, index) => (
                    <Reveal
                      key={principle}
                      delay={index * 0.04}
                      className="flex items-start gap-6 py-5"
                    >
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black font-mono text-xs font-bold text-[#FFE100]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-base leading-relaxed text-black/85 sm:text-lg">
                        {principle}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <Reveal delay={0.1}>
                  <div className="rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10">
                    <SectionLabel>Method</SectionLabel>
                    <h2 className="mt-5 font-extralight uppercase leading-[1.08] tracking-[0.03em] text-2xl text-white sm:text-3xl">
                      {ACROSS_INDUSTRIES.heading}
                    </h2>
                    <div className="mt-6 space-y-5 border-t border-white/15 pt-6">
                      {ACROSS_INDUSTRIES.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-[15px] leading-relaxed text-white/75 sm:text-base">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Founder — Kiran Roice (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel>{FOUNDER_PROFILE.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6 text-white`}>{FOUNDER_PROFILE.name}</h2>
              </Reveal>

              <div className="space-y-6 lg:col-span-7">
                {FOUNDER_PROFILE.paragraphs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.08}>
                    <p
                      className={`leading-relaxed ${
                        index === FOUNDER_PROFILE.paragraphs.length - 1
                          ? "text-xl font-light text-[#FFE100]"
                          : "text-base text-white/75 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. What Begins Here (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">Starting Points</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>{WHAT_BEGINS_HERE.heading}</h2>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-7">
                <div className="space-y-6">
                  {WHAT_BEGINS_HERE.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`leading-relaxed ${
                        index === 1
                          ? "text-xl font-semibold text-black sm:text-2xl"
                          : "text-lg text-black/80"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-10">
                  <Link
                    href={WHAT_BEGINS_HERE.ctaHref}
                    className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black/85"
                  >
                    <span>{WHAT_BEGINS_HERE.ctaLabel}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-sm font-bold text-black transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 8. Contact Form (#contact on Black) */}
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
