import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import WorkShowcase from "@/components/our-work/WorkShowcase";
import { OUR_WORK } from "@/lib/ourWork";
import { pageThemeStyle } from "@/lib/theme";

/** The Our Work page: every mandate and venture in one portfolio. */
export default function OurWorkPage() {
  return (
    <div style={pageThemeStyle("our-work")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <SolutionsSplitHero
          title={OUR_WORK.heading}
          subtitle={`${OUR_WORK.intro}\n\n${OUR_WORK.note}`}
          image={OUR_WORK.hero.image}
          imageAlt={OUR_WORK.hero.imageAlt}
        />

        <WorkShowcase />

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
