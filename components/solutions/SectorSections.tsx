import Link from "next/link";
import ApproachSteps from "@/components/gcc/ApproachSteps";
import ExpandList from "@/components/gcc/ExpandList";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import type {
  SectorCapability,
  SectorEngagement,
  SectorFeatureBlock,
  SectorFeatureItem,
  SectorFocusArea,
  SectorStage,
} from "@/lib/sectors";

/**
 * Building blocks for the sector pages, in the same editorial style as the
 * Solutions pages: black bands and warm-grey bands with rounded corners.
 */

export type Tone = "black" | "warm";

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2.1rem,4.6vw,4.6rem)]";
const SECTION = "px-6 sm:px-10 lg:px-24";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS = "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

/** A full-width band; the warm one has the rounded corners used across the site. */
export function Band({
  tone,
  id,
  children,
}: {
  tone: Tone;
  id?: string;
  children: React.ReactNode;
}) {
  if (tone === "warm") {
    return (
      <section id={id} className={`${WARM} ${WARM_CORNERS} scroll-mt-24 overflow-hidden`}>
        <div className={`${SECTION} mx-auto max-w-[1600px] py-24 lg:py-32`}>{children}</div>
      </section>
    );
  }
  return (
    <section id={id} className={`${SECTION} scroll-mt-24 py-28 lg:py-36`}>
      <div className="mx-auto max-w-[1600px]">{children}</div>
    </section>
  );
}

const isWarm = (tone: Tone) => tone === "warm";

function Heading({ eyebrow, heading, tone }: { eyebrow?: string; heading: string; tone: Tone }) {
  return (
    <>
      {eyebrow && <SectionLabel tone={isWarm(tone) ? "dark" : "light"}>{eyebrow}</SectionLabel>}
      <h2 className={`${H2} ${eyebrow ? "mt-6" : ""} ${isWarm(tone) ? "text-black" : "text-white"}`}>{heading}</h2>
    </>
  );
}

