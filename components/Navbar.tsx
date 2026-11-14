import NavbarClient from "./NavbarClient";
import { SECTOR_PAGES } from "@/lib/sectors";

/**
 * Server wrapper for the site navigation. It reads the sector list here so
 * that only each sector's name and slug reach the browser, not the full page
 * content in lib/sectors.ts. New sector pages appear in the menu automatically.
 */
export default function Navbar() {
  const sectors = SECTOR_PAGES.map(({ name, slug }) => ({ name, slug }));
  return <NavbarClient sectors={sectors} />;
}
