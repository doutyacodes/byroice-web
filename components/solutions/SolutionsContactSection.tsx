import Link from "next/link";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";

/**
 * Shared institutional enquiry section on black with the faint outlined
 * BYROICE wordmark and warm-grey rounded CTA card (leading cleanly into
 * the warm-grey Footer).
 */
export default function SolutionsContactSection({
  label,
  heading,
  description,
  buttonLabel,
  buttonHref,
  tagline,
}: {
  label: string;
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  tagline?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 px-6 py-28 sm:px-10 lg:px-24 lg:py-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-extrabold uppercase leading-none tracking-tight text-transparent text-[clamp(7rem,18vw,16rem)] [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
      >
        BYROICE
      </span>

      <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionLabel>{label}</SectionLabel>
          <h2 className="mt-6 font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]">
            {heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-[32px] rounded-tl-[16px] bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] p-8 text-black sm:rounded-[48px] sm:rounded-tl-[16px] sm:p-12 lg:p-14">
            {(() => {
              const paragraphs = description.split("\n\n");
              return paragraphs.length > 1 ? (
                <div className="space-y-4">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={
                        index === 0
                          ? "font-extralight leading-[1.28] text-black text-[clamp(1.25rem,2vw,1.65rem)]"
                          : "text-base leading-relaxed text-black/80 lg:text-lg"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="font-extralight leading-[1.25] text-black text-[clamp(1.35rem,2.4vw,2rem)]">
                  {description}
                </p>
              );
            })()}
            <div className="mt-10">
              <Link
                href={buttonHref}
                className="group inline-flex items-center gap-4 rounded-full bg-black py-2 pl-7 pr-2 text-[13px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/85"
              >
                {buttonLabel}
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
            {tagline && <p className="mt-8 font-semibold text-black/80">{tagline}</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
