import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import Ticker from "@/components/gcc/Ticker";
import ParallaxImage from "@/components/gcc/ParallaxImage";
import ExpandList from "@/components/gcc/ExpandList";
import ApproachSteps from "@/components/gcc/ApproachSteps";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import IntegratedCapabilitiesSection from "@/components/solutions/IntegratedCapabilitiesSection";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import AssetCategoriesGrid from "@/components/real-estate/AssetCategoriesGrid";
import DigitalAssetShowcase from "@/components/real-estate/DigitalAssetShowcase";
import EngagementGrid from "@/components/real-estate/EngagementGrid";
import {
  RE_APPROACH,
  RE_ASSET_CATEGORIES,
  RE_CAPABILITIES,
  RE_CONTACT,
  RE_CORPORATE_GCC,
  RE_ENGAGEMENT,
  RE_HERO,
  RE_INTEGRATED,
  RE_INVESTMENT,
  RE_MUNICIPAL,
  RE_OVERVIEW,
  RE_TECHNOLOGY,
  RE_UTILISATION,
} from "@/lib/realEstate";

export const metadata: Metadata = {
  title: "Real Estate Solutions — ByRoice",
  description: RE_HERO.subtitle,
};

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function RealEstateSolutionsPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero — Split architectural photography with flowing contour lines */}
        <SolutionsSplitHero
          eyebrow={RE_HERO.eyebrow}
          title={RE_HERO.title}
          subtitle={RE_HERO.subtitle}
          image={RE_HERO.image}
          imageAlt={RE_HERO.imageAlt}
        />

        {/* 2. Overview — Clean editorial text */}
        <SolutionsOverview paragraphs={RE_OVERVIEW} />

        {/* 3. Commercial Potential & Asset Utilisation — Prominent introductory section */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] pb-16 pt-24 lg:pt-32`}>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <Reveal>
                  <SectionLabel tone="dark">{RE_UTILISATION.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>{RE_UTILISATION.heading}</h2>
                </Reveal>
                <div className="mt-12 space-y-6">
                  {RE_UTILISATION.paragraphs.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.06}>
                      <p
                        className={`text-lg leading-relaxed ${
                          index === 0 || index === RE_UTILISATION.paragraphs.length - 1
                            ? "font-medium text-black"
                            : "text-black/75"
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
                  src={RE_UTILISATION.image}
                  alt={RE_UTILISATION.imageAlt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tr-[90px] lg:aspect-[5/6]"
                />
              </div>
            </div>
          </div>
          <Ticker
            words={RE_UTILISATION.ticker}
            className="border-t border-black/15 py-8 text-black/80 text-[clamp(2rem,5vw,4.5rem)]"
          />
        </section>

        {/* 4. Our Capabilities — Expandable sections */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal className="mb-14 lg:mb-20">
              <SectionLabel>What we do</SectionLabel>
              <h2 className={`${H2} mt-6`}>Our Capabilities</h2>
            </Reveal>
            <ExpandList items={RE_CAPABILITIES} openOnHover={false} allowCollapse />
          </div>
        </section>

        {/* 5. Asset Categories — Architectural photography grid */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel tone="dark">{RE_ASSET_CATEGORIES.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>{RE_ASSET_CATEGORIES.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-black/75">
                  {RE_ASSET_CATEGORIES.intro}
                </p>
              </Reveal>
            </div>
            <AssetCategoriesGrid items={RE_ASSET_CATEGORIES.items} />
          </div>
        </section>

        {/* 6. Municipal & Public Asset Solutions — Dedicated institutional section */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel>{RE_MUNICIPAL.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6`}>{RE_MUNICIPAL.heading}</h2>
                </Reveal>
                <div className="mt-10 space-y-6">
                  {RE_MUNICIPAL.intro.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.08}>
                      <p className="max-w-2xl text-lg leading-relaxed text-white/75">{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <ParallaxImage
                  src={RE_MUNICIPAL.image}
                  alt={RE_MUNICIPAL.imageAlt}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="aspect-[4/3] rounded-[28px] rounded-tr-[90px]"
                />
              </Reveal>
            </div>

            <Reveal className="mt-16 lg:mt-24">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFE100]">
                {RE_MUNICIPAL.capabilitiesLead}
              </p>
              <ul className="mt-8 grid grid-cols-1 border-t border-white/10 md:grid-cols-2">
                {RE_MUNICIPAL.capabilities.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-6 border-b border-white/10 py-5 md:odd:border-r md:odd:pr-8 md:even:pl-8"
                  >
                    <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#FFE100]/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-white/85 lg:text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-16 lg:gap-14">
              <Reveal className="border-t border-white/15 pt-6">
                <p className="text-base leading-relaxed text-white/75 lg:text-lg">
                  {RE_MUNICIPAL.digitalNote}
                </p>
              </Reveal>
              <Reveal delay={0.1} className="border-t border-[#FFE100]/50 pt-6">
                <p className="text-base font-medium leading-relaxed text-white lg:text-lg">
                  {RE_MUNICIPAL.governanceNote}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 7. Corporate Real Estate & GCC Infrastructure — Dedicated section */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="order-2 lg:order-1 lg:col-span-5">
                <ParallaxImage
                  src={RE_CORPORATE_GCC.image}
                  alt={RE_CORPORATE_GCC.imageAlt}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tr-[90px]"
                />
              </div>
              <div className="order-1 lg:order-2 lg:col-span-7">
                <Reveal>
                  <SectionLabel tone="dark">{RE_CORPORATE_GCC.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>
                    {RE_CORPORATE_GCC.heading}
                  </h2>
                </Reveal>
                <div className="mt-10 space-y-5">
                  {RE_CORPORATE_GCC.paragraphs.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.06}>
                      <p
                        className={`text-lg leading-relaxed ${
                          index === RE_CORPORATE_GCC.paragraphs.length - 1
                            ? "font-medium text-black"
                            : "text-black/75"
                        }`}
                      >
                        {paragraph}
                      </p>
                    </Reveal>
                  ))}
                </div>
                <Reveal delay={0.15} className="mt-10">
                  <Link
                    href={RE_CORPORATE_GCC.link.href}
                    className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[13px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                  >
                    {RE_CORPORATE_GCC.link.label}
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Real Estate Investment & Value Creation — Cross-link to Private Capital Solutions */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>{RE_INVESTMENT.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 max-w-5xl`}>{RE_INVESTMENT.heading}</h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-14 lg:mt-20">
              <ParallaxImage
                src={RE_INVESTMENT.image}
                alt={RE_INVESTMENT.imageAlt}
                className="aspect-[16/10] rounded-[28px] rounded-tr-[100px] sm:aspect-[21/9]"
              />
            </Reveal>

            <Reveal className="mt-14 lg:mt-20">
              <p className="max-w-5xl font-extralight leading-snug text-white text-[clamp(1.4rem,2.6vw,2.3rem)]">
                {RE_INVESTMENT.lead}
              </p>
            </Reveal>

            <Reveal className="mt-14">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFE100]">
                {RE_INVESTMENT.opportunitiesLead}
              </p>
              <ul className="mt-6 grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
                {RE_INVESTMENT.opportunities.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-r border-white/10 px-6 py-5"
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
              {RE_INVESTMENT.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.1} className="border-t border-white/15 pt-6">
                  <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14">
              <Link
                href={RE_INVESTMENT.link.href}
                className="group inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white"
              >
                {RE_INVESTMENT.link.label}
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 9. Technology & Digital Asset Management — Warm-grey band framing dark software showcase */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-6">
                <SectionLabel tone="dark">{RE_TECHNOLOGY.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{RE_TECHNOLOGY.heading}</h2>
              </Reveal>
              <div className="space-y-5 lg:col-span-6 lg:self-end">
                {RE_TECHNOLOGY.intro.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.08}>
                    <p className="text-lg leading-relaxed text-black/80">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1} className="mt-14 lg:mt-20">
              <DigitalAssetShowcase />
            </Reveal>

            <Reveal className="mt-14 lg:mt-16">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-black/65">
                {RE_TECHNOLOGY.applicationsLead}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {RE_TECHNOLOGY.applications.map((app) => (
                  <li key={app} className="flex items-start gap-3 text-base text-black/85">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12 flex flex-col gap-8 border-t border-black/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-3xl text-base leading-relaxed text-black/75 lg:text-lg">
                {RE_TECHNOLOGY.closing}
              </p>
              <Link
                href={RE_TECHNOLOGY.link.href}
                className="group inline-flex shrink-0 items-center gap-4 self-start rounded-full bg-black py-2 pl-7 pr-2 text-[13px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85 lg:self-auto"
              >
                {RE_TECHNOLOGY.link.label}
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 10. Engagement Models — Structured editorial grid */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>{RE_ENGAGEMENT.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6`}>{RE_ENGAGEMENT.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/70">{RE_ENGAGEMENT.intro}</p>
              </Reveal>
            </div>
            <EngagementGrid models={RE_ENGAGEMENT.models} closing={RE_ENGAGEMENT.closing} />
          </div>
        </section>

        {/* 11. Our Approach — Five-stage process */}
        <section className={`${WARM} ${WARM_CORNERS}`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-16 lg:mb-24">
              <SectionLabel tone="dark">{RE_APPROACH.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{RE_APPROACH.heading}</h2>
            </Reveal>
            <ApproachSteps steps={RE_APPROACH.steps} />
            <Reveal className="mt-16 lg:mt-24">
              <p className="border-t border-black/15 pt-8 font-extralight leading-snug text-black text-[clamp(1.4rem,2.4vw,2.1rem)]">
                {RE_APPROACH.closing}
              </p>
            </Reveal>
          </div>
        </section>

        {/* 12. Integrated Capabilities — Cross-links to other practices */}
        <IntegratedCapabilitiesSection
          eyebrow={RE_INTEGRATED.eyebrow}
          heading={RE_INTEGRATED.heading}
          intro={RE_INTEGRATED.intro}
          items={RE_INTEGRATED.items}
        />

        {/* 13. Contact — Institutional enquiry section */}
        <SolutionsContactSection
          label={RE_CONTACT.label}
          heading="Discuss a Real Estate Mandate"
          description={RE_CONTACT.description}
          buttonLabel={RE_CONTACT.button.label}
          buttonHref={RE_CONTACT.button.href}
        />
      </main>

      <Footer />
    </div>
  );
}
