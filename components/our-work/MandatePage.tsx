import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import WorkShowcase from "@/components/our-work/WorkShowcase";
import { getWorkSection, type MandateGroupId } from "@/lib/ourWork";
import { pageThemeStyle } from "@/lib/theme";

/** The page for one group of mandates, listed under "Our Work" in the menus. */
export default function MandatePage({ sectionId }: { sectionId: MandateGroupId }) {
  const section = getWorkSection(sectionId);
  const other = getWorkSection(sectionId === "client" ? "independent" : "client");

  return (
    <div
      style={pageThemeStyle(sectionId === "client" ? "our-work-client" : "our-work-independent")}
      className="relative min-h-screen bg-black text-white"
    >
      <SmoothScroll />
      <Navbar />

      <main>
        <SolutionsSplitHero
          title={section.heading}
          subtitle={section.intro}
          image={section.hero.image}
          imageAlt={section.hero.imageAlt}
          actions={
            sectionId === "client"
              ? undefined
              : [
                  { label: "Explore Mandates", href: "#mandates", variant: "primary" },
                  { label: other.heading, href: other.href, variant: "secondary" },
                ]
          }
        />

        <WorkShowcase sectionId={sectionId} />

        <SolutionsContactSection
          label="Commission a Mandate"
          heading="Have an asset, venture, or transformation requirement?"
          description="Whether commissioning a confidential Client Mandate or exploring collaboration around an Independent Mandate — connect directly with ByRoice."
          buttonLabel="Start a Conversation"
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
