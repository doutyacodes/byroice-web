import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import ParallaxImage from "@/components/gcc/ParallaxImage";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import { pageThemeStyle } from "@/lib/theme";
import {
  HOME_ACCOUNTABILITY,
  HOME_CONTACT,
  HOME_INDEPENDENCE,
  HOME_MANDATES,
  HOME_PHILOSOPHY,
  HOME_SOLUTIONS,
} from "@/lib/home";

export const metadata: Metadata = seoMetadata("/");

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]";
const H2_NARROW =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function Home() {
  return (
    <div style={pageThemeStyle("home")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        {/* 1. Hero — Audit. Strategy. Execution. */}
        <Hero />

        {/* 2. Our Philosophy — Scroll-illuminated editorial statement */}
        <section className={`${SECTION} py-28 lg:py-40`}>
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>{HOME_PHILOSOPHY.eyebrow}</SectionLabel>
            </Reveal>
            {/* One continuous sequence: wrapped lines across all paragraphs highlight line by line. */}
            <ScrollRevealText
              paragraphs={HOME_PHILOSOPHY.paragraphs}
              className="mt-10 max-w-5xl space-y-8 lg:space-y-10"
              paragraphClassName="font-extralight leading-[1.32] text-white text-[clamp(1.4rem,2.5vw,2.3rem)]"
            />
          </div>
        </section>

        {/* 3. Independence of Thought — Warm-grey editorial band */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <Reveal>
                  <SectionLabel tone="dark">{HOME_INDEPENDENCE.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>
                    {HOME_INDEPENDENCE.heading}
                  </h2>
                </Reveal>
                <div className="mt-12 space-y-6">
                  {HOME_INDEPENDENCE.paragraphs.map((paragraph, index) => (
                    <Reveal key={paragraph} delay={index * 0.06}>
                      <p
                        className={`text-lg leading-relaxed ${
                          index === HOME_INDEPENDENCE.paragraphs.length - 1
                            ? "font-medium text-black"
                            : "text-black/75"
                        }`}
                      >
                        {paragraph}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6">
                <ParallaxImage
                  src={HOME_INDEPENDENCE.image}
                  alt={HOME_INDEPENDENCE.imageAlt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tr-[90px] lg:aspect-[5/6]"
                />
              </div>
            </div>
          </div>

        </section>

        {/* 4. Accountability in Execution — Warm-grey editorial band, mirroring Principle 01 */}
        <section className={`${WARM} ${WARM_CORNERS} mt-6 overflow-hidden lg:mt-8`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:order-2 lg:col-span-6">
                <Reveal>
                  <SectionLabel tone="dark">{HOME_ACCOUNTABILITY.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>{HOME_ACCOUNTABILITY.heading}</h2>
                  <p className="mt-10 text-xl font-light leading-snug text-black sm:text-2xl">
                    {HOME_ACCOUNTABILITY.lead}
                  </p>
                </Reveal>

                <ol className="mt-12 border-t border-black/15">
                  {HOME_ACCOUNTABILITY.pillars.map((pillar, index) => (
                    <li key={pillar.label} className="border-b border-black/15">
                      <Reveal delay={index * 0.06} className="py-7">
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs font-bold tracking-[0.2em] text-black/45">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-black">
                            {pillar.label}
                          </h3>
                        </div>
                        <p className="mt-3 text-lg leading-relaxed text-black/75 sm:pl-10">{pillar.text}</p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="lg:order-1 lg:col-span-6">
                <ParallaxImage
                  src={HOME_ACCOUNTABILITY.image}
                  alt={HOME_ACCOUNTABILITY.imageAlt}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[4/5] rounded-[28px] rounded-tl-[90px] lg:aspect-[5/6]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Mandates & Practices — Bridging Philosophy to Services & Solutions */}
        <section className={`${WARM} ${WARM_CORNERS} mt-6 overflow-hidden lg:mt-8`}>
          <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>
            {/* Services / Mandates */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SectionLabel tone="dark">{HOME_MANDATES.eyebrow}</SectionLabel>
                <h2 className={`${H2} mt-6 text-black`}>{HOME_MANDATES.heading}</h2>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                <p className="text-lg leading-relaxed text-black/75">{HOME_MANDATES.intro}</p>
              </Reveal>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {HOME_MANDATES.items.map((item, index) => (
                <li key={item.title} className="h-full">
                  <Reveal delay={index * 0.06} className="h-full">
                    <Link
                      href={item.href}
                      className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] bg-black p-8 text-white shadow-xl shadow-black/15 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-8 font-light uppercase leading-tight tracking-[0.04em] text-2xl text-white">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                          {item.description}
                        </p>
                      </div>
                      <span className="mt-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                        →
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>

            {/* Solutions Practices */}
            <div className="mt-24 border-t border-black/15 pt-16 lg:mt-28 lg:pt-20">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <Reveal className="lg:col-span-7">
                  <SectionLabel tone="dark">{HOME_SOLUTIONS.eyebrow}</SectionLabel>
                  <h2 className={`${H2_NARROW} mt-6 text-black`}>{HOME_SOLUTIONS.heading}</h2>
                </Reveal>
                <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
                  <p className="text-lg leading-relaxed text-black/75">{HOME_SOLUTIONS.intro}</p>
                </Reveal>
              </div>

              <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-12">
                {HOME_SOLUTIONS.items.map((item, index) => (
                  // Four cards on the first row, the rest share the second.
                  <li key={item.title} className={`h-full ${index < 4 ? "xl:col-span-3" : "xl:col-span-4"}`}>
                    <Reveal delay={index * 0.06} className="h-full">
                      <Link
                        href={item.href}
                        className="group flex h-full flex-col justify-between rounded-[24px] rounded-tr-[56px] border border-black/15 bg-black/[0.04] p-8 text-black transition-colors duration-300 hover:bg-black hover:text-white"
                      >
                        <div>
                          <span className="font-mono text-xs font-bold tracking-[0.2em] text-black/50 transition-colors group-hover:text-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3 className="mt-8 font-light uppercase leading-tight tracking-[0.04em] text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-4 text-[15px] leading-relaxed text-black/70 transition-colors group-hover:text-white/75">
                            {item.description}
                          </p>
                        </div>
                        <span className="mt-8 flex h-11 w-11 items-center justify-center rounded-full border border-black/25 text-black transition-all duration-300 group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                          →
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. Contact — Institutional enquiry section */}
        <SolutionsContactSection
          label={HOME_CONTACT.label}
          heading={HOME_CONTACT.heading}
          description={HOME_CONTACT.description}
          buttonLabel={HOME_CONTACT.button.label}
          buttonHref={HOME_CONTACT.button.href}
        />
      </main>

      <Footer />
    </div>
  );
}
