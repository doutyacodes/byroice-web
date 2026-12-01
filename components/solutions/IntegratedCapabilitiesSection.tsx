import Link from "next/link";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import { cardGrid } from "@/components/sectors/cardGrid";

export interface IntegratedPracticeItem {
  title: string;
  description: string;
  href?: string;
}

/**
 * Shared cross-practice links grid used across Solutions pages.
 */
export default function IntegratedCapabilitiesSection({
  eyebrow,
  heading,
  intro,
  items,
}: {
  eyebrow: string;
  heading: string;
  intro: string;
  items: IntegratedPracticeItem[];
}) {
  const grid = cardGrid(items.length);

  return (
    <section className="px-6 py-28 sm:px-10 lg:px-24 lg:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 className="mt-6 font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,6vw,5.5rem)]">
              {heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
            <p className="text-lg leading-relaxed text-white/70">{intro}</p>
          </Reveal>
        </div>

        <ul className={`grid grid-cols-1 gap-5 ${grid.list}`}>
          {items.map((item, index) => {
            const body = (
              <>
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#FFE100]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-12 block font-light uppercase leading-tight tracking-[0.04em] text-xl text-white">
                  {item.title}
                </span>
                <span className="mt-4 block text-[15px] leading-relaxed text-white/60">
                  {item.description}
                </span>
              </>
            );
            return (
              <li key={item.title} className={`${grid.item(index)} h-full`}>
                <Reveal delay={index * 0.08} className="h-full">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="group relative flex h-full flex-col rounded-[24px] border border-white/10 p-8 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.04]"
                    >
                      {body}
                      <span className="mt-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#FFE100] group-hover:bg-[#FFE100] group-hover:text-black">
                        →
                      </span>
                    </Link>
                  ) : (
                    <div className="flex h-full flex-col rounded-[24px] border border-white/10 p-8">
                      {body}
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