/** Opening statement and the paragraphs that follow it. */
export function SectorOverview({ paragraphs }: { paragraphs: string[] }) {
  const [statement, ...rest] = paragraphs;
  return (
    <section className={`${SECTION} py-28 lg:py-40`}>
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>Overview</SectionLabel>
        </Reveal>
        <ScrollRevealText
          text={statement}
          className="mt-10 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.75rem,3.8vw,3.4rem)]"
        />
        {rest.length > 0 && (
          <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 lg:mt-28 lg:gap-14">
            {rest.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.1} className="border-t border-white/15 pt-6">
                <p className="text-base leading-relaxed text-white/70 lg:text-lg">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** "Our Focus Areas": black cards on a warm band. */
export function SectorFocus({
  heading,
  areas,
  tone,
}: {
  heading: string;
  areas: SectorFocusArea[];
  tone: Tone;
}) {
  return (
    <Band tone={tone}>
      <Reveal className="mb-14 lg:mb-16">
        <Heading eyebrow="Focus" heading={heading} tone={tone} />
      </Reveal>
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {areas.map((area, index) => (
          <li key={area.title} className="h-full">
            <Reveal delay={(index % 3) * 0.07} className="h-full">
              <Card tone={tone}>
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-xl text-white sm:text-2xl">
                  {area.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/75">{area.scope}</p>
                {area.approach && (
                  <p className="mt-4 border-t border-white/15 pt-4 text-[15px] leading-relaxed text-white/65">
                    {area.approach}
                  </p>
                )}
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Band>
  );
}

/** Black card on a warm band; a quiet outlined card on a black band. */
function Card({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <div
      className={`relative h-full rounded-[22px] rounded-tr-[48px] p-8 sm:p-9 ${
        isWarm(tone)
          ? "bg-black text-white shadow-xl shadow-black/20"
          : "border border-white/12 bg-white/[0.03] text-white transition-colors duration-300 hover:border-accent/45"
      }`}
    >
      {children}
    </div>
  );
}

/** The capabilities, as an expandable list on black. */
export function SectorCapabilitiesList({
  heading,
  items,
}: {
  heading: string;
  items: SectorCapability[];
}) {
  return (
    <Band tone="black" id="capabilities">
      <Reveal className="mb-14 lg:mb-16">
        <Heading eyebrow="What we do" heading={heading} tone="black" />
      </Reveal>
      <Reveal>
        <ExpandList items={items} />
      </Reveal>
    </Band>
  );
}

/** "Create. Transform. Revive." and similar stage lists, as the scroll-fill timeline. */
export function SectorStages({
  heading,
  intro,
  items,
  closing,
}: {
  heading: string;
  intro?: string;
  items: SectorStage[];
  closing?: string;
}) {
  return (
    <Band tone="warm">
      <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Heading eyebrow="Process" heading={heading} tone="warm" />
        </Reveal>
        {intro && (
          <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
            <p className="text-lg leading-relaxed text-black/75">{intro}</p>
          </Reveal>
        )}
      </div>
      <ApproachSteps steps={items} />
      {closing && (
        <Reveal className="mt-16 lg:mt-24">
          <p className="border-t border-black/15 pt-8 font-extralight leading-snug text-black text-[clamp(1.3rem,2.4vw,2.1rem)]">
            {closing}
          </p>
        </Reveal>
      )}
    </Band>
  );
}

/** Engagement models as cards on black. */
export function SectorEngagements({
  heading,
  intro,
  items,
  closing,
}: {
  heading: string;
  intro?: string;
  items: SectorEngagement[];
  closing?: string;
}) {
  return (
    <Band tone="black">
      <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Heading eyebrow="How we engage" heading={heading} tone="black" />
        </Reveal>
        {intro && (
          <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
            <p className="text-lg leading-relaxed text-white/70">{intro}</p>
          </Reveal>
        )}
      </div>
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.title} className="h-full">
            <Reveal delay={(index % 4) * 0.06} className="h-full">
              <Card tone="black">
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-light uppercase leading-tight tracking-[0.04em] text-lg text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/70">{item.description}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
      {closing && (
        <Reveal className="mt-14 max-w-4xl space-y-4 border-t border-white/15 pt-8">
          {closing.split("\n\n").map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-white/70 lg:text-lg">
              {paragraph}
            </p>
          ))}
        </Reveal>
      )}
    </Band>
  );
}

/** "Starting points" chips, used by sectors that have them. */
export function SectorStartingPoints({
  heading,
  lead,
  items,
  tone,
}: {
  heading: string;
  lead: string;
  items: string[];
  tone: Tone;
}) {
  return (
    <Band tone={tone}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Heading eyebrow="Starting points" heading={heading} tone={tone} />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <p className={`text-lg leading-relaxed ${isWarm(tone) ? "text-black/75" : "text-white/75"}`}>{lead}</p>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {items.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-3.5 border-b pb-3 text-base leading-relaxed ${
                  isWarm(tone) ? "border-black/15 text-black/80" : "border-white/15 text-white/80"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${isWarm(tone) ? "bg-black" : "bg-accent"}`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}

function FeatureCard({ item, number, tone }: { item: SectorFeatureItem; number?: string; tone: Tone }) {
  const paragraphs = item.description.split("\n\n");
  return (
    <Card tone={tone}>
      {number && <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">{number}</span>}
      <h3
        className={`font-light uppercase leading-tight tracking-[0.04em] text-xl text-white sm:text-2xl ${number ? "mt-5" : ""}`}
      >
        {item.title}
      </h3>
      {item.tagline && (
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{item.tagline}</p>
      )}
      {paragraphs.map((paragraph, index) => (
        <p
          key={paragraph}
          className={`text-[15px] leading-relaxed ${index === 0 ? "mt-4 text-white/80" : "mt-3 text-white/70"}`}
        >
          {paragraph}
        </p>
      ))}
      {item.bullets && item.bullets.length > 0 && (
        <div className="mt-5">
          {item.bulletsLabel && (
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-accent/90">
              {item.bulletsLabel}
            </p>
          )}
          <ul className="space-y-2">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-sm text-white/75">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {item.closing &&
        item.closing.split("\n\n").map((paragraph) => (
          <p key={paragraph} className="mt-5 text-[15px] leading-relaxed text-white/65">
            {paragraph}
          </p>
        ))}
      {item.link && (
        <Link
          href={item.link.href}
          className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-accent transition-colors hover:text-white"
        >
          {item.link.label}
          <span aria-hidden="true">→</span>
        </Link>
      )}
      {item.href && (
        <Link
          href={item.href}
          className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-accent after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:content-['']"
        >
          Explore <span aria-hidden="true">→</span>
        </Link>
      )}
    </Card>
  );
}

/** A free-form block: heading, intro, optional bullets, cards, closing line and link. */
export function SectorFeature({ block, tone }: { block: SectorFeatureBlock; tone: Tone }) {
  const warm = isWarm(tone);
  const intro = block.intro ?? [];
  const textMuted = warm ? "text-black/75" : "text-white/75";

  return (
    <Band tone={tone}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className={intro.length ? "lg:col-span-5" : "lg:col-span-12"}>
          <Heading eyebrow={block.eyebrow} heading={block.heading} tone={tone} />
        </Reveal>
        {intro.length > 0 && (
          <div className="space-y-5 lg:col-span-7 lg:self-end">
            {intro.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.07}>
                <p
                  className={`text-lg leading-relaxed ${
                    index === intro.length - 1 && intro.length > 1
                      ? warm
                        ? "font-medium text-black"
                        : "font-medium text-white"
                      : textMuted
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {block.bullets && block.bullets.length > 0 && (
        <Reveal className="mt-12">
          {block.bulletsLabel && (
            <p
              className={`mb-4 text-[11px] font-bold uppercase tracking-[0.18em] ${warm ? "text-black/70" : "text-accent/90"}`}
            >
              {block.bulletsLabel}
            </p>
          )}
          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 xl:grid-cols-3">
            {block.bullets.map((bullet) => (
              <li
                key={bullet}
                className={`flex items-start gap-3 border-b py-3.5 text-[15px] leading-relaxed ${
                  warm ? "border-black/15 text-black/80" : "border-white/15 text-white/80"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${warm ? "bg-black" : "bg-accent"}`}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {block.items.length > 0 && (
        <ul
          className={`mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 ${
            block.items.length === 4 || block.items.length === 2 ? "" : "xl:grid-cols-3"
          }`}
        >
          {block.items.map((item, index) => (
            <li key={item.title} className="h-full">
              <Reveal delay={(index % 3) * 0.07} className="h-full">
                <FeatureCard
                  item={item}
                  number={block.numbered ? String(index + 1).padStart(2, "0") : undefined}
                  tone={tone}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      {block.closing && (
        <Reveal className="mt-14">
          <div className={`max-w-4xl space-y-4 border-t pt-8 ${warm ? "border-black/20" : "border-white/15"}`}>
            {block.closing.split("\n\n").map((paragraph) => (
              <p
                key={paragraph}
                className={`font-extralight leading-snug text-[clamp(1.2rem,2.1vw,1.8rem)] ${warm ? "text-black" : "text-white"}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      )}

      {block.link && (
        <Reveal className="mt-10">
          <Link
            href={block.link.href}
            className={`group inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] ${
              warm ? "text-black" : "text-white"
            }`}
          >
            {block.link.label}
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black ${
                warm ? "border-black/30" : "border-white/30"
              }`}
            >
              →
            </span>
          </Link>
        </Reveal>
      )}
    </Band>
  );
}
