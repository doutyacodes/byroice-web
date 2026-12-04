import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { LEADERSHIP_PAGE } from "@/lib/company";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/company/leadership", {
  title: LEADERSHIP_PAGE.metaTitle,
  description: LEADERSHIP_PAGE.metaDescription,
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const H2_COMPACT =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.75rem,3.4vw,3.1rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function LeadershipPage() {
  const { hero, founder, team, extendedNetwork, workWithUs } = LEADERSHIP_PAGE;

  return (
    <div style={pageThemeStyle("leadership")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero (Black) */}
        <SolutionsSplitHero
          title={hero.title}
          subtitle={hero.subtitle}
          image={hero.image}
          imageAlt={hero.imageAlt}
        />

        {/* 2. Founder & Leadership — Kiran Roice (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
              <Reveal className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <SectionLabel tone="dark">{founder.eyebrow}</SectionLabel>
                  <h2 className={`${H2} mt-5 text-black`}>{founder.name}</h2>
                  <p className="mt-3 text-base font-light tracking-wide text-black/75 sm:text-lg">
                    {founder.role}
                  </p>

                  <div className="mt-10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/55">
                      Recognitions
                    </p>
                    <dl className="mt-3 divide-y divide-black/15 border-y border-black/15">
                      {founder.recognitions.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-baseline justify-between gap-6 py-4"
                        >
                          <dt className="text-[15px] leading-snug text-black/85">
                            {item.title}
                          </dt>
                          <dd className="shrink-0 font-mono text-xs tabular-nums tracking-[0.12em] text-black/55">
                            {item.year}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-black/15 pt-6">
                  <Link
                    href={founder.researchLink.href}
                    className="group inline-flex items-center gap-2.5 border-b border-black/30 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:border-black"
                  >
                    <span>{founder.researchLink.label}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>

                  <a
                    href={founder.linkedInHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border-b border-black/25 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-black/75 transition-colors hover:border-black hover:text-black"
                  >
                    <span>{founder.linkedInLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-7">
                <div className="rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-12">
                  <div className="space-y-5">
                    {founder.paragraphs.map((paragraph, index) => (
                      <p
                        key={paragraph}
                        className={`leading-relaxed ${
                          index === 0
                            ? "text-lg font-light text-white sm:text-xl"
                            : index === founder.paragraphs.length - 1
                              ? "border-t border-white/15 pt-5 text-base font-medium text-accent"
                              : "text-base text-white/75"
                        }`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Our Team — Complementary Expertise. Shared Purpose. (Black) */}
        <section className={`${SECTION} py-28 lg:py-36`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>{team.eyebrow}</SectionLabel>
              <h2 className={`${H2_COMPACT} mt-6 max-w-4xl text-white`}>{team.heading}</h2>
            </Reveal>

            <ScrollRevealText
              text={team.paragraphs[0]}
              className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.65rem,3.4vw,3rem)]"
            />

            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-2 lg:gap-14">
              {team.paragraphs.slice(1).map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-white/75 lg:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12} className="mt-16">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.02] p-8 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    Team Directory
                  </span>
                  <p className="mt-2 text-lg font-light text-white/80">
                    {team.profilesNote}
                  </p>
                </div>
                <Link
                  href="/careers"
                  className="text-xs font-bold uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-accent"
                >
                  Open Roles →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Our Extended Network (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel tone="dark">{extendedNetwork.eyebrow}</SectionLabel>
                <h2 className={`${H2_COMPACT} mt-6 text-black`}>{extendedNetwork.heading}</h2>
              </Reveal>

              <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
                {extendedNetwork.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={`leading-relaxed ${
                      index === 0 ? "text-xl font-normal text-black" : "text-lg text-black/80"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. Work With Us (Black) */}
        <SolutionsContactSection
          label={workWithUs.label}
          heading={workWithUs.heading}
          description={workWithUs.description}
          buttonLabel={workWithUs.buttonLabel}
          buttonHref={workWithUs.buttonHref}
        />
      </main>

      <Footer />
    </div>
  );
}
