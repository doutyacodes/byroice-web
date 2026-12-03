import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { ABOUT_PAGE } from "@/lib/company";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/company", {
  title: ABOUT_PAGE.metaTitle,
  description: ABOUT_PAGE.metaDescription,
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.8vw,4.6rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.85rem,3.6vw,3.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function CompanyPage() {
  const { hero, advantage, character, foundation, conviction, cta } = ABOUT_PAGE;

  return (
    <div style={pageThemeStyle("company")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero (Black) */}
        <SolutionsSplitHero
          title={hero.title}
          subtitle={hero.subtitle}
          image={hero.image}
          imageAlt={hero.imageAlt}
          actions={hero.actions}
        />

        {/* 2. Our Intellectual Advantage — Knowledge Without Industry Boundaries (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>{advantage.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 max-w-5xl text-white`}>{advantage.heading}</h2>
            </Reveal>

            <ScrollRevealText
              text={advantage.lead}
              className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.65rem,3.4vw,3rem)]"
            />

            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-3 lg:gap-14">
              {advantage.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-white/75 lg:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Our Character — What Defines Us (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{character.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{character.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {character.items.map((item, index) => {
                const isLastOdd =
                  index === character.items.length - 1 && character.items.length % 2 === 1;

                return (
                  <Reveal
                    key={item.number}
                    delay={Math.min(index * 0.05, 0.2)}
                    className={`h-full ${isLastOdd ? "lg:col-span-2" : ""}`}
                  >
                    <article className="flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10">
                      <div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                          {item.number}
                        </span>
                        <h3 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                          {item.title}
                        </h3>
                        <div className="mt-5 space-y-4 border-t border-white/15 pt-5">
                          {item.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="text-[15px] leading-relaxed text-white/75 sm:text-base">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Our Intellectual Foundation (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel>{foundation.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-white`}>{foundation.heading}</h2>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="space-y-6">
                  {foundation.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`leading-relaxed ${
                        index === 0
                          ? "text-xl font-light text-white sm:text-2xl"
                          : "text-base text-white/75 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-10">
                  <Link
                    href={foundation.ctaHref}
                    className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-white/90"
                  >
                    <span>{foundation.ctaLabel}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. Our Conviction (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{conviction.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>What We Believe</h2>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="space-y-6">
                  {conviction.paragraphs.map((paragraph, index) => (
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
                    href={conviction.ctaHref}
                    className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black/85"
                  >
                    <span>{conviction.ctaLabel}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-black transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 6. Contact CTA (Black) — the enquiry form lives on /contact */}
        <SolutionsContactSection
          label={cta.label}
          heading={cta.heading}
          description={cta.description}
          buttonLabel={cta.buttonLabel}
          buttonHref={cta.buttonHref}
        />
      </main>

      <Footer />
    </div>
  );
}
