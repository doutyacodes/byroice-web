import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import ServicesCTA from "@/components/services/CTA";
import { MANDATE_PAGES, getMandatePage } from "@/lib/mandates";

// Only mandates with content in lib/mandates.ts exist; any other slug is a 404.
// (/services/audit-advisory is its own static route and takes precedence.)
export const dynamicParams = false;

export function generateStaticParams() {
  return MANDATE_PAGES.map((page) => ({ mandate: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mandate: string }>;
}): Promise<Metadata> {
  const { mandate } = await params;
  const page = getMandatePage(mandate);
  if (!page) return {};
  return { title: `${page.name} — ByRoice`, description: page.metaDescription };
}

const CARD =
  "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm sm:p-10";

export default async function MandatePage({
  params,
}: {
  params: Promise<{ mandate: string }>;
}) {
  const { mandate } = await params;
  const page = getMandatePage(mandate);
  if (!page) notFound();

  const [lead, ...rest] = page.intro;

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
                <li aria-current="page">{page.name}</li>
              </ol>
              <span className="h-px w-8 bg-[#FFE100]/50" />
            </nav>

            <h1 className="mt-8 text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-[72px]">
              {page.name}
            </h1>
            <p className="mt-7 max-w-3xl text-lg font-medium leading-relaxed text-[#FFE100]/90 sm:text-xl">
              {lead}
            </p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Areas of Engagement */}
        <section className="px-6 py-20 sm:px-10 lg:px-24 lg:py-28">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:col-span-4 xl:text-5xl">
              Areas of Engagement
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {page.areas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-[15px] leading-relaxed text-white/85 sm:text-base"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Our Approach */}
        <section className="bg-white/[0.01] px-6 py-20 sm:px-10 lg:px-24 lg:py-28">
          <div className="mx-auto max-w-[1600px]">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Approach
            </h2>
            <ol className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-4">
              {page.approach.map((step, index) => (
                <li key={step.title} className={CARD}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFE100]/25 bg-[#FFE100]/5 font-mono text-sm font-semibold tracking-wider text-[#FFE100]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:text-base">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Engagement Model */}
        <section className="px-6 py-20 sm:px-10 lg:px-24 lg:py-28">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:col-span-5 xl:text-5xl">
              Engagement Model
            </h2>
            <div className="space-y-5 lg:col-span-6 lg:col-start-7 lg:mt-3">
              {page.engagementModel.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-lg leading-relaxed ${
                    index === page.engagementModel.length - 1
                      ? "font-medium text-[#FFE100]/90"
                      : "text-white/70"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <ServicesCTA
          eyebrow={page.name}
          title="Discuss a Mandate"
          description={page.cta.description}
          buttonLabel="Contact ByRoice"
          buttonHref="/company#contact"
        />
      </main>

      <Footer />
    </div>
  );
}
