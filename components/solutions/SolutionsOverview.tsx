import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";

/**
 * Shared editorial overview section used across Solutions pages:
 * a scroll-illuminated lead statement above three bordered columns.
 */
export default function SolutionsOverview({
  label = "Overview",
  heading,
  paragraphs,
}: {
  label?: string;
  heading?: string;
  paragraphs: string[];
}) {
  const [statement, ...rest] = paragraphs;
  const gridClass =
    rest.length === 1
      ? "max-w-3xl"
      : rest.length === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-3";

  return (
    <section className="px-6 py-28 sm:px-10 lg:px-24 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>{label}</SectionLabel>
          {heading && (
            <h2 className="mt-6 font-extralight uppercase leading-[1.02] tracking-[0.03em] text-white text-[clamp(2rem,4.5vw,4.35rem)]">
              {heading}
            </h2>
          )}
        </Reveal>
        <ScrollRevealText
          text={statement}
          className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.75rem,3.8vw,3.4rem)]"
        />
        <div className={`mt-20 grid grid-cols-1 gap-10 lg:mt-28 lg:gap-14 ${gridClass}`}>
          {rest.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.1} className="border-t border-white/15 pt-6">
              <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
