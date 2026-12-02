import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import type { AssessmentServicePageData } from "@/lib/auditAdvisory";

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.5vw,4.35rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

/**
 * Shared alternating Black / Warm Grey editorial template for the
 * Audit (/services/audit) and Advisory (/services/advisory) pages.
 */
export default function AssessmentServiceView({
  page,
}: {
  page: AssessmentServicePageData;
}) {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero (Black) */}
        <SolutionsSplitHero
          breadcrumb={[{ label: "Services", href: "/services" }, { label: page.title }]}
          title={page.title}
          subtitle={page.subtitle}
          image={page.image}
          imageAlt={page.imageAlt}
          actions={[
            { label: "Discuss a Mandate", href: "#engagement", variant: "primary" },
            {
              label: page.companionLink.label,
              href: page.companionLink.href,
              variant: "secondary",
            },
          ]}
        />

        {/* 2. Analytical / Strategic Intelligence Overview (Black) */}
        <SolutionsOverview
          label={page.overviewLabel}
          paragraphs={page.overviewParagraphs}
        />

        {/* 3. Scope of Work — Warm Grey sculpted band */}
        <section
          id={page.scopeAnchor}
          className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden lg:scroll-mt-28`}
        >
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-16 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <SectionLabel tone="dark">{page.scopeEyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>{page.scopeHeading}</h2>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-6 lg:self-end">
                <p className="text-lg leading-relaxed text-black/80">{page.scopeIntro}</p>
              </Reveal>
            </div>

            <div className="rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:p-14">
              <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-center">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFE100]">
                  {page.scopeAreasLabel}
                </p>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                  {String(page.scopeAreas.length).padStart(2, "0")} Core Areas
                </span>
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                {page.scopeAreas.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 border-b border-white/10 pb-5 text-base leading-relaxed text-white/85"
                  >
                    <span className="mt-0.5 font-mono text-xs font-bold tracking-[0.18em] text-[#FFE100]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Research & Methodology (Black) */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel>Methodology</SectionLabel>
                <h2 className={`${H2} mt-6`}>Research &amp; Methodology</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-white/75">{page.methodologyIntro}</p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 border-l border-t border-white/10 md:grid-cols-2">
              {page.methodologies.map((method, index) => (
                <div
                  key={method.title}
                  className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden border-b border-r border-white/10 p-8 lg:p-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />
                  <div className="relative">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100] transition-colors duration-500 group-hover:text-black/55">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-8 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white transition-colors duration-500 group-hover:text-black sm:text-3xl">
                      {method.title}
                    </h3>
                    <div className="mt-4 max-w-xl space-y-4">
                      {method.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-base leading-relaxed text-white/75 transition-colors duration-500 group-hover:text-black/85 lg:text-lg"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Research Note (Warm Grey) */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-20 lg:py-24`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <SectionLabel tone="dark">Research</SectionLabel>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-black/80 lg:text-xl">
                  {page.researchNote}
                </p>
              </div>
              <Link
                href="/research/publications"
                className="group inline-flex shrink-0 items-center gap-4 self-start rounded-full bg-black py-2 pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85 lg:self-auto"
              >
                <span>Explore ByRoice Research</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE100] text-black transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 6. Engagement (Black) */}
        <div id="engagement" className="scroll-mt-24 lg:scroll-mt-28">
          <SolutionsContactSection
            label="Engagement"
            heading="Commissioned on its own or within a mandate."
            description={page.engagementDescription}
            buttonLabel="Discuss a Mandate"
            buttonHref="/company#contact"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
