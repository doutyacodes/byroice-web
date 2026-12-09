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

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface NavSection {
  label: string;
  /** Where the section heading itself leads (footer heading, or a plain navbar link). */
  href?: string;
  /** Sub-links; a section with children becomes a dropdown in the navbar. */
  children?: NavItem[];
  /** Grouped sub-links rendered side-by-side by category inside the mega-menu. */
  groups?: NavGroup[];
  /** Number of rows per column inside the flat desktop grid dropdown. */
  gridRows?: 2 | 3;
  /** Optional "see everything" link shown at the bottom of a dropdown. */
  overview?: { label: string; href: string };
  /** Kept in the structure but left out of the navbar and footer for now. */
  hidden?: boolean;
}

const ALL_SECTIONS: NavSection[] = [
  {
    label: "Services",
    href: "/services",
    groups: [
      {
        label: "Assessment",
        items: [{ label: "Audit", href: "/services/audit" }],
      },
      {
        label: "Strategy",
        items: [{ label: "Advisory", href: "/services/advisory" }],
      },
      {
        label: "Execution",
        items: [
          { label: "Create", href: "/services/create" },
          { label: "Transform", href: "/services/transform" },
          { label: "Revive", href: "/services/revive" },
          { label: "Manage", href: "/services/manage" },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    gridRows: 2,
    children: [
      { label: "Real Estate Solutions", href: "/solutions/real-estate" },
      { label: "Capital Solutions", href: "/solutions/capital" },
      { label: "Software & AI Solutions", href: "/solutions/software-ai" },
      { label: "GCC Solutions", href: "/solutions/gcc" },
    ],
  },
  {
    label: "Research",
    gridRows: 2,
    children: [
      { label: "Publications", href: "/research/publications" },
      { label: "Frameworks", href: "/research/frameworks" },
    ],
  },
  {
    label: "Our Work",
    gridRows: 2,
    children: [
      { label: "Client Mandates", href: "/our-work/client-mandate" },
      { label: "Independent Mandates", href: "/our-work/independent-mandate" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    gridRows: 2,
    children: [
      { label: "About Us", href: "/company" },
      { label: "Our Story", href: "/company/story" },
      { label: "Our Approach", href: "/company/approach" },
      { label: "Leadership", href: "/company/leadership" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** The sections the navbar and footer actually show. */
export const SITE_NAV: NavSection[] = ALL_SECTIONS.filter((section) => !section.hidden);
