import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { FRAMEWORKS_PAGE } from "@/lib/research";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = seoMetadata("/research/frameworks");

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const H2_COMPACT =
  "font-extralight uppercase leading-[1.04] tracking-[0.03em] text-[clamp(1.75rem,3.4vw,3rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function FrameworksPage() {
  const { hero, overview, repository, applications, collaboration } = FRAMEWORKS_PAGE;

  return (
    <div style={pageThemeStyle("frameworks")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero (Black) */}
        <SolutionsSplitHero
          title={hero.title}
          subtitle={hero.subtitle}
          image={hero.image}
          imageAlt={hero.imageAlt}
          actions={[
            { label: "Our Frameworks", href: "#frameworks", variant: "primary" },
            { label: "View Publications", href: "/research/publications", variant: "secondary" },
          ]}
        />

        {/* 2. Structured Thinking (Black) */}
        <SolutionsOverview
          label={overview.label}
          heading={overview.heading}
          paragraphs={overview.paragraphs}
        />

        {/* 3. Our Frameworks & Applications (Warm Grey) */}
        <section
          id="frameworks"
          className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden lg:scroll-mt-28`}
        >
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{repository.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{repository.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {repository.items.map((framework, index) => {
                const isLastOdd =
                  index === repository.items.length - 1 && repository.items.length % 2 === 1;

                return (
                  <Reveal
                    key={framework.number}
                    delay={Math.min(index * 0.05, 0.2)}
                    className={`h-full ${isLastOdd ? "lg:col-span-2" : ""}`}
                  >
                    <article className="flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10">
                      <div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                          {framework.number}
                        </span>
                        <h3 className="mt-5 text-2xl font-light uppercase leading-tight tracking-[0.03em] text-white sm:text-[1.65rem]">
                          {framework.title}
                        </h3>
                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-accent/90">
                          {framework.subtitle}
                        </p>

                        <div className="mt-5 space-y-4 border-t border-white/15 pt-5">
                          {framework.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="text-[15px] leading-relaxed text-white/75">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 border-t border-white/15 pt-5">
                        <p className="text-xs leading-relaxed text-white/60">
                          <span className="font-mono uppercase tracking-[0.14em] text-white/85">
                            Applications:{" "}
                          </span>
                          {framework.applications}
                        </p>

                        {framework.link && (
                          <div className="mt-5">
                            <a
                              href={framework.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-accent transition-colors hover:text-white"
                            >
                              <span>{framework.link.label}</span>
                              <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                              </span>
                            </a>
                          </div>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Applications — From Concept to Practice */}
            <div className="mt-20 border-t border-black/15 pt-16">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
                <Reveal className="lg:col-span-5">
                  <SectionLabel tone="dark">{applications.eyebrow}</SectionLabel>
                  <h2 className={`${H2_COMPACT} mt-5 text-black`}>{applications.heading}</h2>
                </Reveal>

                <Reveal delay={0.08} className="lg:col-span-7">
                  <div className="space-y-4">
                    {applications.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-relaxed text-black/80 lg:text-lg">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/services/audit"
                      className="rounded-full bg-black px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                    >
                      Audit Services
                    </Link>
                    <Link
                      href="/services/advisory"
                      className="rounded-full bg-black px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
                    >
                      Advisory Services
                    </Link>
                    <Link
                      href="/services"
                      className="rounded-full border border-black/25 px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-black transition-colors hover:border-black"
                    >
                      All Services
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Collaboration (Black) */}
        <SolutionsContactSection
          label={collaboration.label}
          heading={collaboration.heading}
          description={collaboration.description}
          buttonLabel={collaboration.buttonLabel}
          buttonHref={collaboration.buttonHref}
        />
      </main>

      <Footer />
    </div>
  );
}
