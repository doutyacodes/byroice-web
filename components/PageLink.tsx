import Link from "next/link";
import type { ComponentProps } from "react";

type PageLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Next's <Link> ignores a click when the URL already ends in the same #hash,
 * so a second click on "Discuss a Project" would do nothing. In-page anchors
 * therefore render a plain <a>, which the browser always scrolls; every other
 * href goes through <Link> for client-side navigation.
 */
export default function PageLink({ href, ...props }: PageLinkProps) {
  if (href.startsWith("#")) {
    return <a href={href} {...props} />;
  }
  return <Link href={href} {...props} />;
}
