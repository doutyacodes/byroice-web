import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import Ticker from "@/components/gcc/Ticker";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import WorkShowcase from "@/components/our-work/WorkShowcase";
import { WORK_INTRO } from "@/lib/ourWork";

export const metadata: Metadata = {
  title: "Our Work — ByRoice",
  description:
    "A selection of client-commissioned mandates and independently originated projects undertaken by ByRoice across Create, Transform, and Revive.",
};

const WORK_TICKER = [
  "Create",
  "Transform",
  "Revive",
  "Client Mandates",
  "Proprietary Ventures",
  "Confidential Restructurings",
  "19 Selected Engagements",
];

export default function OurWorkPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <SolutionsSplitHero
          eyebrow="Our Work"
          title="Selected Mandates"
          subtitle={WORK_INTRO}
          image="https://images.unsplash.com/photo-1652081575943-873df8195c1c"
          imageAlt="Contemporary steel and glass architectural development representing ByRoice mandates"
          actions={[
            { label: "Explore Mandates", href: "#mandates", variant: "primary" },
            { label: "Explore Services", href: "/services", variant: "secondary" },
          ]}
        />

        <WorkShowcase />

        <div className="py-16">
          <Ticker words={WORK_TICKER} />
        </div>

        <SolutionsContactSection
          label="Commission a Mandate"
          heading="Have an asset, venture, or transformation requirement?"
          description="Whether creating a new business from zero, transforming an operating enterprise, or recovering trapped value in a confidential situation — speak directly with ByRoice."
          buttonLabel="Start a Conversation"
          buttonHref="/company#contact"
        />
      </main>

      <Footer />
    </div>
  );
}
