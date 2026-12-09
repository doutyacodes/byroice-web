import type { CSSProperties } from "react";

export interface PageTheme {
  accent: string;
  accentRgb: string;
  accentInk: string;
  name: string;
}

/**
 * Per-page Black + Accent color system modeled on Thoma Bravo's restrained,
 * high-contrast token architecture (~90%+ black/white/pewter, vivid accent highlights).
 */
export const PAGE_THEMES = {
  home: {
    name: "Flagship Gold",
    accent: "#FFE100",
    accentRgb: "255, 225, 0",
    accentInk: "#000000",
  },
  // Solutions
  "software-ai": {
    name: "Tech Electric Blue",
    accent: "#38BDF8",
    accentRgb: "56, 189, 248",
    accentInk: "#000000",
  },
  "real-estate": {
    name: "Architectural Amber",
    accent: "#FBBF24",
    accentRgb: "251, 191, 36",
    accentInk: "#000000",
  },
  capital: {
    name: "Institutional Emerald",
    accent: "#00D67B",
    accentRgb: "0, 214, 123",
    accentInk: "#000000",
  },
  gcc: {
    name: "Global Teal",
    accent: "#2DD4BF",
    accentRgb: "45, 212, 191",
    accentInk: "#000000",
  },
  // Services
  services: {
    name: "Creation Ochre",
    accent: "#FACC15",
    accentRgb: "250, 204, 21",
    accentInk: "#000000",
  },
  audit: {
    name: "Analytical Cyan",
    accent: "#22D3EE",
    accentRgb: "34, 211, 238",
    accentInk: "#000000",
  },
  advisory: {
    name: "Strategic Violet",
    accent: "#A78BFA",
    accentRgb: "167, 139, 250",
    accentInk: "#000000",
  },
  create: {
    name: "Venture Mint",
    accent: "#4ADE80",
    accentRgb: "74, 222, 128",
    accentInk: "#000000",
  },
  transform: {
    name: "Kinetic Flame",
    accent: "#FB923C",
    accentRgb: "251, 146, 60",
    accentInk: "#000000",
  },
  revive: {
    name: "Heritage Rose",
    accent: "#FB7185",
    accentRgb: "251, 113, 133",
    accentInk: "#000000",
  },
  manage: {
    name: "Operational Cobalt",
    accent: "#60A5FA",
    accentRgb: "96, 165, 250",
    accentInk: "#000000",
  },
  // Research
  publications: {
    name: "Research Iris",
    accent: "#C084FC",
    accentRgb: "192, 132, 252",
    accentInk: "#000000",
  },
  frameworks: {
    name: "Systems Jade",
    accent: "#34D399",
    accentRgb: "52, 211, 153",
    accentInk: "#000000",
  },
  // Portfolio & Company
  "our-work-client": {
    name: "Client Mandate Amber",
    accent: "#FBBF24",
    accentRgb: "251, 191, 36",
    accentInk: "#000000",
  },
  "our-work-independent": {
    name: "Portfolio Emerald",
    accent: "#00D67B",
    accentRgb: "0, 214, 123",
    accentInk: "#000000",
  },
  blog: {
    name: "Journal Lilac",
    accent: "#C4B5FD",
    accentRgb: "196, 181, 253",
    accentInk: "#000000",
  },
  company: {
    name: "Editorial Ice",
    accent: "#7DD3FC",
    accentRgb: "125, 211, 252",
    accentInk: "#000000",
  },
  story: {
    name: "Heritage Coral",
    accent: "#FDA4AF",
    accentRgb: "253, 164, 175",
    accentInk: "#000000",
  },
  approach: {
    name: "Discipline Jade",
    accent: "#34D399",
    accentRgb: "52, 211, 153",
    accentInk: "#000000",
  },
  leadership: {
    name: "Sandstone Amber",
    accent: "#FDBA74",
    accentRgb: "253, 186, 116",
    accentInk: "#000000",
  },
  contact: {
    name: "Contact Emerald",
    accent: "#00D67B",
    accentRgb: "0, 214, 123",
    accentInk: "#000000",
  },
  // Secondary sections
  business: {
    name: "Venture Lime",
    accent: "#A3E635",
    accentRgb: "163, 230, 53",
    accentInk: "#000000",
  },
  "business-detail": {
    name: "Venture Sky",
    accent: "#38BDF8",
    accentRgb: "56, 189, 248",
    accentInk: "#000000",
  },
  careers: {
    name: "Careers Rose",
    accent: "#F472B6",
    accentRgb: "244, 114, 182",
    accentInk: "#000000",
  },
  "careers-lead": {
    name: "Lead Tangerine",
    accent: "#FB923C",
    accentRgb: "251, 146, 60",
    accentInk: "#000000",
  },
  industries: {
    name: "Industrial Cyan",
    accent: "#22D3EE",
    accentRgb: "34, 211, 238",
    accentInk: "#000000",
  },
  // Sectors
  "sector-real-estate-hospitality": {
    name: "Hospitality Amber",
    accent: "#FBBF24",
    accentRgb: "251, 191, 36",
    accentInk: "#000000",
  },
  "sector-food-beverage": {
    name: "Botanical Lime",
    accent: "#4ADE80",
    accentRgb: "74, 222, 128",
    accentInk: "#000000",
  },
  "sector-software-ai": {
    name: "Tech Electric Blue",
    accent: "#38BDF8",
    accentRgb: "56, 189, 248",
    accentInk: "#000000",
  },
  "sector-luxury-goods": {
    name: "Luxury Rose",
    accent: "#F472B6",
    accentRgb: "244, 114, 182",
    accentInk: "#000000",
  },
  "sector-sports-events": {
    name: "Arena Orange",
    accent: "#FB923C",
    accentRgb: "251, 146, 60",
    accentInk: "#000000",
  },
  "sector-tourism": {
    name: "Horizon Teal",
    accent: "#2DD4BF",
    accentRgb: "45, 212, 191",
    accentInk: "#000000",
  },
} as const satisfies Record<string, PageTheme>;

export type PageThemeKey = keyof typeof PAGE_THEMES;

/** Inline CSS variables applied on a page wrapper for flash-free SSR theming. */
export function pageThemeStyle(key: PageThemeKey): CSSProperties {
  const theme = PAGE_THEMES[key];
  return {
    "--accent": theme.accent,
    "--accent-rgb": theme.accentRgb,
    "--accent-ink": theme.accentInk,
  } as CSSProperties;
}

export function sectorThemeKey(slug: string): PageThemeKey {
  const candidate = `sector-${slug}` as PageThemeKey;
  return candidate in PAGE_THEMES ? candidate : "services";
}
