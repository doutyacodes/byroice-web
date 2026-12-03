import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import CareersHero from "@/components/careers/Hero";
import CareerPathways from "@/components/careers/CareerPathways";
import WhoBelongsHere from "@/components/careers/WhoBelongsHere";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/careers", {
  title: "Careers — ByRoice",
  description:
    "Choose how you want to build. Not everyone joins ByRoice in the same way.",
});

export default function CareersPage() {
  return (
    <div style={pageThemeStyle("careers")} className="relative min-h-screen bg-black">
      <PremiumBackground />
      <Navbar />

      <main className="relative z-10">
        <CareersHero />
        <CareerPathways />
        <WhoBelongsHere />
      </main>

      <Footer />
    </div>
  );
}
