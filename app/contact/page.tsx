import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import SolutionsSplitHero from "@/components/solutions/SolutionsSplitHero";
import ContactForm from "@/components/company/ContactForm";
import { CONTACT_DETAILS } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact Us — ByRoice",
  description:
    "Contact ByRoice in Bengaluru, India — enquiries for audits, strategic advisory, venture creation, transformation, asset revival and research collaboration.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <SmoothScroll />
      <Navbar />

      <main>
        <SolutionsSplitHero
          breadcrumb={[{ label: "Company", href: "/company" }, { label: "Contact Us" }]}
          title="Contact Us"
          subtitle="Connect with ByRoice to discuss new mandates, asset opportunities, research collaborations or strategic partnerships."
          image={CONTACT_DETAILS.heroImage}
          imageAlt={CONTACT_DETAILS.heroImageAlt}
          actions={[
            { label: "Send a Message", href: "#contact", variant: "primary" },
            { label: "About ByRoice", href: "/company", variant: "secondary" },
          ]}
        />

        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
