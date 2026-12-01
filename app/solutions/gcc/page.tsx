import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import GccHero from "@/components/gcc/GccHero";
import Ticker from "@/components/gcc/Ticker";
import ParallaxImage from "@/components/gcc/ParallaxImage";
import CapabilitiesShowcase from "@/components/gcc/CapabilitiesShowcase";
import FunctionsGrid from "@/components/gcc/FunctionsGrid";
import EngagementModels from "@/components/gcc/EngagementModels";
import ApproachSteps from "@/components/gcc/ApproachSteps";
import LocationsMap from "@/components/gcc/LocationsMap";
import ExpandList from "@/components/gcc/ExpandList";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import {
  GCC_APPROACH,
  GCC_CAPABILITIES,
  GCC_CONTACT,
  GCC_CULTURE,
  GCC_ENGAGEMENT,
  GCC_FUNCTIONS,
  GCC_HERO,
  GCC_INDIA,
  GCC_INTEGRATED,
  GCC_LOCATIONS,
  GCC_LOCATIONS_TEXT,
  GCC_OVERVIEW,
  GCC_PRIVATE_EQUITY,
} from "@/lib/gcc";

export const metadata: Metadata = {
  title: "GCC Solutions — ByRoice",
  description: GCC_HERO.subtitle,
};

