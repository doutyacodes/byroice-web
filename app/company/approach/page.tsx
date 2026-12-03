import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { APPROACH_PAGE } from "@/lib/company";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/company/approach", {
  title: APPROACH_PAGE.metaTitle,
  description: APPROACH_PAGE.metaDescription,
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const H2_COMPACT =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.75rem,3.4vw,3.1rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function ApproachPage() {
  const {
    hero,
    methodology,
    operatingModel,
    relationships,
    discretion,
    engagementModel,
    commercialAlignment,
    continuity,
    cta,
  } = APPROACH_PAGE;

  return (
    <div style={pageThemeStyle("approach")} className="relative min-h-screen bg-black text-white">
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

        {/* 2. Methodology: Audit. Strategy. Execution. (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-16 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <SectionLabel>{methodology.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6 text-white`}>{methodology.heading}</h2>
              </Reveal>
              <Reveal delay={0.08} className="space-y-4 lg:col-span-6 lg:self-end">
                {methodology.intro.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-white/75 lg:text-lg">
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>

            <div className="grid grid-cols-1 border-l border-t border-white/10 lg:grid-cols-3">
              {methodology.stages.map((stage, index) => (
                <Reveal key={stage.number} delay={index * 0.08} className="h-full">
                  <article className="group flex h-full flex-col border-b border-r border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-accent/45 lg:p-10">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                      {stage.number}
                    </span>
                    <h3 className="mt-6 text-2xl font-light uppercase tracking-[0.04em] text-white sm:text-3xl">
                      {stage.title}
                    </h3>
                    <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
                      {stage.paragraphs.map((paragraph, pIndex) => (
                        <p
                          key={paragraph}
                          className={`leading-relaxed ${
                            pIndex === 0
                              ? "font-medium text-white"
                              : "text-[15px] text-white/70 sm:text-base"
                          }`}
                        >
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

        {/* 3. Operating Model — Built Around the Mandate (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{operatingModel.eyebrow}</SectionLabel>
                <h2 className={`${H2_COMPACT} mt-6 text-black`}>{operatingModel.heading}</h2>
                <div className="mt-8 space-y-5">
                  {operatingModel.intro.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-relaxed text-black/80 lg:text-lg">
                      {paragraph}
                    </p>
                  ))}
                  <p className="border-t border-black/15 pt-5 text-base font-medium leading-relaxed text-black">
                    {operatingModel.closing}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-7">
                <div className="rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-12">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    {operatingModel.listLabel}
                  </p>
                  <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                    {operatingModel.principles.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-start gap-4 border-b border-white/10 pb-4 text-base text-white/85"
                      >
                        <span className="mt-0.5 font-mono text-xs font-bold tracking-[0.18em] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Relationships & Discretion (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionLabel>{relationships.eyebrow}</SectionLabel>
              <h2 className={`${H2_COMPACT} mt-6 text-white`}>{relationships.heading}</h2>
              <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                {relationships.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={`leading-relaxed ${
                      index === relationships.paragraphs.length - 1
                        ? "text-lg font-light text-accent"
                        : "text-base text-white/75 sm:text-lg"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="h-full rounded-[28px] rounded-tr-[72px] border border-white/15 bg-white/[0.02] p-8 sm:p-10 lg:p-12">
                <SectionLabel>{discretion.eyebrow}</SectionLabel>
                <h2 className={`${H2_COMPACT} mt-6 text-white`}>{discretion.heading}</h2>
                <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                  {discretion.paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={`leading-relaxed ${
                        index === discretion.paragraphs.length - 1
                          ? "text-lg font-light text-accent"
                          : "text-base text-white/75 sm:text-lg"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Engagement Model, Commercial Alignment & Continuity (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{engagementModel.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{engagementModel.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {engagementModel.tracks.map((track, index) => (
                <Reveal key={track.number} delay={index * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-[28px] rounded-tr-[64px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-12">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                      {track.number}
                    </span>
                    <h3 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white sm:text-3xl">
                      {track.title}
                    </h3>
                    <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
                      {track.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base leading-relaxed text-white/75">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Commercial Alignment */}
            <div className="mt-20 grid grid-cols-1 gap-12 border-t border-black/15 pt-16 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{commercialAlignment.eyebrow}</SectionLabel>
                <h2 className={`${H2_COMPACT} mt-5 text-black`}>{commercialAlignment.heading}</h2>
                <p className="mt-6 text-base leading-relaxed text-black/80 lg:text-lg">
                  {commercialAlignment.intro}
                </p>
                <p className="mt-4 text-base font-medium leading-relaxed text-black">
                  {commercialAlignment.closing}
                </p>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/65">
                  {commercialAlignment.listLabel}
                </p>
                <ul className="mt-6 grid grid-cols-1 border-t border-black/15 sm:grid-cols-2">
                  {commercialAlignment.arrangements.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-4 border-b border-black/15 py-5 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
                    >
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-black/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-medium text-black lg:text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Continuity & Accountability */}
            <div className="mt-20 grid grid-cols-1 gap-12 border-t border-black/15 pt-16 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{continuity.eyebrow}</SectionLabel>
                <h2 className={`${H2_COMPACT} mt-5 text-black`}>{continuity.heading}</h2>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {continuity.paragraphs.map((paragraph, index) => (
                    <div
                      key={paragraph}
                      className={`border-t pt-5 ${
                        index === continuity.paragraphs.length - 1
                          ? "border-black font-medium text-black"
                          : "border-black/20 text-black/80"
                      }`}
                    >
                      <p className="text-base leading-relaxed">{paragraph}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 6. Contact CTA (Black) */}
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
