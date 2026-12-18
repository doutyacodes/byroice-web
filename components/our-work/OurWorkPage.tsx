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
          subtitle={OUR_WORK.intro}
          image={OUR_WORK.hero.image}
          imageAlt={OUR_WORK.hero.imageAlt}
        />

        <WorkShowcase />

        <SolutionsContactSection
          label="Start a Conversation"
          heading="Have an asset, venture, or transformation requirement?"
          description="Whether you are commissioning a confidential mandate or exploring collaboration around one of our ventures — connect directly with ByRoice."
          buttonLabel="Start a Conversation"
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