// Shared type styles: large thin capitals, in the spirit of the reference site.
const H2 =
  // The 2.1rem floor keeps long words inside a 375px phone.
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
// For headings in a half-width column, where long words need a smaller size.
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS = "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function GccSolutionsPage() {
  const [statement, ...overview] = GCC_OVERVIEW;
  const [peLead, ...peRest] = GCC_PRIVATE_EQUITY.paragraphs;

  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <GccHero
          title={GCC_HERO.title}
          subtitle={GCC_HERO.subtitle}
          image={GCC_HERO.image}
          video={GCC_HERO.video}
        />

        {/* Overview */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>Overview</SectionLabel>
            </Reveal>
            <ScrollRevealText
              text={statement}
              className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.75rem,3.8vw,3.4rem)]"
            />
            <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 lg:mt-28 lg:gap-14">
              {overview.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.1} className="border-t border-white/15 pt-6">
                  <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* India as a Global Capability Destination */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] pb-16 pt-24 lg:pt-32`}>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <Reveal>
                  <SectionLabel tone="dark">India</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>{GCC_INDIA.heading}</h2>
                </Reveal>
                <div className="mt-12 space-y-6">
                  {GCC_INDIA.paragraphs.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.06}>
                      <p
                        className={`text-lg leading-relaxed ${
                          index === GCC_INDIA.paragraphs.length - 1 ? "font-medium text-black" : "text-black/75"
                        }`}
                      >
                        {paragraph}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6">
                <ParallaxImage
                  src={GCC_INDIA.image}
                  alt="Professionals collaborating in an office"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tr-[90px] lg:aspect-[5/6]"
                />
              </div>
            </div>
          </div>
          <Ticker
            words={GCC_INDIA.ticker}
            className="border-t border-black/15 py-8 text-black/80 text-[clamp(2rem,5vw,4.5rem)]"
          />
        </section>

        {/* Cultural Integration & Organisational Alignment */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel>Culture</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6`}>{GCC_CULTURE.heading}</h2>
                </Reveal>
                <div className="mt-12 space-y-6">
                  {GCC_CULTURE.intro.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.08}>
                      <p className="text-lg leading-relaxed text-white/75">{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
              <Reveal delay={0.1} className="lg:col-span-5 lg:pt-24">
                <ParallaxImage
                  src={GCC_CULTURE.image}
                  alt="Colleagues working together around a table"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tr-[90px]"
                />
              </Reveal>
            </div>

            {/* The three challenges */}
            <Reveal className="mt-20 lg:mt-28">
              <p className="mb-8 text-lg text-white/75">{GCC_CULTURE.challengesLead}</p>
              <FunctionsGrid items={GCC_CULTURE.challenges} columns={3} />
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-20 lg:gap-14">
              <Reveal className="border-t border-white/15 pt-6">
                <p className="text-base leading-relaxed text-white/75 lg:text-lg">{GCC_CULTURE.objective}</p>
              </Reveal>
              <Reveal delay={0.1} className="border-t border-[#FFE100]/50 pt-6">
                <p className="font-extralight leading-snug text-white text-[clamp(1.4rem,2.4vw,2.1rem)]">
                  {GCC_CULTURE.principle}
                </p>
              </Reveal>
            </div>

            <div className="mt-24 lg:mt-32">
              <ExpandList items={GCC_CULTURE.capabilities} />
            </div>

            <Reveal className="mt-14 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-3xl text-base leading-relaxed text-white/70 lg:text-lg">{GCC_CULTURE.closing}</p>
              {/* No CDS page yet: shown, but not clickable. */}
              <span className="inline-flex shrink-0 cursor-default items-center self-start rounded-full border border-white/15 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-white/35 lg:self-auto">
                {GCC_CULTURE.link.label}
              </span>
            </Reveal>
          </div>
        </section>

        {/* Our Capabilities */}
        <section className={`${SECTION} border-t border-white/10 py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal className="mb-16 lg:mb-24">
              <SectionLabel>What we do</SectionLabel>
              <h2 className={`${H2} mt-6`}>Our Capabilities</h2>
            </Reveal>
            <CapabilitiesShowcase items={GCC_CAPABILITIES} />
          </div>
        </section>

        {/* Business Functions */}
        <section className={`${SECTION} pb-28 lg:pb-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>Functions</SectionLabel>
                <h2 className={`${H2} mt-6`}>Business Functions</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/70">{GCC_FUNCTIONS.intro}</p>
              </Reveal>
            </div>
            <FunctionsGrid items={GCC_FUNCTIONS.items} />
            <Reveal className="mt-12">
              <p className="max-w-3xl text-base leading-relaxed text-white/70 lg:text-lg">{GCC_FUNCTIONS.closing}</p>
            </Reveal>
          </div>
        </section>

        {/* Engagement Models */}
        <section className={`${WARM} ${WARM_CORNERS}`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel tone="dark">How we engage</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>Engagement Models</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-black/75">{GCC_ENGAGEMENT.intro}</p>
              </Reveal>
            </div>
            <EngagementModels models={GCC_ENGAGEMENT.models} />
            <p className="mt-16 border-t border-black/15 pt-8 text-base leading-relaxed text-black/70 lg:mt-24">
              {GCC_ENGAGEMENT.closing}
            </p>
          </div>
        </section>

        {/* GCCs for Private Equity & Portfolio Companies */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>Private Capital</SectionLabel>
              <h2 className={`${H2} mt-6 max-w-5xl`}>{GCC_PRIVATE_EQUITY.heading}</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-14 lg:mt-20">
              <ParallaxImage
                src={GCC_PRIVATE_EQUITY.image}
                alt="London financial district skyline"
                className="aspect-[16/10] rounded-[28px] rounded-tr-[100px] sm:aspect-[21/9]"
              />
            </Reveal>
            <Reveal className="mt-14 lg:mt-20">
              <p className="max-w-5xl font-extralight leading-snug text-white text-[clamp(1.4rem,2.6vw,2.3rem)]">
                {peLead}
              </p>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              {peRest.map((paragraph, index) => (
                <Reveal key={paragraph} delay={(index % 2) * 0.1} className="border-t border-white/15 pt-6">
                  <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-14">
              <Link
                href={GCC_PRIVATE_EQUITY.link.href}
                className="group inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white"
              >
                {GCC_PRIVATE_EQUITY.link.label}
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Our Approach */}
        <section className={`${WARM} ${WARM_CORNERS}`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-16 lg:mb-24">
              <SectionLabel tone="dark">Process</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>Our Approach</h2>
            </Reveal>
            <ApproachSteps steps={GCC_APPROACH.steps} />
            <Reveal className="mt-16 lg:mt-24">
              <p className="border-t border-black/15 pt-8 font-extralight leading-snug text-black text-[clamp(1.4rem,2.4vw,2.1rem)]">
                {GCC_APPROACH.closing}
              </p>
            </Reveal>
          </div>
        </section>

        {/* GCC Locations in India */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>Locations</SectionLabel>
                <h2 className={`${H2} mt-6`}>GCC Locations in India</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/75">{GCC_LOCATIONS_TEXT.intro}</p>
                <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.2em] text-white/50">
                  {GCC_LOCATIONS_TEXT.listLead}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <LocationsMap locations={GCC_LOCATIONS} />
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              {GCC_LOCATIONS_TEXT.closing.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.1} className="border-t border-white/15 pt-6">
                  <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Integrated Capabilities */}
        <section className={`${SECTION} border-t border-white/10 py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>Across ByRoice</SectionLabel>
                <h2 className={`${H2} mt-6`}>{GCC_INTEGRATED.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/70">{GCC_INTEGRATED.intro}</p>
              </Reveal>
            </div>
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {GCC_INTEGRATED.items.map((item, index) => {
                const body = (
                  <>
                    <span className="text-[12px] font-bold tracking-[0.2em] text-[#FFE100]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-14 block font-light uppercase leading-tight tracking-[0.04em] text-xl text-white">
                      {item.title}
                    </span>
                    <span className="mt-4 block text-[15px] leading-relaxed text-white/60">{item.description}</span>
                  </>
                );
                return (
                  <li key={item.title} className="h-full">
                    <Reveal delay={index * 0.08} className="h-full">
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="group relative flex h-full flex-col rounded-[24px] border border-white/10 p-8 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.04]"
                        >
                          {body}
                          <span className="mt-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                            →
                          </span>
                        </Link>
                      ) : (
                        // No page yet: shown, but not clickable.
                        <div className="flex h-full flex-col rounded-[24px] border border-white/10 p-8">{body}</div>
                      )}
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section className={`${WARM} rounded-tr-[64px] sm:rounded-tr-[100px]`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-36`}>
            <Reveal>
              <SectionLabel tone="dark">{GCC_CONTACT.label}</SectionLabel>
              <p className="mt-8 max-w-5xl font-extralight leading-[1.15] text-black text-[clamp(1.75rem,3.6vw,3.3rem)]">
                {GCC_CONTACT.description}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <Link
                href={GCC_CONTACT.button.href}
                className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[13px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
              >
                {GCC_CONTACT.button.label}
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
