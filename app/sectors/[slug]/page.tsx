import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import {
  SectorCapabilitiesList,
  SectorEngagements,
  SectorFeature,
  SectorFocus,
  SectorOverview,
  SectorStages,
  SectorStartingPoints,
  type Tone,
} from "@/components/solutions/SectorSections";
import { SECTOR_PAGES, getSectorPage } from "@/lib/sectors";
import { pageThemeStyle, sectorThemeKey } from "@/lib/theme";

// Only sectors with content in lib/sectors.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SECTOR_PAGES.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorPage(slug);
  if (!sector) return {};
  return withSocial(`/sectors/${slug}`, {
    title: `${sector.name} — ByRoice`,
    description: sector.metaDescription,
  });
}

/** One band of the page. `fixed` bands always use that tone; the others alternate. */
interface Band {
  key: string;
  fixed?: Tone;
  render: (tone: Tone) => ReactNode;
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSectorPage(slug);
  if (!sector) notFound();

  const extras = sector.extraSections ?? {};
  const blocks = (list: typeof extras.afterHero = [], prefix: string): Band[] =>
    list.map((block) => ({
      key: `${prefix}-${block.heading}`,
      render: (tone) => <SectorFeature block={block} tone={tone} />,
    }));

  const bands: Band[] = [
    ...blocks(extras.afterHero, "hero"),
    {
      key: "focus",
      render: (tone) => <SectorFocus heading={sector.focus.heading} areas={sector.focus.areas} tone={tone} />,
    },
    ...blocks(extras.afterFocus, "focus"),
    ...(sector.capabilities
      ? [
          {
            key: "capabilities",
            fixed: "black" as Tone,
            render: () => (
              <SectorCapabilitiesList
                heading={sector.capabilities!.heading}
                items={sector.capabilities!.items}
              />
            ),
          },
        ]
      : []),
    ...blocks(extras.afterCapabilities, "capabilities"),
    {
      key: "stages",
      fixed: "warm",
      render: () => (
        <SectorStages
          heading={sector.stages.heading}
          intro={sector.stages.intro}
          items={sector.stages.items}
          closing={sector.stages.closing}
        />
      ),
    },
    ...blocks(extras.afterStages, "stages"),
    {
      key: "engagements",
      fixed: "black",
      render: () => (
        <SectorEngagements
          heading={sector.engagements.heading}
          intro={sector.engagements.intro}
          items={sector.engagements.items}
          closing={sector.engagements.closing}
        />
      ),
    },
    ...blocks(extras.afterEngagements, "engagements"),
    ...(sector.startingPoints
      ? [
          {
            key: "starting-points",
            render: (tone: Tone) => (
              <SectorStartingPoints
                heading={sector.startingPoints!.heading}
                lead={sector.startingPoints!.lead}
                items={sector.startingPoints!.items}
                tone={tone}
              />
            ),
          },
        ]
      : []),
  ];

  // Alternate black and warm bands, never putting two warm bands side by side.
  let previous: Tone = "black"; // the overview band
  const toned = bands.map((band, index) => {
    let tone: Tone;
    if (band.fixed) {
      tone = band.fixed;
    } else {
      tone = previous === "warm" ? "black" : "warm";
      if (tone === "warm" && bands[index + 1]?.fixed === "warm") tone = "black";
    }
    previous = tone;
    return { band, tone };
  });

  return (
    <div style={pageThemeStyle(sectorThemeKey(slug))} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <SolutionsSplitHero
          title={sector.name}
          subtitle={sector.hero.subtitle}
          image={sector.image}
          imageAlt={sector.imageAlt}
        />
        <SectorOverview paragraphs={sector.hero.paragraphs} />

        {toned.map(({ band, tone }) => (
          <div key={band.key}>{band.render(tone)}</div>
        ))}

        <SolutionsContactSection
          label={sector.cta.eyebrow}
          heading={sector.cta.title}
          description={sector.cta.description}
          buttonLabel={sector.cta.buttonLabel ?? "Start a Conversation"}
          buttonHref={sector.cta.buttonHref ?? "/contact"}
          tagline={sector.cta.tagline}
        />
      </main>

      <Footer />
    </div>
  );
}
