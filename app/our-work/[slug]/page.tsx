import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { withSocial } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { CASE_STUDIES, getCaseStudy } from "@/lib/caseStudies";
import { pageThemeStyle } from "@/lib/theme";

// Only case studies defined in lib/caseStudies.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return withSocial(`/our-work/${slug}`, {
    title: `${study.title} Case Study — ByRoice`,
    description: study.seoDescription,
  });
}

const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";
const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.6vw,4rem)]";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <div style={pageThemeStyle("our-work")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* Hero */}
        <section className={`${SECTION} relative overflow-hidden pb-16 pt-10 sm:pt-20 lg:pb-28 lg:pt-40`}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 bottom-0 select-none font-extrabold uppercase leading-none tracking-tight text-transparent text-[clamp(8rem,24vw,22rem)] [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]"
          >
            {study.title}
          </span>
          <div className="relative z-10 mx-auto max-w-[1600px]">
            <Reveal>
              <Link
                href="/our-work"
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-accent"
              >
                ← Our Work
              </Link>
              <div className="mt-10">
                <SectionLabel>Featured Case Study</SectionLabel>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div
                  style={{ backgroundColor: study.logoBg }}
                  className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl p-2.5"
                >
                  <Image src={study.logo} alt={`${study.title} logo`} width={80} height={80} className="h-full w-full object-contain" />
                </div>
                <h1 className="font-extralight uppercase leading-[0.95] tracking-[0.03em] text-[clamp(3rem,9vw,8rem)]">
                  {study.title}
                </h1>
              </div>
              <p className="mt-10 max-w-4xl font-extralight leading-[1.2] text-white text-[clamp(1.4rem,2.8vw,2.4rem)]">
                {study.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/15 pt-8 lg:grid-cols-5">
                {study.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">{m.label}</dt>
                    <dd className="mt-2 text-lg text-white/90">{m.value}</dd>
                  </div>
                ))}
                <div>
                  <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">Website</dt>
                  <dd className="mt-2 text-lg">
                    <a
                      href={study.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      {study.website.replace("https://", "")} ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Background (warm) */}
        <section className={`${WARM} ${WARM_CORNERS} ${SECTION} py-24 lg:py-32`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionLabel tone="dark">01 — Background</SectionLabel>
              <h2 className={`${H2} mt-5`}>Where it began</h2>
            </Reveal>
            <div className="space-y-6 lg:col-span-8">
              {study.background.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className={i === 0 ? "text-2xl font-light leading-snug lg:text-3xl" : "text-lg leading-relaxed text-black/80 lg:text-xl"}>
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Initial mandate (black) */}
        <section className={`${SECTION} py-24 lg:py-32`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>02 — The Initial Mandate</SectionLabel>
            </Reveal>
            <ScrollRevealText
              text={study.initialMandate[0]}
              className="mt-8 max-w-5xl font-extralight leading-[1.2] text-white text-[clamp(1.6rem,3.3vw,3rem)]"
            />
            <div className="mt-12 grid max-w-5xl gap-6 lg:grid-cols-2 lg:gap-12">
              {study.initialMandate.slice(1).map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="text-lg leading-relaxed text-white/75">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges (warm) */}
        <section className={`${WARM} ${WARM_CORNERS} ${SECTION} py-24 lg:py-32`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel tone="dark">03 — Understanding the Challenges</SectionLabel>
              <h2 className={`${H2} mt-5`}>Four questions to answer</h2>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {study.challenges.map((c, i) => (
                <Reveal key={c.title} delay={Math.min(i * 0.06, 0.2)} className="h-full">
                  <article className="flex h-full flex-col rounded-[24px] rounded-tr-[52px] bg-black p-8 text-white shadow-xl shadow-black/20 sm:p-10">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-2xl font-light tracking-[0.02em]">{c.title}</h3>
                    <div className="mt-6 space-y-4">
                      {c.body.map((p, j) => (
                        <p key={j} className="text-[15px] leading-relaxed text-white/75">{p}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Approach (black) */}
        <section className={`${SECTION} py-24 lg:py-32`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>04 — Our Approach</SectionLabel>
            </Reveal>
            <ScrollRevealText
              text={study.approach.lead}
              className="mt-8 max-w-5xl font-extralight leading-[1.2] text-white text-[clamp(1.6rem,3.3vw,3rem)]"
            />
            <ol className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-white/15 pt-12 md:grid-cols-2">
              {study.approach.steps.map((s, i) => (
                <li key={i}>
                  <Reveal delay={Math.min(i * 0.05, 0.2)}>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-3 text-lg leading-relaxed text-white/80">{s}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal>
              <blockquote className="mt-16 max-w-4xl border-l-2 border-accent pl-6 sm:pl-8">
                <p className="font-extralight leading-snug text-white text-[clamp(1.3rem,2.4vw,2rem)]">
                  {study.approach.closing}
                </p>
              </blockquote>
            </Reveal>
          </div>
        </section>

        {/* Scope (warm) */}
        <section className={`${WARM} ${WARM_CORNERS} ${SECTION} py-24 lg:py-32`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionLabel tone="dark">05 — Scope of Intervention</SectionLabel>
              <h2 className={`${H2} mt-5`}>ByRoice&rsquo;s involvement encompassed</h2>
            </Reveal>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-black/15 border-y border-black/15">
                {study.scope.map((s, i) => (
                  <li key={s} className="flex gap-5 py-4 text-lg lg:text-xl">
                    <span className="w-8 shrink-0 font-mono text-xs font-bold tracking-[0.2em] text-black/70 pt-1.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <Reveal>
                <p className="mt-8 text-lg leading-relaxed text-black/75">{study.scopeNote}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Result (black) */}
        <section className={`${SECTION} py-24 lg:py-32`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionLabel>06 — The Result</SectionLabel>
              <h2 className={`${H2} mt-5`}>From bedtime stories to a business</h2>
            </Reveal>
            <div className="space-y-6 lg:col-span-8">
              {study.result.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className={i === 0 ? "text-2xl font-light leading-snug lg:text-3xl" : "text-lg leading-relaxed text-white/75 lg:text-xl"}>
                    {p}
                  </p>
                </Reveal>
              ))}
              <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/15 pt-8 font-mono text-xs uppercase tracking-[0.16em]">
                <p className="text-white/70">
                  Mandate Status: <span className="font-bold text-accent">{study.status}</span>
                </p>
                <a
                  href={study.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white transition-colors hover:text-accent"
                >
                  Visit {study.title} ↗
                </a>
              </div>
              <p className="text-sm italic text-white/60">{study.confidentiality}</p>
            </div>
          </div>
        </section>

        <SolutionsContactSection
          label="Commission a Mandate"
          heading="Have a business, asset or commercial opportunity?"
          description="Discuss your requirements directly with ByRoice."
          buttonLabel="Start a Conversation"
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
