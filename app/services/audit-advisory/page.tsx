import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsOverview from "@/components/solutions/SolutionsOverview";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";

export const metadata: Metadata = {
  title: "Audit & Advisory — ByRoice",
  description:
    "Research-led audit and strategic advisory services for businesses, investors, entrepreneurs and institutions.",
};

const HERO_IMAGE = "https://images.unsplash.com/photo-1603201667141-5a2d4c673378";

const OVERVIEW_PARAGRAPHS = [
  "Our assessments draw upon established international methodologies, industry benchmarks and proprietary indices and frameworks developed through ByRoice Research.",
  "We combine quantitative assessment with qualitative analysis to identify opportunities, evaluate risks and inform strategic decisions.",
  "Audit & Advisory engagements establish an evidence-led foundation before major commercial, operational or capital commitments are made.",
];

const AUDIT_AREAS = [
  "Business and commercial viability",
  "Market and industry dynamics",
  "Organisational capabilities and culture",
  "Asset performance and utilisation",
  "Governance and institutional effectiveness",
  "Technology and AI readiness",
  "Financial sustainability and resilience",
  "Strategic risks and opportunities",
];

const ADVISORY_AREAS = [
  "Venture development and market entry",
  "Business growth and diversification",
  "Strategic repositioning",
  "Organisational transformation",
  "Business restructuring and recovery",
  "Asset optimisation and value creation",
  "Technology adoption and integration",
  "Acquisitions and consolidation",
];

const METHODOLOGIES = [
  {
    title: "Established Methodologies",
    description:
      "Internationally recognised frameworks, industry-specific benchmarks, analytical models and established assessment methodologies.",
  },
  {
    title: "Proprietary Methodologies",
    description:
      "Original indices, frameworks and analytical models developed by ByRoice Research to address specific commercial, organisational, cultural and institutional challenges.",
  },
];

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function AuditAdvisoryPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero */}
        <SolutionsSplitHero
          breadcrumb={[{ label: "Services", href: "/services" }, { label: "Audit & Advisory" }]}
          title="Audit & Advisory"
          subtitle="ByRoice provides research-led audit and strategic advisory services to businesses, investors, entrepreneurs and institutions."
          image={HERO_IMAGE}
          imageAlt="Collaborative strategic advisory session inside a modern architectural workspace"
        />

        {/* 2. Overview */}
        <SolutionsOverview label="Analytical Intelligence" paragraphs={OVERVIEW_PARAGRAPHS} />

        {/* 3. Audit & Advisory — Warm-grey band with side-by-side black cards */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-14 lg:mb-16">
              <SectionLabel tone="dark">Scope of Work</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>Assessment &amp; Direction</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div
                id="audit"
                className="flex scroll-mt-28 flex-col justify-between rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:scroll-mt-36 lg:p-12"
              >
                <div>
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                    01
                  </span>
                  <h3 className="mt-5 font-extralight uppercase leading-tight tracking-[0.04em] text-3xl text-white sm:text-4xl">
                    Audit
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-white/75 lg:text-lg">
                    Our audits are structured around relevant indices, frameworks and assessment methodologies, selected according to the nature, objectives and scope of each mandate.
                  </p>
                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE100]">
                    Our areas of assessment include:
                  </p>
                  <ul className="mt-5 space-y-3 border-t border-white/15 pt-5">
                    {AUDIT_AREAS.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base text-white/80">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                id="advisory"
                className="flex scroll-mt-28 flex-col justify-between rounded-[28px] rounded-tr-[72px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10 lg:scroll-mt-36 lg:p-12"
              >
                <div>
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                    02
                  </span>
                  <h3 className="mt-5 font-extralight uppercase leading-tight tracking-[0.04em] text-3xl text-white sm:text-4xl">
                    Advisory
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-white/75 lg:text-lg">
                    We translate assessment findings into strategic recommendations and actionable roadmaps across:
                  </p>
                  <ul className="mt-8 space-y-3 border-t border-white/15 pt-5">
                    {ADVISORY_AREAS.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base text-white/80">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Research & Methodology */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <SectionLabel>Methodology</SectionLabel>
                <h2 className={`${H2} mt-6`}>Research &amp; Methodology</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6 lg:self-end">
                <p className="text-lg leading-relaxed text-white/75">
                  Our audit and advisory engagements draw upon two complementary sources of analytical intelligence:
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 border-l border-t border-white/10 md:grid-cols-2">
              {METHODOLOGIES.map((method, index) => (
                <div
                  key={method.title}
                  className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-r border-white/10 p-8 lg:p-12"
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
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 transition-colors duration-500 group-hover:text-black/80 lg:text-lg">
                      {method.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Research Note */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-20 lg:py-24`}>
          <div className={`${SECTION} mx-auto max-w-[1600px]`}>
            <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <SectionLabel tone="dark">Research</SectionLabel>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-black/80 lg:text-xl">
                  The selection and application of methodologies are determined by the requirements of each engagement.
                </p>
              </div>
              {/* ByRoice Research has no page yet, so this renders inactive. */}
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex shrink-0 cursor-not-allowed items-center self-start rounded-full border border-black/20 bg-black/5 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-black/45 lg:self-auto"
              >
                Explore ByRoice Research
              </button>
            </Reveal>
          </div>
        </section>

        {/* 6. Contact */}
        <SolutionsContactSection
          label="Engagement"
          heading="Commissioned on its own or within a mandate."
          description="Audit & Advisory services can be commissioned independently or as part of a Create, Transform or Revive mandate. Each engagement is defined by its scope, assessment methodology, deliverables and strategic objectives."
          buttonLabel="Discuss a Mandate"
          buttonHref="/company#contact"
        />
      </main>

      <Footer />
    </div>
  );
}
