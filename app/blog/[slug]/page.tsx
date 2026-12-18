import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { withSocial, SITE } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/gcc/SmoothScroll";
import { Reveal, SectionLabel } from "@/components/gcc/Reveal";
import SolutionsContactSection from "@/components/solutions/SolutionsContactSection";
import {
  BLOG_POSTS,
  formatBlogDate,
  getBlogPost,
  getRelatedPosts,
  type BlogBlock,
} from "@/lib/blog";
import { pageThemeStyle } from "@/lib/theme";

// Only posts defined in lib/blog.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const base = withSocial(`/blog/${slug}`, {
    title: `${post.title} — ByRoice`,
    description: post.excerpt,
  });
  const image = { url: post.image, alt: post.imageAlt };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, images: [image] },
    twitter: { ...base.twitter, images: [image.url] },
  };
}

const WARM = "bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black";
const WARM_CORNERS =
  "rounded-tr-[64px] rounded-bl-[64px] sm:rounded-tr-[100px] sm:rounded-bl-[100px]";

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-14 font-extralight uppercase leading-tight tracking-[0.03em] text-white text-[clamp(1.6rem,3vw,2.4rem)]">
          {block.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote className="my-12 border-l-2 border-accent pl-6 sm:pl-8">
          <p className="font-extralight leading-snug text-white text-[clamp(1.4rem,2.6vw,2.1rem)]">
            “{block.text}”
          </p>
          {block.cite && (
            <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {block.cite}
            </footer>
          )}
        </blockquote>
      );
    case "list":
      return (
        <ul className="mt-6 space-y-3.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3.5 text-lg leading-relaxed text-white/80">
              <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="mt-6 text-lg leading-[1.8] text-white/80 first:mt-0">{block.text}</p>;
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <div style={pageThemeStyle("blog")} className="relative min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SmoothScroll />
      <Navbar />

      <main>
        {/* Hero: full image with title */}
        <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/20" />

          <div className="mx-auto w-full max-w-[1600px] px-6 pb-16 pt-32 sm:px-10 lg:px-24 lg:pb-24">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-accent"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              All stories
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="rounded-full bg-accent px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black">
                {post.category}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">
                {formatBlogDate(post.date)} · {post.readMinutes} min read
              </span>
            </div>
            <h1 className="mt-6 max-w-5xl font-extralight uppercase leading-[1.04] tracking-[0.02em] text-white text-[clamp(2rem,5vw,4.6rem)]">
              {post.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">{post.excerpt}</p>
          </div>
        </section>

        {/* Article */}
        <section className="px-6 py-24 sm:px-10 lg:px-24 lg:py-32">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <div className="space-y-8 border-t border-white/15 pt-8 lg:sticky lg:top-32">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Published</p>
                  <p className="mt-2 text-white/85">{formatBlogDate(post.date)}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Reading time</p>
                  <p className="mt-2 text-white/85">{post.readMinutes} minutes</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Topics</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-white/75">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8 lg:col-start-5 xl:col-span-7">
              {post.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
              <div className="mt-16 border-t border-white/15 pt-8">
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-4 rounded-full border border-white/30 py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-accent"
                >
                  <span>Back to all stories</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:-translate-x-0.5">
                    ←
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Related */}
        <section className={`${WARM} ${WARM_CORNERS} overflow-hidden py-24 lg:py-32`}>
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-24">
            <Reveal className="mb-12">
              <SectionLabel tone="dark">Keep Reading</SectionLabel>
              <h2 className="mt-6 font-extralight uppercase leading-[1.02] tracking-[0.03em] text-black text-[clamp(2rem,4.8vw,4.6rem)]">
                More Stories
              </h2>
            </Reveal>
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {related.map((item, i) => (
                <li key={item.slug} className="h-full">
                  <Reveal delay={i * 0.07} className="h-full">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[24px] rounded-tr-[56px] bg-black text-white shadow-xl shadow-black/20 transition-transform duration-500 hover:-translate-y-1.5"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-[900ms] group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{item.category}</p>
                      <h3 className="mt-3 text-lg font-light uppercase leading-snug tracking-[0.03em]">{item.title}</h3>
                      <span className="mt-auto pt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 transition-colors group-hover:text-accent">
                        Read more →
                      </span>
                    </div>
                  </Link>
                </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SolutionsContactSection
          label="Get in Touch"
          heading="Let's talk about your next move"
          description="Connect directly with ByRoice to discuss an engagement, a partnership or a conversation."
          buttonLabel="Start a Conversation"
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
