import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import OurWorkPage from "@/components/our-work/OurWorkPage";
import { OUR_WORK } from "@/lib/ourWork";

export const metadata: Metadata = withSocial("/our-work", {
  title: `${OUR_WORK.heading} — ByRoice`,
  description: `${OUR_WORK.intro} ${OUR_WORK.note}`,
});

export default function Page() {
  return <OurWorkPage />;
}
