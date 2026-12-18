import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import ApproachSteps from "@/components/gcc/ApproachSteps";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { STORY_PAGE } from "@/lib/story";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/company/story", {
  title: STORY_PAGE.metaTitle,
  description: STORY_PAGE.metaDescription,
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.75rem,3.4vw,3.1rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function StoryPage() {
  const { hero, intro, journey, timeline, chapters, emergence, approach, roadAhead, cta } = STORY_PAGE;

  return (
    <div style={pageThemeStyle("story")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <SolutionsSplitHero
          title={hero.title}
          subtitle={hero.subtitle}
          image={hero.image}
          imageAlt={hero.imageAlt}
        />

        {/* Introduction */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>{intro.eyebrow}</SectionLabel>
            </Reveal>
            <ScrollRevealText
              text={intro.lead}
              className="mt-8 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.65rem,3.4vw,3rem)]"
            />
            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-2 lg:gap-16">
              {intro.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-white/75 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey: at-a-glance milestones (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{journey.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{journey.heading}</h2>
            </Reveal>
            <ApproachSteps
              steps={journey.milestones.map((m) => ({
                marker: m.year === "2023 onwards" ? "2023 onwards" : m.year,
                title: m.title,
                description: m.text,
              }))}
            />
            <Reveal className="mt-16 border-t border-black/20 pt-8">
              <p className="text-lg font-semibold text-black sm:text-xl">Independent thinking. Relentless execution.</p>
            </Reveal>
          </div>
        </section>

        {/* Timeline: 2008 – 2020 */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <ol className="relative">
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[7px] top-2 hidden w-px bg-gradient-to-b from-accent/60 via-white/15 to-transparent lg:block"
              />
              {timeline.map((era) => (
                <li key={era.years} className="relative grid grid-cols-1 gap-8 pb-24 last:pb-0 lg:grid-cols-12 lg:gap-16 lg:pb-32">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-3 hidden h-[15px] w-[15px] rounded-full border-2 border-accent bg-black lg:block"
                  />
                  <Reveal className="lg:col-span-4 lg:pl-12">
                    <div className="lg:sticky lg:top-32">
                      <p className="font-extralight leading-none tracking-[0.02em] text-accent text-[clamp(2.4rem,5vw,4.8rem)]">
                        {era.years}
                      </p>
                      <h2 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-white text-[clamp(1.3rem,2vw,1.9rem)]">
                        {era.title}
                      </h2>
                    </div>
                  </Reveal>
                  <Reveal delay={0.08} className="lg:col-span-8 xl:col-span-7">
                    <div className="space-y-6">
                      {era.paragraphs.map((paragraph, index) => (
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
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Widening scope (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{chapters.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{chapters.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {chapters.items.map((item, index) => (
                <Reveal
                  key={item.number}
                  delay={Math.min(index * 0.06, 0.2)}
                  className={`h-full ${index === 0 ? "lg:col-span-2" : ""}`}
                >
                  <article className="h-full rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-12">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                      {item.number}
                    </span>
                    <h3 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    {"subtitle" in item && item.subtitle && (
                      <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-white/55">
                        {item.subtitle}
                      </p>
                    )}
                    <div
                      className={`mt-6 space-y-4 border-t border-white/15 pt-6 ${
                        index === 0 ? "lg:columns-2 lg:gap-12 lg:space-y-0 [&>p]:mb-4 [&>p]:break-inside-avoid" : ""
                      }`}
                    >
                      {item.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-[15px] leading-relaxed text-white/75 sm:text-base">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 2026 emergence (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <p className="font-extralight leading-none tracking-[0.02em] text-accent text-[clamp(2.6rem,6vw,5.6rem)]">
                  {emergence.years}
                </p>
                <h2 className={`${H2_NARROW} mt-6 text-white`}>{emergence.title}</h2>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="space-y-6">
                  {emergence.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`leading-relaxed ${
                        index === 0 ? "text-xl font-light text-white sm:text-2xl" : "text-base text-white/75 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>

            <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {emergence.disciplines.map((item, index) => (
                <li key={item.number} className="h-full">
                  <Reveal delay={index * 0.08} className="h-full">
                    <div className="h-full rounded-[24px] rounded-tr-[56px] border border-white/12 bg-white/[0.03] p-8 transition-colors duration-300 hover:border-accent/45 sm:p-9">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">{item.number}</span>
                    <h3 className="mt-5 font-light uppercase tracking-[0.04em] text-3xl text-white">{item.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-white/75">{item.text}</p>
                  </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-3 lg:gap-14">
              {emergence.closing.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-white/75 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How our journey shapes our approach (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{approach.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-black`}>{approach.heading}</h2>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-7">
                <p className="text-xl font-light leading-relaxed text-black sm:text-2xl">{approach.lead}</p>
              </Reveal>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {approach.principles.map((line, index) => (
                <li key={line} className="h-full">
                  <Reveal delay={index * 0.07} className="h-full">
                    <div className="h-full rounded-[20px] rounded-tr-[40px] bg-black p-7 text-white">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-4 text-lg font-light leading-snug">{line}</p>
                  </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-black/20 pt-10 md:grid-cols-2 lg:gap-14">
              {approach.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={(index % 2) * 0.08}>
                  <p className="text-base leading-relaxed text-black/80 lg:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* The road ahead (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel>{roadAhead.eyebrow}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6 text-white`}>{roadAhead.heading}</h2>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="space-y-6">
                  {roadAhead.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`leading-relaxed ${
                        index === 0 ? "text-xl font-light text-white sm:text-2xl" : "text-base text-white/75 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="mt-20 border-t border-white/15 pt-14 text-center lg:mt-28 lg:pt-20">
              <Reveal>
                <p className="mx-auto max-w-4xl text-lg font-light leading-relaxed text-white/80 sm:text-xl">
                  {roadAhead.closing}
                </p>
                <p className="mt-10 font-extralight uppercase leading-[1.1] tracking-[0.04em] text-accent text-[clamp(1.8rem,4.6vw,4.4rem)]">
                  {roadAhead.tagline}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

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
