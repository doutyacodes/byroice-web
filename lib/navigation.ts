/**
 * The site's menu structure, shared by the navbar and the footer.
 *
 * An item without an `href` has no page yet: it is shown as plain,
 * non-clickable text until its page exists — add the `href` to enable it.
 */

export interface NavItem {
  label: string;
  href?: string;
}

export interface NavSection {
  label: string;
  /** Where the section heading itself leads (footer heading, or a plain navbar link). */
  href?: string;
  /** Sub-links; a section with children becomes a dropdown in the navbar. */
  children?: NavItem[];
  /** Optional "see everything" link shown at the bottom of a dropdown. */
  overview?: { label: string; href: string };
  /** Kept in the structure but left out of the navbar and footer for now. */
  hidden?: boolean;
}

const ALL_SECTIONS: NavSection[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Audit & Advisory", href: "/services/audit-advisory" },
      { label: "Create", href: "/services/create" },
      { label: "Transform", href: "/services/transform" },
      { label: "Revive", href: "/services/revive" },
    ],
  },
  {
    label: "Solutions",
    children: [
      { label: "Real Estate Solutions", href: "/solutions/real-estate" },
      { label: "Capital Solutions", href: "/solutions/capital" },
      { label: "Software & AI Solutions", href: "/solutions/software-ai" },
      { label: "GCC Solutions", href: "/solutions/gcc" },
    ],
  },
  {
    label: "Research",
    // Hidden for now; remove this line to show Research again.
    hidden: true,
    children: [
      { label: "Publications" },
      { label: "Indices" },
      { label: "Frameworks" },
      { label: "Rankings" },
    ],
  },
  { label: "Our Work", href: "/our-work" },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "About", href: "/company" },
      { label: "Our Approach" },
      { label: "Leadership" },
      { label: "Contact", href: "/company#contact" },
    ],
  },
];

/** The sections the navbar and footer actually show. */
export const SITE_NAV: NavSection[] = ALL_SECTIONS.filter((section) => !section.hidden);
