import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { MANDATE_PAGES } from "@/lib/mandates";
import { SECTOR_PAGES } from "@/lib/sectors";
import { BUSINESSES } from "@/lib/businesses";

/** Every public page. Redirect-only routes (/our-work, /company/about, ...) are left out on purpose. */
const STATIC_PATHS = [
  "/",
  "/services/audit",
  "/services/advisory",
  "/solutions/real-estate",
  "/solutions/capital",
  "/solutions/software-ai",
  "/solutions/gcc",
  "/research/publications",
  "/research/frameworks",
  "/our-work",
  "/company",
  "/company/story",
  "/company/approach",
  "/company/leadership",
  "/careers",
  "/careers/lead",
  "/contact",
  "/blog",
  "/business",
  "/industries",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    ...STATIC_PATHS.map((path) => entry(path)),
    ...CASE_STUDIES.map((c) => entry(`/our-work/${c.slug}`)),
    ...MANDATE_PAGES.map((page) => entry(`/services/${page.slug}`)),
    ...SECTOR_PAGES.map((sector) => entry(`/sectors/${sector.slug}`)),
    ...BUSINESSES.map((business) => entry(`/business/${business.id}`)),
    ...BLOG_POSTS.map((post) => entry(`/blog/${post.slug}`, post.date)),
  ];
}
