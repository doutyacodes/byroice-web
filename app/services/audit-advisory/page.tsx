import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import ServicesCTA from "@/components/services/CTA";

export const metadata: Metadata = {
  title: "Audit & Advisory — ByRoice",
  description:
    "Research-led audit and strategic advisory services for businesses, investors, entrepreneurs and institutions.",
};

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

const CARD =
  "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm sm:p-10";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start text-[15px] text-white/80 sm:text-base">
          <span className="mr-4 mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AuditAdvisoryPage() {
  return (
    <div className="relative min-h-screen bg-black">
      <PremiumBackground />
      <Navbar />

      <main className="relative z-10">
        {/* Hero */}
        <section className="px-6 pb-12 pt-16 sm:px-10 sm:pt-20 lg:px-24 lg:pb-16 lg:pt-28">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center text-center">
            <nav aria-label="Breadcrumb" className="flex items-center gap-4">
              <span className="h-px w-8 bg-[#FFE100]/50" />
              <ol className="flex flex-wrap items-center justify-center gap-x-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE100]/80">
                <li>
                  <Link href="/services" className="transition-colors hover:text-[#FFE100]">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#FFE100]/40">/</li>
                <li aria-current="page">Audit &amp; Advisory</li>
              </ol>
              <span className="h-px w-8 bg-[#FFE100]/50" />
            </nav>

            <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              Audit &amp; Advisory
            </h1>
            <p className="mt-7 max-w-3xl text-lg font-medium leading-relaxed text-[#FFE100]/90 sm:text-xl">
              ByRoice provides research-led audit and strategic advisory services to businesses, investors, entrepreneurs and institutions.
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
              Our assessments draw upon established international methodologies, industry benchmarks and proprietary indices and frameworks developed through ByRoice Research. We combine quantitative assessment with qualitative analysis to identify opportunities, evaluate risks and inform strategic decisions.
            </p>
          </div>
        </section>

        {/* Audit + Advisory */}
        <section className="px-6 py-20 sm:px-10 lg:px-24 lg:py-28">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 lg:grid-cols-2">
            <div id="audit" className={`${CARD} scroll-mt-28 lg:scroll-mt-36`}>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Audit</h2>
              <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
                Our audits are structured around relevant indices, frameworks and assessment methodologies, selected according to the nature, objectives and scope of each mandate.
              </p>
              <p className="mt-8 font-medium text-[#FFE100]/90">Our areas of assessment include:</p>
              <BulletList items={AUDIT_AREAS} />
            </div>

            <div id="advisory" className={`${CARD} scroll-mt-28 lg:scroll-mt-36`}>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Advisory</h2>
              <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
                We translate assessment findings into strategic recommendations and actionable roadmaps across:
              </p>
              <BulletList items={ADVISORY_AREAS} />
            </div>
          </div>
        </section>

        {/* Research & Methodology */}
        <section className="bg-white/[0.01] px-6 py-20 sm:px-10 lg:px-24 lg:py-28">
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:col-span-5 lg:text-5xl">
                Research &amp; Methodology
              </h2>
              <p className="text-lg leading-relaxed text-white/70 lg:col-span-6 lg:col-start-7 lg:mt-3">
                Our audit and advisory engagements draw upon two complementary sources of analytical intelligence:
              </p>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              {METHODOLOGIES.map((method) => (
                <li key={method.title} className={CARD}>
                  <h3 className="text-2xl font-semibold text-white">{method.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-white/70">{method.description}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-6 rounded-3xl border border-[#FFE100]/20 bg-[#FFE100]/[0.04] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <p className="max-w-3xl text-lg leading-relaxed text-white/85">
                The selection and application of methodologies are determined by the requirements of each engagement.
              </p>
              {/* ByRoice Research has no page yet, so this is not a link. */}
              <span className="inline-flex shrink-0 cursor-default items-center justify-center rounded-full border border-white/15 px-8 py-4 text-base font-semibold text-white/40">
                Explore ByRoice Research
              </span>
            </div>
          </div>
        </section>

        {/* Engagement */}
        <ServicesCTA
          eyebrow="Engagement"
          title="Commissioned on its own or within a mandate."
          description="Audit & Advisory services can be commissioned independently or as part of a Create, Transform or Revive mandate. Each engagement is defined by its scope, assessment methodology, deliverables and strategic objectives."
          buttonLabel="Discuss a Mandate"
          buttonHref="/company#contact"
        />
      </main>

      <Footer />
    </div>
  );
}
