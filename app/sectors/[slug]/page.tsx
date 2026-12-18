import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import SectorHero from "@/components/sectors/SectorHero";
import FocusAreas from "@/components/sectors/FocusAreas";
import SectorCapabilities from "@/components/sectors/SectorCapabilities";
import LifecycleStages from "@/components/sectors/LifecycleStages";
import FeatureSection from "@/components/sectors/FeatureSection";
import WaysToWork from "@/components/services/WaysToWork";
import WhoShouldApproach from "@/components/services/WhoShouldApproach";
import ServicesCTA from "@/components/services/CTA";
import { SECTOR_PAGES, getSectorPage, type SectorFeatureBlock } from "@/lib/sectors";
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

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSectorPage(slug);
  if (!sector) notFound();

  const extras = sector.extraSections ?? {};
  // Extra sections alternate a faint background, starting as told.
  const renderExtras = (blocks: SectorFeatureBlock[] = [], startTinted: boolean) =>
    blocks.map((block, index) => (
      <FeatureSection
        key={block.heading}
        block={block}
        tinted={startTinted === (index % 2 === 0)}
      />
    ));

  return (
    <div style={pageThemeStyle(sectorThemeKey(slug))} className="relative min-h-screen bg-black">
      <PremiumBackground />
      <Navbar />

      <main className="relative z-10">
        <SectorHero
          name={sector.name}
          subtitle={sector.hero.subtitle}
          paragraphs={sector.hero.paragraphs}
        />
        {renderExtras(extras.afterHero, true)}
        <FocusAreas heading={sector.focus.heading} areas={sector.focus.areas} />
        {renderExtras(extras.afterFocus, true)}
        {sector.capabilities && (
          <SectorCapabilities
            heading={sector.capabilities.heading}
            items={sector.capabilities.items}
          />
        )}
        {/* Capabilities is tinted, so what follows starts untinted. */}
        {renderExtras(extras.afterCapabilities, false)}
        <LifecycleStages
          heading={sector.stages.heading}
          intro={sector.stages.intro}
          items={sector.stages.items}
          closing={sector.stages.closing}
        />
        {renderExtras(extras.afterStages, true)}
        <WaysToWork
          title={sector.engagements.heading}
          ways={sector.engagements.items}
          intro={sector.engagements.intro}
          closing={sector.engagements.closing}
        />
        {renderExtras(extras.afterEngagements, false)}
        {sector.startingPoints && (
          <WhoShouldApproach
            title={sector.startingPoints.heading}
            intro={null}
            lead={sector.startingPoints.lead}
            items={sector.startingPoints.items}
            actions={[
              {
                label: sector.startingPoints.ctaLabel,
                href: "#cta",
                variant: "primary",
              },
            ]}
          />
        )}
        <ServicesCTA
          eyebrow={sector.cta.eyebrow}
          title={sector.cta.title}
          description={sector.cta.description}
          tagline={sector.cta.tagline}
          buttonLabel={sector.cta.buttonLabel}
          buttonHref={sector.cta.buttonHref}
        />
      </main>

      <Footer />
    </div>
  );
}
