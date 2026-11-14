import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import ServicesHero from "@/components/services/Hero";
import OurServices from "@/components/services/OurServices";
import ExternalEngine from "@/components/services/ExternalEngine";
import ExpertiseGrid from "@/components/services/ExpertiseGrid";
import Sectors from "@/components/services/Sectors";
import WaysToWork from "@/components/services/WaysToWork";
import WhoShouldApproach from "@/components/services/WhoShouldApproach";
import ServicesCTA from "@/components/services/CTA";
import { SECTOR_PAGES } from "@/lib/sectors";

export const metadata: Metadata = {
  title: "Services — ByRoice",
  description:
    "We build what comes next. From the first idea to the full management of a business, asset or project.",
};

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-black">
      <PremiumBackground />
      <Navbar />

      <main className="relative z-10">
        <ServicesHero />
        <OurServices />
        <ExternalEngine />
        <ExpertiseGrid />
        <Sectors publishedSlugs={SECTOR_PAGES.map((sector) => sector.slug)} />
        <WaysToWork />
        <WhoShouldApproach />
        <ServicesCTA />
      </main>

      <Footer />
    </div>
  );
}
