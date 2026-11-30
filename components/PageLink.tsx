"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type PageLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Next's <Link> ignores a click when the URL already ends in the same #hash,
 * so a second click on "Discuss a Project" would do nothing. Links to an
 * anchor on the current page — "#cta", or "/services#create" while already on
 * /services — therefore render a plain <a href="#…">, which the browser always
 * scrolls; every other href goes through <Link> for client-side navigation.
 */
export default function PageLink({ href, ...props }: PageLinkProps) {
  const pathname = usePathname();
  const hashIndex = href.indexOf("#");

  if (hashIndex !== -1) {
    const path = href.slice(0, hashIndex);
    if (path === "" || path === pathname) {
      return <a href={href.slice(hashIndex)} {...props} />;
    }
  }
  return <Link href={href} {...props} />;
}
