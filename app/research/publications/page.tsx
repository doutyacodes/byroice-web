import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { PUBLICATIONS_PAGE } from "@/lib/research";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = seoMetadata("/research/publications");

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function PublicationsPage() {
  const { hero, overview, repository, collaboration } = PUBLICATIONS_PAGE;

  return (
    <div style={pageThemeStyle("publications")} className="relative min-h-screen bg-black text-white">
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
            { label: "View Publications", href: "#publications", variant: "primary" },
            { label: "Explore Frameworks", href: "/research/frameworks", variant: "secondary" },
          ]}
        />

        {/* 2. Research & Inquiry (Black) */}
        <SolutionsOverview
          label={overview.label}
          heading={overview.heading}
          paragraphs={overview.paragraphs}
        />

        {/* 3. Research Repository — Publications (Warm Grey) */}
        <section
          id="publications"
          className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden lg:scroll-mt-28`}
        >
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">{repository.eyebrow}</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>{repository.heading}</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {repository.items.map((paper, index) => (
                <Reveal key={paper.number} delay={index * 0.08} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-12">
                    <div>
                      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                          {paper.number}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                          Working Paper · SSRN
                        </span>
                      </div>

                      <h3 className="mt-7 text-2xl font-light uppercase leading-tight tracking-[0.03em] text-white sm:text-3xl">
                        {paper.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-accent">
                        {paper.subtitle}
                      </p>

                      <p className="mt-6 text-base leading-relaxed text-white/75">
                        {paper.summary}
                      </p>

                      <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-2">
                        {paper.meta.map((entry) => (
                          <div key={entry.label}>
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                              {entry.label}
                            </dt>
                            <dd className="mt-1 text-sm text-white/85">{entry.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="mt-10 border-t border-white/15 pt-6">
                      <a
                        href={paper.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-white/90"
                      >
                        <span>{paper.linkLabel}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:translate-x-0.5">
                          →
                        </span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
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
