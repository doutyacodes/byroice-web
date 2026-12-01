import type { Metadata } from "next";
import Image from "next/image";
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
import EngagementGrid from "@/components/real-estate/EngagementGrid";
import AppliedTechGrid from "@/components/software-ai/AppliedTechGrid";
import {
  SW_AI_READINESS,
  SW_APPLIED_TECH,
  SW_APPROACH,
  SW_CAPABILITIES,
  SW_CONTACT,
  SW_ENGAGEMENT,
  SW_GCC,
  SW_GOVERNANCE,
  SW_HERO,
  SW_INTEGRATED,
  SW_OVERVIEW,
  SW_PRIVATE_CAPITAL,
  SW_PROPRIETARY,
} from "@/lib/softwareAi";

export const metadata: Metadata = {
  title: "Software & AI Solutions — ByRoice",
  description: SW_HERO.subtitle,
};

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function SoftwareAiSolutionsPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero — Split architectural photography with flowing contour lines */}
        <SolutionsSplitHero
          eyebrow={SW_HERO.eyebrow}
          title={SW_HERO.title}
          subtitle={SW_HERO.subtitle}
          image={SW_HERO.image}
          imageAlt={SW_HERO.imageAlt}
        />

        {/* 2. Overview — Clean editorial text */}
        <SolutionsOverview paragraphs={SW_OVERVIEW} />

        {/* 3. AI & Organisational Readiness — Replacement, Augmentation & No Material Application */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] pb-16 pt-24 lg:pt-32`}>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <Reveal>
                  <SectionLabel tone="dark">{SW_AI_READINESS.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>{SW_AI_READINESS.heading}</h2>
                </Reveal>
                <div className="mt-12 space-y-6">
                  {SW_AI_READINESS.intro.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.06}>
                      <p
                        className={`text-lg leading-relaxed ${
                          index === SW_AI_READINESS.intro.length - 1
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
                  src={SW_AI_READINESS.image}
                  alt={SW_AI_READINESS.imageAlt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[4/3] rounded-[28px] rounded-tr-[90px] lg:aspect-[5/4]"
                />
              </div>
            </div>

            <ul className="mt-16 grid grid-cols-1 gap-5 lg:mt-20 lg:grid-cols-3">
              {SW_AI_READINESS.tiers.map((tier, index) => (
                <li key={tier.title}>
                  <Reveal
                    delay={index * 0.08}
                    className="flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/15 lg:p-10"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-5 font-extralight uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                        {tier.title}
                      </h3>
                    </div>
                    <p className="mt-6 border-t border-white/15 pt-5 text-base leading-relaxed text-white/75">
                      {tier.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-16 lg:gap-12">
              {SW_AI_READINESS.closing.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08} className="border-t border-black/15 pt-6">
                  <p
                    className={`text-base leading-relaxed lg:text-lg ${
                      index === SW_AI_READINESS.closing.length - 1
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

          <Ticker
            words={SW_AI_READINESS.ticker}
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
            <ExpandList items={SW_CAPABILITIES} openOnHover={false} allowCollapse />
          </div>
        </section>

        {/* 5. Applied Technology Solutions — Application-specific grid with product screenshots */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel tone="dark">{SW_APPLIED_TECH.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>{SW_APPLIED_TECH.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-black/75">{SW_APPLIED_TECH.intro}</p>
              </Reveal>
            </div>
            <AppliedTechGrid domains={SW_APPLIED_TECH.domains} />
          </div>
        </section>

        {/* 6. Private Capital & Portfolio Companies — Dedicated institutional section */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>{SW_PRIVATE_CAPITAL.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 max-w-5xl`}>{SW_PRIVATE_CAPITAL.heading}</h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-14 lg:mt-20">
              <ParallaxImage
                src={SW_PRIVATE_CAPITAL.image}
                alt={SW_PRIVATE_CAPITAL.imageAlt}
                className="aspect-[16/10] rounded-[28px] rounded-tr-[100px] sm:aspect-[21/9]"
              />
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-20 lg:gap-14">
              {SW_PRIVATE_CAPITAL.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p
                    className={`leading-relaxed ${
                      index === 0
                        ? "font-extralight text-white text-[clamp(1.35rem,2.3vw,1.9rem)]"
                        : "text-base text-white/75 lg:text-lg"
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFE100]">
                {SW_PRIVATE_CAPITAL.strategyLead}
              </p>
              <ul className="mt-6 grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2">
                {SW_PRIVATE_CAPITAL.strategyItems.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-r border-white/10 px-6 py-4"
                  >
                    <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#FFE100]/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-3xl text-base leading-relaxed text-white/70 lg:text-lg">
                {SW_PRIVATE_CAPITAL.closing}
              </p>
              <Link
                href={SW_PRIVATE_CAPITAL.link.href}
                className="group inline-flex shrink-0 items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white"
              >
                {SW_PRIVATE_CAPITAL.link.label}
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 7. Technology for Global Capability Centres — Cross-link to GCC Solutions */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <ParallaxImage
                  src={SW_GCC.image}
                  alt={SW_GCC.imageAlt}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tr-[90px]"
                />
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel tone="dark">{SW_GCC.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>{SW_GCC.heading}</h2>
                  <p className="mt-8 text-lg leading-relaxed text-black/80">{SW_GCC.intro}</p>
                </Reveal>

                <Reveal className="mt-10">
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-black/60">
                    {SW_GCC.capabilitiesLead}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-black/15 pt-6 sm:grid-cols-2">
                    {SW_GCC.capabilities.map((item, index) => (
                      <li key={item} className="flex items-baseline gap-3 text-base text-black/85">
                        <span className="font-mono text-xs font-bold text-black/45">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <div className="mt-10 space-y-4 border-t border-black/15 pt-6">
                  {SW_GCC.closing.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.06}>
                      <p
                        className={`text-base leading-relaxed lg:text-lg ${
                          index === SW_GCC.closing.length - 1 ? "font-medium text-black" : "text-black/75"
                        }`}
                      >
                        {paragraph}
                      </p>
                    </Reveal>
                  ))}
                </div>

                <Reveal delay={0.12} className="mt-10">
                  <Link
                    href={SW_GCC.link.href}
                    className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[13px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                  >
                    {SW_GCC.link.label}
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Proprietary Software & Product Development — Selected actual products linked to Our Work */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel>{SW_PROPRIETARY.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6`}>{SW_PROPRIETARY.heading}</h2>
                <div className="mt-10">
                  <Link
                    href={SW_PROPRIETARY.link.href}
                    className="group inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white"
                  >
                    {SW_PROPRIETARY.link.label}
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                {SW_PROPRIETARY.paragraphs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.06} className="border-t border-white/15 pt-5">
                    <p className="text-base leading-relaxed text-white/75 lg:text-lg">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SW_PROPRIETARY.products.map((product, index) => (
                <li key={product.title}>
                  <Reveal delay={index * 0.08} className="h-full">
                    <Link
                      href={product.href}
                      className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] border border-white/10 bg-white/[0.03] p-8 transition-colors duration-300 hover:border-[#FFE100]/45 hover:bg-white/[0.05]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {product.ongoing && (
                            <span className="rounded-full border border-[#FFE100]/35 bg-[#FFE100]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFE100]">
                              Ongoing
                            </span>
                          )}
                        </div>

                        {product.logo ? (
                          <div className="mt-6 flex h-10 items-center">
                            <Image
                              src={product.logo}
                              alt={product.title}
                              width={220}
                              height={64}
                              className="h-9 w-auto object-contain"
                            />
                          </div>
                        ) : (
                          <h3 className="mt-6 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white">
                            {product.title}
                          </h3>
                        )}

                        <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-white/50">
                          {product.category}
                        </p>
                        <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/60 transition-colors group-hover:text-[#FFE100]">
                        <span>View in Our Work</span>
                        <span>→</span>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Technology Governance, Security & Responsible AI — Clean, text-led warm-grey section */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{SW_GOVERNANCE.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{SW_GOVERNANCE.heading}</h2>
                <div className="mt-8 space-y-5">
                  {SW_GOVERNANCE.intro.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-relaxed text-black/75">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-black/60">
                    {SW_GOVERNANCE.lead}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 border-t border-black/15 sm:grid-cols-2">
                    {SW_GOVERNANCE.items.map((item, index) => (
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

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-16 lg:gap-14">
              {SW_GOVERNANCE.closing.map((paragraph, index) => (
                <Reveal
                  key={paragraph}
                  delay={index * 0.08}
                  className={`border-t pt-6 ${
                    index === 1 ? "border-black/45" : "border-black/15"
                  }`}
                >
                  <p
                    className={`text-base leading-relaxed lg:text-lg ${
                      index === 1 ? "font-medium text-black" : "text-black/75"
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Engagement Models — Structured editorial grid */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>{SW_ENGAGEMENT.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6`}>{SW_ENGAGEMENT.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/70">{SW_ENGAGEMENT.intro}</p>
              </Reveal>
            </div>
            <EngagementGrid
              models={SW_ENGAGEMENT.models}
              closing={SW_ENGAGEMENT.closing}
              closingLabel="Engagement Structures"
            />
          </div>
        </section>

        {/* 11. Our Approach — Five-stage process */}
        <section className={`${WARM} ${WARM_CORNERS}`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-16 lg:mb-24">
              <SectionLabel tone="dark">{SW_APPROACH.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{SW_APPROACH.heading}</h2>
            </Reveal>
            <ApproachSteps steps={SW_APPROACH.steps} />
            <Reveal className="mt-16 lg:mt-24">
              <p className="border-t border-black/15 pt-8 font-extralight leading-snug text-black text-[clamp(1.4rem,2.4vw,2.1rem)]">
                {SW_APPROACH.closing}
              </p>
            </Reveal>
          </div>
        </section>

        {/* 12. Integrated Capabilities — Cross-links to other practices */}
        <IntegratedCapabilitiesSection
          eyebrow={SW_INTEGRATED.eyebrow}
          heading={SW_INTEGRATED.heading}
          intro={SW_INTEGRATED.intro}
          items={SW_INTEGRATED.items}
        />

        {/* 13. Contact — Institutional enquiry section */}
        <SolutionsContactSection
          label={SW_CONTACT.label}
          heading="Discuss a Technology Mandate"
          description={SW_CONTACT.description}
          buttonLabel={SW_CONTACT.button.label}
          buttonHref={SW_CONTACT.button.href}
        />
      </main>

      <Footer />
    </div>
  );
}
