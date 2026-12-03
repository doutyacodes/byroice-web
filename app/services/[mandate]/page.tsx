import type { Metadata } from "next";
import { isSeoPath, seoMetadata, withSocial } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import ApproachSteps from "@/components/gcc/ApproachSteps";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { MANDATE_PAGES, getMandatePage } from "@/lib/mandates";
import { pageThemeStyle, type PageThemeKey } from "@/lib/theme";

// Only mandates with content in lib/mandates.ts exist; any other slug is a 404.
// (/services/audit and /services/advisory are their own static routes and take precedence.)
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
  const path = `/services/${mandate}`;
  if (isSeoPath(path)) return seoMetadata(path);
  return withSocial(path, { title: `${page.name} — ByRoice`, description: page.metaDescription });
}

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(1.9rem,3.5vw,3.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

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
    <div
      style={pageThemeStyle(page.slug as PageThemeKey)}
      className="relative min-h-screen bg-black text-white"
    >
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero */}
        <SolutionsSplitHero
          title={page.name}
          subtitle={lead}
          image={page.image}
          imageAlt={page.imageAlt}
        />

        {/* 2. Overview & Areas of Engagement */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            {rest.length > 0 && (
              <div className="mb-24 border-b border-white/15 pb-20 lg:mb-28 lg:pb-24">
                <Reveal>
                  <SectionLabel>Mandate Overview</SectionLabel>
                  {page.overviewHeading && (
                    <h2 className={`${H2_NARROW} mt-6`}>{page.overviewHeading}</h2>
                  )}
                </Reveal>
                <ScrollRevealText
                  text={rest[0]}
                  className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.75rem,3.8vw,3.4rem)]"
                />
                {rest.length > 1 && (
                  <div
                    className={`mt-14 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 ${
                      rest.length > 2 ? "md:grid-cols-2 lg:gap-14" : "max-w-3xl"
                    }`}
                  >
                    {rest.slice(1).map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-base leading-relaxed text-white/70 lg:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <SectionLabel>{page.scopeLabel ?? "Scope"}</SectionLabel>
                <h2 className={`${H2_NARROW} mt-6`}>Areas of Engagement</h2>
              </Reveal>

              <ul className="grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:col-span-7">
                {page.areas.map((area, index) => (
                  <li
                    key={area}
                    className={`flex items-start gap-4 border-b border-r border-white/10 p-6 lg:p-8 ${
                      index === page.areas.length - 1 && page.areas.length % 2 === 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <span className="mt-1 font-mono text-xs font-bold tracking-[0.16em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base leading-relaxed text-white/85 lg:text-lg">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Our Approach — Warm Grey 4-stage timeline */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <Reveal className="mb-16 lg:mb-24">
              <SectionLabel tone="dark">Process</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>Our Approach</h2>
            </Reveal>
            <ApproachSteps steps={page.approach} />
          </div>
        </section>

        {/* 4. Engagement Model */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionLabel>{page.engagementLabel ?? "Structure"}</SectionLabel>
              <h2 className={`${H2_NARROW} mt-6`}>Engagement Model</h2>
            </Reveal>

            <div className="space-y-6 lg:col-span-7">
              {page.engagementModel.map((paragraph, index) => (
                <Reveal
                  key={paragraph}
                  delay={index * 0.08}
                  className={`border-t pt-6 ${
                    index === page.engagementModel.length - 1
                      ? "border-accent/50"
                      : "border-white/15"
                  }`}
                >
                  <p
                    className={`text-lg leading-relaxed ${
                      index === page.engagementModel.length - 1
                        ? "font-medium text-white"
                        : "text-white/75"
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Contact */}
        <SolutionsContactSection
          label={page.name}
          heading={page.cta.heading ?? "Discuss a Mandate"}
          description={page.cta.description}
          buttonLabel={page.cta.buttonLabel ?? "Contact ByRoice"}
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
