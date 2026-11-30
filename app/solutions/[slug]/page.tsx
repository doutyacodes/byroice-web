import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumBackground from "@/components/PremiumBackground";
import ServicesCTA from "@/components/services/CTA";
import { cardGrid } from "@/components/sectors/cardGrid";
import { SOLUTION_PAGES, getSolutionPage } from "@/lib/solutions";

// Only solutions with content in lib/solutions.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) return {};
  return { title: `${page.name} — ByRoice`, description: page.metaDescription };
}

// Six groups sit three across on wide screens; other counts use the shared
// balanced grid (five: three over two, four: two by two).
function groupGrid(count: number) {
  if (count % 3 === 0 && count > 3) {
    return { list: "md:grid-cols-2 xl:grid-cols-3", item: () => "" };
  }
  return cardGrid(count);
}

function Bullets({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`mt-6 grid grid-cols-1 gap-x-10 gap-y-3.5 ${columns ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start text-[15px] leading-relaxed text-white/75">
          <span className="mr-3.5 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]/70" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) notFound();

  const [lead, ...rest] = page.intro;
  const grid = groupGrid(page.groups.length);
  const featured = page.featured;

  return (
    <div className="relative min-h-screen bg-black">
      <PremiumBackground />
      <Navbar />

      <main className="relative z-10">
        {/* Hero */}
        <section className="px-6 pb-12 pt-16 sm:px-10 sm:pt-20 lg:px-24 lg:pb-16 lg:pt-28">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center text-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-[#FFE100]/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE100]/80">
                Solutions
              </span>
              <span className="h-px w-8 bg-[#FFE100]/50" />
            </div>
            <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              {page.name}
            </h1>
            <p className="mt-7 max-w-3xl text-lg font-medium leading-relaxed text-[#FFE100]/90 sm:text-xl">
              {lead}
            </p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Capability groups */}
        <section className="px-6 py-20 sm:px-10 lg:px-24 lg:py-24">
          <ul className={`mx-auto grid max-w-[1600px] grid-cols-1 gap-6 ${grid.list}`}>
            {page.groups.map((group, index) => (
              <li
                key={group.title}
                className={`${grid.item(index)} relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-lg shadow-black/40 backdrop-blur-sm transition-[border-color] duration-300 hover:border-[#FFE100]/35 sm:p-10`}
              >
                <h2 className="text-2xl font-semibold text-white">{group.title}</h2>
                <Bullets items={group.items} />
              </li>
            ))}
          </ul>
        </section>

        {/* Featured block, e.g. Asset Classes or Independent Sponsorship */}
        {featured && (
          <section className="bg-white/[0.01] px-6 py-20 sm:px-10 lg:px-24 lg:py-28">
            <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-5xl">
                  {featured.title}
                </h2>
                {featured.intro?.map((paragraph) => (
                  <p key={paragraph} className="mt-6 text-lg leading-relaxed text-white/70">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="rounded-3xl border border-[#FFE100]/20 bg-[#FFE100]/[0.04] p-8 sm:p-10 lg:col-span-7">
                {featured.lead && (
                  <p className="text-lg font-medium text-[#FFE100]/90">{featured.lead}</p>
                )}
                <Bullets items={featured.items} columns />
                {featured.closing && (
                  <p className="mt-8 border-t border-white/10 pt-6 text-base leading-relaxed text-white/80">
                    {featured.closing}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Engagement Model */}
        <section className={`px-6 py-20 sm:px-10 lg:px-24 lg:py-28 ${featured ? "" : "bg-white/[0.01]"}`}>
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:col-span-5 xl:text-5xl">
              Engagement Model
            </h2>
            <div className="space-y-5 lg:col-span-6 lg:col-start-7 lg:mt-3">
              {page.engagementModel.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-lg leading-relaxed ${
                    index === page.engagementModel.length - 1
                      ? "font-medium text-[#FFE100]/90"
                      : "text-white/70"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <ServicesCTA
          eyebrow={page.name}
          title="Discuss a Mandate"
          description={page.cta.description}
          buttonLabel="Contact ByRoice"
          buttonHref="/company#contact"
        />
      </main>

      <Footer />
    </div>
  );
}
