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
  /** For a long list: three rows across the full panel width, without the outline wordmark. */
  wide?: boolean;
  /** Optional "see everything" link shown at the bottom of a dropdown. */
  overview?: { label: string; href: string };
  /** Kept in the structure but left out of the navbar and footer for now. */
  hidden?: boolean;
}

const ALL_SECTIONS: NavSection[] = [
  {
    label: "Services",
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
    wide: true,
    children: [
      { label: "Real Estate Solutions", href: "/solutions/real-estate" },
      { label: "Private Capital Solutions", href: "/solutions/capital" },
      { label: "Software & AI Solutions", href: "/solutions/software-ai" },
      { label: "Market Entry & GCC Solutions", href: "/solutions/gcc" },
      { label: "Food & Beverage Solutions", href: "/sectors/food-beverage" },
      { label: "Sports, Media & Entertainment Solutions", href: "/sectors/sports-events" },
      { label: "Tourism & Hospitality Solutions", href: "/sectors/tourism" },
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
    href: "/our-work",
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
