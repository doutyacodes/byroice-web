import type { Metadata } from "next";
import MandatePage from "@/components/our-work/MandatePage";
import { getWorkSection } from "@/lib/ourWork";

const section = getWorkSection("independent");

export const metadata: Metadata = {
  title: `${section.heading} — Our Work — ByRoice`,
  description: section.intro,
};

export default function IndependentMandatePage() {
  return <MandatePage sectionId="independent" />;
}
