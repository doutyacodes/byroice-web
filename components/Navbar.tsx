import NavbarClient from "./NavbarClient";
import { SITE_NAV, type NavSection } from "@/lib/navigation";
import { SECTOR_PAGES } from "@/lib/sectors";

/**
 * The Sectors dropdown (one link per page in lib/sectors.ts) is hidden for
 * now. Set this to true to show it again, right after Services.
 */
const SHOW_SECTORS_MENU = false;

function withSectorsMenu(nav: NavSection[]): NavSection[] {
  const sectors: NavSection = {
    label: "Sectors",
    children: SECTOR_PAGES.map(({ name, slug }) => ({
      label: name,
      href: `/sectors/${slug}`,
    })),
    overview: { label: "View all sectors", href: "/services#sectors" },
  };
  const after = nav.findIndex((section) => section.label === "Services") + 1;
  return [...nav.slice(0, after), sectors, ...nav.slice(after)];
}

/**
 * Server wrapper for the site navigation. Building the menu here keeps the
 * sector page content in lib/sectors.ts out of the browser bundle; only the
 * labels and links are passed down.
 */
export default function Navbar() {
  const sections = SHOW_SECTORS_MENU ? withSectorsMenu(SITE_NAV) : SITE_NAV;
  return <NavbarClient sections={sections} />;
}
