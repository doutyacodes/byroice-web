/**
 * Content for the Solutions pages at /solutions/[slug]. Each entry renders
 * through the same template (app/solutions/[slug]/page.tsx); the menu links
 * live in lib/navigation.ts.
 */

export interface SolutionGroup {
  title: string;
  /** Paragraphs before the list (used by the featured block). */
  intro?: string[];
  /** Line introducing the list, e.g. "Our areas of interest include:". */
  lead?: string;
  items: string[];
  /** Paragraph after the list. */
  closing?: string;
}

export interface SolutionPage {
  slug: string;
  name: string;
  metaDescription: string;
  intro: string[];
  /** Capability groups, shown as a grid of cards. */
  groups: SolutionGroup[];
  /** Optional wider block after the grid (e.g. Asset Classes). */
  featured?: SolutionGroup;
  engagementModel: string[];
  cta: { description: string };
}

export const SOLUTION_PAGES: SolutionPage[] = [
  {
    slug: "real-estate",
    name: "Real Estate Solutions",
    metaDescription:
      "Strategic advisory and execution services across commercial, residential, hospitality and industrial real estate.",
    intro: [
      "ByRoice provides strategic advisory and execution services across commercial, residential, hospitality and industrial real estate. We work with property owners, developers, investors and institutions to identify, create and unlock commercial value across new, existing and underutilised real estate assets.",
      "Our engagements encompass asset assessment, commercial development strategy, tenant acquisition, destination activation, asset repositioning and transaction support.",
    ],
    groups: [
      {
        title: "Advisory & Feasibility",
        items: [
          "Market and catchment analysis",
          "Commercial feasibility studies",
          "Highest and best use assessment",
          "Asset performance assessment",
          "Financial and commercial modelling",
          "Development and positioning strategy",
          "Tenant mix and space utilisation planning",
          "Sustainability and resource optimisation",
        ],
      },
      {
        title: "Tenanting & Leasing",
        items: [
          "Anchor tenant identification and acquisition",
          "Retail and commercial leasing",
          "Tenant mix optimisation",
          "Landlord and tenant representation",
          "Brand and operator identification",
          "Commercial negotiations",
          "Tenant onboarding coordination",
        ],
      },
      {
        title: "Asset Repositioning & Transformation",
        items: [
          "Underperforming asset transformation",
          "Adaptive reuse and repurposing",
          "Commercial concept development",
          "Vacant and underutilised space activation",
          "Revenue model diversification",
          "Asset modernisation",
          "Technology and systems integration",
          "Revival of dormant commercial properties",
        ],
      },
      {
        title: "Destination & Experience Development",
        items: [
          "Destination positioning and development",
          "Retail and lifestyle experiences",
          "Sports and recreational facilities",
          "Entertainment and leisure concepts",
          "Community engagement programmes",
          "Event and experience activation",
          "Commercial activation of common areas",
        ],
      },
      {
        title: "Sales & Acquisitions",
        items: [
          "Asset identification and evaluation",
          "Buyer and seller representation",
          "Acquisition strategy",
          "Commercial due diligence",
          "Unsold inventory monetisation",
          "Transaction coordination",
          "Real estate portfolio consolidation",
        ],
      },
    ],
    featured: {
      title: "Asset Classes",
      lead: "Our solutions extend across a range of real estate assets:",
      items: [
        "Shopping malls and retail centres",
        "Commercial and office spaces",
        "Residential developments and communities",
        "Hotels, resorts and hospitality properties",
        "Warehouses and industrial facilities",
        "Sports and entertainment venues",
        "Recreational and leisure destinations",
        "Vacant land and underutilised properties",
        "Institutional and public assets",
      ],
    },
    engagementModel: [
      "ByRoice undertakes individual specialist assignments and comprehensive real estate transformation mandates. Each engagement is structured around the characteristics of the asset, the owner’s objectives and the identified commercial opportunities.",
      "Our approach integrates research, commercial strategy, design, technology and execution, supported by specialist partners where required.",
      "Mandates are undertaken against defined objectives, deliverables, timelines and commercial terms.",
    ],
    cta: {
      description:
        "Connect with ByRoice to discuss the development, positioning, activation or transformation of a real estate asset.",
    },
  },
  {
    slug: "capital",
    name: "Capital Solutions",
    metaDescription:
      "Strategic transaction, acquisition, consolidation and value creation mandates for business owners, investors, private equity firms and institutions.",
    intro: [
      "ByRoice undertakes strategic transaction, acquisition, consolidation and value creation mandates for business owners, investors, private equity firms and institutions.",
      "Our capabilities extend across the transaction lifecycle, from investment research and opportunity identification to acquisition support, business transformation and exit planning.",
      "We undertake both client-commissioned mandates and independently originated transactions through our Independent Sponsorship practice.",
    ],
    groups: [
      {
        title: "Investment Research & Deal Origination",
        items: [
          "Industry and sector research",
          "Investment thesis development",
          "Market mapping and opportunity identification",
          "Acquisition target identification and screening",
          "Proprietary deal origination",
          "Commercial viability assessment",
          "Distressed and special situation opportunities",
        ],
      },
      {
        title: "M&A & Transaction Advisory",
        items: [
          "Acquisition and divestiture strategy",
          "Buy-side and sell-side advisory",
          "Commercial and operational due diligence",
          "Business valuation and financial modelling",
          "Transaction structuring support",
          "Commercial negotiations",
          "Transaction execution coordination",
        ],
      },
      {
        title: "Consolidation & Roll-ups",
        items: [
          "Sector fragmentation analysis",
          "Consolidation thesis development",
          "Platform acquisition strategy",
          "Add-on acquisition identification",
          "Acquisition programme coordination",
          "Business and brand integration",
          "Operational and technology standardisation",
          "Consolidated business architecture",
        ],
      },
      {
        title: "Value Creation & Transformation",
        items: [
          "Post-acquisition integration",
          "Business model restructuring",
          "Commercial and operational transformation",
          "Revenue enhancement and cost optimisation",
          "Brand and product portfolio rationalisation",
          "Technology and AI integration",
          "Business turnaround and recovery",
          "Exit readiness and value realisation strategy",
        ],
      },
    ],
    featured: {
      title: "Independent Sponsorship",
      intro: [
        "ByRoice independently originates and develops investment opportunities in collaboration with capital partners.",
        "Our Independent Sponsorship practice focuses on identifying businesses and assets with unrealised commercial potential, developing investment theses, structuring acquisitions and executing defined value creation strategies.",
      ],
      lead: "Our areas of interest include:",
      items: [
        "Standalone business acquisitions",
        "Industry consolidation and roll-ups",
        "Underperforming businesses",
        "Distressed and special situation acquisitions",
        "Dormant businesses and heritage brands",
        "Corporate carve-outs and spin-offs",
      ],
      closing:
        "Each transaction is developed independently, with capital partnerships structured on a deal-by-deal basis.",
    },
    engagementModel: [
      "ByRoice undertakes individual specialist assignments, comprehensive transaction mandates and independently sponsored investment opportunities.",
      "Client-commissioned engagements are structured around defined objectives, scope, deliverables and commercial terms. Independently sponsored transactions are structured around the specific investment opportunity, capital requirements, value creation strategy and exit objectives.",
      "Our approach integrates research, commercial strategy, transaction coordination and execution, supported by specialist legal, financial, technical and industry partners where required.",
    ],
    cta: {
      description:
        "Connect with ByRoice to discuss acquisition opportunities, consolidation strategies, business transformation mandates or independent sponsorship partnerships.",
    },
  },
  {
    slug: "software-ai",
    name: "Software & AI Solutions",
    metaDescription:
      "Software development, artificial intelligence and digital transformation solutions for businesses, entrepreneurs and institutions.",
    intro: [
      "ByRoice provides software development, artificial intelligence and digital transformation solutions to businesses, entrepreneurs and institutions.",
      "Our capabilities encompass the development of new digital products, modernisation of existing systems and integration of artificial intelligence into business processes. We combine commercial understanding, product architecture, design and technology to develop solutions aligned with specific organisational and commercial objectives.",
    ],
    groups: [
      {
        title: "AI Audit & Advisory",
        items: [
          "AI readiness and opportunity assessment",
          "Business process and workflow analysis",
          "Identification of AI augmentation and automation opportunities",
          "AI feasibility and impact assessment",
          "AI adoption strategy",
          "Technology and model selection",
          "Implementation roadmaps",
        ],
      },
      {
        title: "AI Development & Integration",
        items: [
          "Custom AI-enabled applications",
          "AI agents and intelligent assistants",
          "Intelligent workflow automation",
          "Knowledge management and retrieval systems",
          "Document and information processing",
          "AI integration with existing software",
          "Decision-support systems",
        ],
      },
      {
        title: "Software Development",
        items: [
          "Custom business applications",
          "Enterprise management systems",
          "Web and mobile applications",
          "Software as a Service (SaaS) platforms",
          "Internal management and productivity tools",
          "Dashboards and reporting systems",
          "API development and systems integration",
        ],
      },
      {
        title: "Digital Product Development",
        items: [
          "Digital product conceptualisation",
          "Product strategy and architecture",
          "User experience and interface design (UX/UI)",
          "Prototyping and validation",
          "Minimum viable product (MVP) development",
          "Full-stack product development",
          "Product testing and deployment",
        ],
      },
      {
        title: "Website & Platform Development",
        items: [
          "Corporate and institutional websites",
          "E-commerce platforms",
          "Membership and community platforms",
          "Customer and employee portals",
          "Digital marketplaces",
          "Content management systems",
          "Interactive digital experiences",
        ],
      },
      {
        title: "Digital Transformation",
        items: [
          "Legacy system modernisation",
          "Business process digitisation",
          "Workflow redesign and automation",
          "Enterprise systems integration",
          "Digital infrastructure assessment",
          "Organisational technology adoption",
          "Data and information architecture",
        ],
      },
    ],
    engagementModel: [
      "ByRoice undertakes individual technology assignments and comprehensive software and AI development mandates, from initial assessment and product architecture to development, deployment and handover.",
      "Our approach prioritises commercial relevance, usability, scalability, security and long-term maintainability. Technology selection is guided by the requirements of each mandate rather than predetermined platforms or solutions.",
      "Each engagement is structured around defined objectives, technical requirements, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant technology partners.",
    ],
    cta: {
      description:
        "Connect with ByRoice to discuss software development, AI implementation, digital product development or organisational technology transformation.",
    },
  },
];

export function getSolutionPage(slug: string): SolutionPage | undefined {
  return SOLUTION_PAGES.find((page) => page.slug === slug);
}
