export interface CompanyAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface CompanyDiscipline {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface CompanyOrgUnit {
  id: string;
  title: string;
  description: string;
  href?: string;
}

export const COMPANY_HERO = {
  eyebrow: "Company",
  title: "The company behind the companies.",
  subtitle:
    "ByRoice creates new ventures, transforms existing ones and brings valuable ideas and enterprises back to life.",
  image: "https://images.unsplash.com/photo-1572021335469-31706a17aaef",
  imageAlt: "Multidisciplinary team collaborating on venture strategy and product architecture",
  actions: [
    { label: "Work With ByRoice", href: "/services", variant: "primary" },
    { label: "Explore Our Businesses", href: "/business", variant: "secondary" },
  ] satisfies CompanyAction[],
};

export const COMPANY_LEAD_STATEMENT =
  "We are a venture architecture and 0→1 development company working across strategy, research, R&D, design, prototyping and business creation.";

export const COMPANY_LEAD_SUPPORT =
  "Our work may result in a product, service, platform, system, programme, brand or complete company. The form changes. The role remains the same: discover what should exist and build the first credible version of it.";

export const WHY_BYROICE = {
  heading: "Why ByRoice exists",
  paragraphs: [
    "Ideas are rarely limited by imagination alone. They become stuck between departments, disciplines and stages: strategy without design, design without engineering, research without a product, prototypes without a business and businesses without a clear next direction.",
    "ByRoice was built to work across those boundaries.",
    "Instead of treating strategy, R&D, design and venture development as separate services, we organise them around a single question: what must be understood, designed and built to move this from zero to one?",
  ],
};

export const EIGHTEEN_YEARS = {
  heading: "Eighteen years of beginnings",
  image: "https://images.unsplash.com/photo-1690378820474-b468b8ee64d3",
  imageAlt: "Modern glass architectural geometry representing eighteen years of cross-industry building",
  paragraphs: [
    "ByRoice is the culmination of an eighteen-year journey in ideas, products, brands, systems and business creation. Over that time, the work expanded across industries, but a consistent strength became clear: seeing possibilities early, connecting disciplines and building the foundation from which something new can emerge.",
    "That strength now has a structure, a name and a company around it.",
  ],
};

export const COMPANY_DISCIPLINES: CompanyDiscipline[] = [
  {
    id: "create",
    title: "Create",
    description: "Build what does not yet exist.",
    href: "/services/create",
  },
  {
    id: "transform",
    title: "Transform",
    description: "Find the next form of something that already does.",
    href: "/services/transform",
  },
  {
    id: "revive",
    title: "Revive",
    description: "Recover the value in something the world has left behind.",
    href: "/services/revive",
  },
];

export const COMPANY_ORGANIZATION: { heading: string; units: CompanyOrgUnit[] } = {
  heading: "How ByRoice is organised",
  units: [
    {
      id: "byroice-engine",
      title: "The ByRoice Engine",
      description:
        "The multidisciplinary centre for strategy, research, R&D, design, prototyping and venture architecture. It serves both external assignments and ByRoice’s own businesses.",
      href: "/services",
    },
    {
      id: "businesses-of-byroice",
      title: "The Businesses of ByRoice",
      description:
        "New ventures and revived enterprises developed within the ecosystem, each following the technical, commercial and organisational path appropriate to it.",
      href: "/business",
    },
    {
      id: "independent-companies",
      title: "Independent companies",
      description:
        "As a venture matures beyond ByRoice’s core 0→1 strength, it can gain its own leadership, team, capital and operating identity. ByRoice may remain a shareholder, strategic creator or long-term partner while the company grows independently.",
      href: "/our-work",
    },
  ],
};

export const COMPANY_PHILOSOPHIES = [
  "The client does not need to arrive with an idea.",
  "Research should reduce uncertainty before scale multiplies it.",
  "A prototype can answer questions that a presentation cannot.",
  "Newness is useful only when it creates real value.",
  "The product, experience, brand, business model and operating system must be designed as one whole.",
  "ByRoice should remain strongest where ambiguity is greatest: the journey from zero to one.",
  "When a venture needs a 1→100 operator, the right leader should take it forward.",
];

export const ACROSS_INDUSTRIES = {
  heading: "Across industries, not confined by them",
  paragraphs: [
    "ByRoice works across digital platforms, enterprise systems, consumer products, industrial design, mobility, horology, media, education, civic systems, institutional intelligence, experiences, sport and advanced engineering.",
    "This range is not a claim to know every industry in advance. It reflects a method: learn the system deeply, find the hidden opportunity, assemble the necessary expertise and create the first working answer.",
  ],
};

export const FOUNDER_PROFILE = {
  eyebrow: "Founder",
  name: "Kiran Roice",
  paragraphs: [
    "Kiran Roice is an author, researcher and entrepreneur specialising in the creation of conceptual frameworks, analytical indices, products and ventures that make complex cultural, social, behavioural and institutional systems more understandable and usable.",
    "He is the creator of the Cultural Distance Spectrum and the author of The Language Hierarchy, Kiss the Damn Frog and Between Missions.",
    "Through ByRoice, he brings together eighteen years of cross-industry concept development, research, design and business creation under one venture architecture ecosystem.",
  ],
};

export const WHAT_BEGINS_HERE = {
  heading: "What begins here",
  paragraphs: [
    "A company may approach ByRoice with a difficult problem. An entrepreneur may arrive with an unformed ambition. A family office may bring capital and assets. An institution may need a new system. A forgotten brand may still hold a future.",
    "The starting points are different. The work is the same: find the possibility, give it structure and build the beginning.",
  ],
  ctaLabel: "Begin With ByRoice",
  ctaHref: "/services",
};

export const COMPANY_TICKER = [
  "Zero to One",
  "Venture Architecture",
  "Create",
  "Transform",
  "Revive",
  "The ByRoice Engine",
  "Independent Companies",
  "Eighteen Years of Beginnings",
];
