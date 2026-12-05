import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import BlogHeroCarousel from "@/components/blog/BlogHeroCarousel";
import BlogList from "@/components/blog/BlogList";
import { BLOG_POSTS, getFeaturedPosts } from "@/lib/blog";
import { pageThemeStyle } from "@/lib/theme";

export const metadata: Metadata = withSocial("/blog", {
  title: "Blog — Stories, Achievements & Insights — ByRoice",
  description:
    "News, achievements, launches and insights from ByRoice across real estate, capital, software and AI, and brand and venture building.",
});

const H2 =
  "font-extralight uppercase leading-[1.02] tracking-[0.03em] text-[clamp(2rem,4.8vw,4.6rem)]";
const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

export default function BlogPage() {
  return (
    <div style={pageThemeStyle("blog")} className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <BlogHeroCarousel posts={getFeaturedPosts()} />

        <section className="px-6 py-28 sm:px-10 lg:px-24 lg:py-36">
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <SectionLabel>The ByRoice Journal</SectionLabel>
            </Reveal>
            <ScrollRevealText
              text="Achievements, launches and the thinking behind our work across real estate, capital, software and ventures."
              className="mt-8 max-w-6xl font-extralight leading-[1.18] text-white text-[clamp(1.65rem,3.4vw,3rem)]"
            />
          </div>
        </section>

        <section id="stories" className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-24">
            <Reveal className="mb-12 lg:mb-14">
              <SectionLabel tone="dark">Latest</SectionLabel>
              <h2 className={`${H2} mt-6 text-black`}>All Stories</h2>
            </Reveal>
            <BlogList posts={BLOG_POSTS} />
          </div>
        </section>

        <SolutionsContactSection
          label="Get in Touch"
          heading="Have a story, venture or mandate to discuss?"
          description="Connect directly with ByRoice to discuss an engagement, a partnership or a conversation."
          buttonLabel="Start a Conversation"
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
