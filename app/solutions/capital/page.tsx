import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import Ticker from "@/components/gcc/Ticker";
import ParallaxImage from "@/components/gcc/ParallaxImage";
import ExpandList from "@/components/gcc/ExpandList";
import FunctionsGrid from "@/components/gcc/FunctionsGrid";
import ApproachSteps from "@/components/gcc/ApproachSteps";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import IntegratedCapabilitiesSection from "@/components/solutions/IntegratedCapabilitiesSection";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import EngagementGrid from "@/components/real-estate/EngagementGrid";
import StrategyGrid from "@/components/capital/StrategyGrid";
import {
  CAP_APPROACH,
  CAP_BUSINESS_MODEL,
  CAP_CAPABILITIES,
  CAP_CONTACT,
  CAP_ENGAGEMENT,
  CAP_GCC,
  CAP_HERO,
  CAP_INTEGRATED,
  CAP_OVERVIEW,
  CAP_PORTFOLIO,
  CAP_RESEARCH,
  CAP_STRATEGIES,
  CAP_VALUE_REALISATION,
} from "@/lib/capital";

export const metadata: Metadata = {
  title: "Private Capital Solutions — ByRoice",
  description: CAP_HERO.subtitle,
};

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function CapitalSolutionsPage() {
  const [growPathway, recapPathway, exitPathway] = CAP_VALUE_REALISATION.pathways;

  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero — Split architectural photography with flowing contour lines */}
        <SolutionsSplitHero
          eyebrow={CAP_HERO.eyebrow}
          title={CAP_HERO.title}
          subtitle={CAP_HERO.subtitle}
          image={CAP_HERO.image}
          imageAlt={CAP_HERO.imageAlt}
        />

        {/* 2. Overview — Clean institutional introduction */}
        <SolutionsOverview paragraphs={CAP_OVERVIEW} />

        {/* 3. Our Business Model — Two equally prominent sections: Client Mandates & Independent Sponsorship */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] pb-16 pt-24 lg:pt-32`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{CAP_BUSINESS_MODEL.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{CAP_BUSINESS_MODEL.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {CAP_BUSINESS_MODEL.pillars.map((pillar, index) => (
                <Reveal
                  key={pillar.title}
                  delay={index * 0.08}
                  className="flex h-full flex-col justify-between rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-12"
                >
                  <div>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl lg:text-4xl">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
                    {pillar.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-relaxed text-white/75 lg:text-lg">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Ticker
            words={CAP_BUSINESS_MODEL.ticker}
            className="border-t border-black/15 py-8 text-black/80 text-[clamp(2rem,5vw,4.5rem)]"
          />
        </section>

        {/* 4. Our Capabilities — Expandable editorial sections */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal className="mb-14 lg:mb-20">
              <SectionLabel>What we do</SectionLabel>
              <h2 className={`${H2} mt-6`}>Our Capabilities</h2>
            </Reveal>
            <ExpandList items={CAP_CAPABILITIES} openOnHover={false} allowCollapse />
          </div>
        </section>

        {/* 5. Investment & Value-Creation Strategies — Dedicated strategy grid */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel tone="dark">{CAP_STRATEGIES.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{CAP_STRATEGIES.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-black/75">{CAP_STRATEGIES.intro}</p>
              </Reveal>
            </div>
            <StrategyGrid items={CAP_STRATEGIES.items} />
          </div>
        </section>

        {/* 6. Portfolio Management & Value Creation — Structured commercial and operational capabilities */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-6">
                <SectionLabel>{CAP_PORTFOLIO.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6`}>{CAP_PORTFOLIO.heading}</h2>
              </Reveal>
              <div className="space-y-5 lg:col-span-6 lg:self-end">
                {CAP_PORTFOLIO.intro.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.08}>
                    <p className="text-lg leading-relaxed text-white/75">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1} className="mt-14 lg:mt-16">
              <ParallaxImage
                src={CAP_PORTFOLIO.image}
                alt={CAP_PORTFOLIO.imageAlt}
                className="aspect-[16/9] rounded-[28px] rounded-tr-[100px] sm:aspect-[21/9]"
              />
            </Reveal>

            <div className="mt-14 lg:mt-20">
              <FunctionsGrid items={CAP_PORTFOLIO.items} columns={4} />
            </div>

            <Reveal className="mt-10 border-t border-white/15 pt-6">
              <p className="max-w-3xl text-base leading-relaxed text-white/65 lg:text-lg">
                {CAP_PORTFOLIO.closing}
              </p>
            </Reveal>
          </div>
        </section>

        {/* 7. Growth, Scaling & Value Realisation — Three strategic pathways */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <SectionLabel tone="dark">{CAP_VALUE_REALISATION.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{CAP_VALUE_REALISATION.heading}</h2>
              </Reveal>
              <div className="space-y-4 lg:col-span-6 lg:self-end">
                {CAP_VALUE_REALISATION.intro.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.08}>
                    <p
                      className={`text-lg leading-relaxed ${
                        index === 0 ? "font-medium text-black" : "text-black/75"
                      }`}
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex flex-col gap-6 lg:col-span-5">
                {[growPathway, recapPathway].map((pathway, idx) => (
                  <Reveal
                    key={pathway.title}
                    delay={idx * 0.08}
                    className="flex flex-1 flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/15 sm:p-10"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                        {pathway.title}
                      </h3>
                    </div>
                    <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
                      {pathway.paragraphs.map((p) => (
                        <p key={p} className="text-base leading-relaxed text-white/75">
                          {p}
                        </p>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal
                delay={0.14}
                className="flex flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/15 sm:p-10 lg:col-span-7"
              >
                <div>
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                    03
                  </span>
                  <h3 className="mt-4 font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                    {exitPathway.title}
                  </h3>
                  {exitPathway.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-base leading-relaxed text-white/75">
                      {p}
                    </p>
                  ))}

                  {exitPathway.bullets && (
                    <div className="mt-7">
                      {exitPathway.bulletsLabel && (
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE100]/85">
                          {exitPathway.bulletsLabel}
                        </p>
                      )}
                      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {exitPathway.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {exitPathway.closing && (
                  <p className="mt-8 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/65">
                    {exitPathway.closing}
                  </p>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        {/* 8. Global Capability Centres for Private Capital — Dedicated institutional section */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel>{CAP_GCC.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6`}>{CAP_GCC.heading}</h2>
                </Reveal>
                <div className="mt-10 space-y-5">
                  {CAP_GCC.intro.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.08}>
                      <p className="max-w-2xl text-lg leading-relaxed text-white/75">{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <ParallaxImage
                  src={CAP_GCC.image}
                  alt={CAP_GCC.imageAlt}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="aspect-[4/3] rounded-[28px] rounded-tr-[90px]"
                />
              </Reveal>
            </div>

            <Reveal className="mt-16">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFE100]">
                {CAP_GCC.capabilitiesLead}
              </p>
              <ul className="mt-6 grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
                {CAP_GCC.capabilities.map((item, index) => (
                  <li
                    key={item}
                    className="flex flex-col justify-between gap-6 border-b border-r border-white/10 p-6"
                  >
                    <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#FFE100]/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              {CAP_GCC.closing.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.1} className="border-t border-white/15 pt-6">
                  <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12">
              <Link
                href={CAP_GCC.link.href}
                className="group inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white"
              >
                {CAP_GCC.link.label}
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 9. Research & Investment Intelligence — Cross-links to proprietary research */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{CAP_RESEARCH.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{CAP_RESEARCH.heading}</h2>
                <div className="mt-8 space-y-5">
                  {CAP_RESEARCH.intro.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-relaxed text-black/75">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-black/60">
                    {CAP_RESEARCH.lead}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 border-t border-black/15 sm:grid-cols-2">
                    {CAP_RESEARCH.applications.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-4 border-b border-black/15 py-5 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
                      >
                        <span className="font-mono text-xs font-bold tracking-[0.16em] text-black/45">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base text-black/85 lg:text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            <Reveal className="mt-14 flex flex-col gap-6 border-t border-black/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-3xl text-base leading-relaxed text-black/80 lg:text-lg">
                {CAP_RESEARCH.closing}
              </p>
              <Link
                href="/research/frameworks"
                className="group inline-flex shrink-0 items-center gap-4 self-start rounded-full bg-black py-2 pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85 lg:self-auto"
              >
                <span>{CAP_RESEARCH.inactiveLinkLabel}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 10. Engagement Models — Structured editorial sections */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>{CAP_ENGAGEMENT.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6`}>{CAP_ENGAGEMENT.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/70">{CAP_ENGAGEMENT.intro}</p>
              </Reveal>
            </div>
            <EngagementGrid
              models={CAP_ENGAGEMENT.models}
              closing={CAP_ENGAGEMENT.closing}
              closingLabel="Commercial Arrangements"
              columns={2}
            />
          </div>
        </section>

        {/* 11. Our Approach — Five-stage process */}
        <section className={`${WARM} ${WARM_CORNERS}`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-16 lg:mb-24">
              <SectionLabel tone="dark">{CAP_APPROACH.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{CAP_APPROACH.heading}</h2>
            </Reveal>
            <ApproachSteps steps={CAP_APPROACH.steps} />
            <Reveal className="mt-16 lg:mt-24">
              <p className="border-t border-black/15 pt-8 font-extralight leading-snug text-black text-[clamp(1.4rem,2.4vw,2.1rem)]">
                {CAP_APPROACH.closing}
              </p>
            </Reveal>
          </div>
        </section>

        {/* 12. Integrated Capabilities — Cross-links to other practices */}
        <IntegratedCapabilitiesSection
          eyebrow={CAP_INTEGRATED.eyebrow}
          heading={CAP_INTEGRATED.heading}
          intro={CAP_INTEGRATED.intro}
          items={CAP_INTEGRATED.items}
        />

        {/* 13. Contact — Institutional enquiry section */}
        <SolutionsContactSection
          label={CAP_CONTACT.label}
          heading="Discuss a Capital Mandate"
          description={CAP_CONTACT.description}
          buttonLabel={CAP_CONTACT.button.label}
          buttonHref={CAP_CONTACT.button.href}
        />
      </main>

      <Footer />
    </div>
  );
}
