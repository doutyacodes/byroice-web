import type { ExpandListItem } from "@/components/gcc/ExpandList";

/**
 * Content for the Real Estate Solutions page (/solutions/real-estate).
 *
 * Text with more than one paragraph separates them with a blank line ("\n\n").
 * Photography is served from Unsplash (allowed in next.config.ts).
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const RE_HERO = {
  eyebrow: "ByRoice · Solutions",
  title: "Real Estate Solutions",
  subtitle:
    "Commercial advisory, asset development, leasing, repositioning, activation and management of real estate assets.",
  image: unsplash("photo-1767854506895-892a0b1697d2"),
  imageAlt: "Panoramic urban skyline featuring contemporary glass towers and commercial architecture",
};

export const RE_OVERVIEW = [
  "ByRoice works with property owners, developers, investors, businesses and public institutions to develop, enhance and realise the commercial potential of real estate assets.",
  "Our engagements range from independent feasibility assessments and commercial advisory to tenant acquisition, asset repositioning, destination development, sales and acquisitions, and ongoing asset management.",
  "We approach real estate through its commercial, operational and experiential potential, considering not only the physical characteristics of an asset but also its location, demand, utilisation, revenue opportunities and long-term viability.",
  "Our objective is to establish commercially sustainable real estate assets that respond to market demand, serve their intended users and deliver value to their owners.",
];

export const RE_UTILISATION = {
  eyebrow: "Value & Utilisation",
  heading: "Commercial Potential & Asset Utilisation",
  image: unsplash("photo-1677272292265-356cf7e959ad"),
  imageAlt: "Modern commercial glass building facade representing commercial real estate redevelopment",
  paragraphs: [
    "The commercial potential of a real estate asset is not necessarily determined by its original intended use.",
    "An underperforming shopping centre may require a revised tenant mix or commercial repositioning. An industrial property may support alternative business activities. An underutilised rooftop may present opportunities for energy generation, recreation or commercial activation. Vacant land may support a commercially viable development that differs from its originally intended purpose.",
    "ByRoice evaluates real estate assets across their physical, geographic, commercial, demographic and operational characteristics to identify opportunities for improved utilisation and value creation.",
    "Our approach encompasses both conventional real estate opportunities and alternative commercial applications.",
  ],
  ticker: [
    "Advisory & Feasibility",
    "Tenanting & Leasing",
    "Asset Repositioning",
    "Destination Activation",
    "Asset Monetisation",
    "Sustainability",
    "Digital Management",
  ],
};

export const RE_CAPABILITIES: ExpandListItem[] = [
  {
    title: "Real Estate Advisory & Feasibility",
    description:
      "Independent assessment of real estate assets, proposed developments and commercial opportunities.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Location and catchment analysis",
      "Demographic and demand assessment",
      "Market and competitor analysis",
      "Highest and best use assessment",
      "Commercial feasibility studies",
      "Revenue and operating cost projections",
      "Development and investment strategies",
      "Commercial risk assessment",
      "Asset utilisation audits",
    ],
    closing:
      "Recommendations are based on the commercial potential of the asset rather than a predetermined development or transaction model.",
  },
  {
    title: "Tenanting & Leasing",
    description:
      "Development and implementation of leasing strategies for commercial, retail, hospitality, industrial and mixed-use properties.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Tenant mix strategy",
      "Anchor tenant identification and acquisition",
      "Brand and operator identification",
      "Commercial leasing and negotiations",
      "Vacancy reduction strategies",
      "Alternative tenant categories",
      "Lease restructuring and renewal strategies",
      "Tenant onboarding coordination",
    ],
    closing:
      "We evaluate both conventional and emerging tenant categories, including retail, food and beverage, entertainment, fitness, healthcare, education, flexible workspaces and hospitality.",
  },
  {
    title: "Asset Repositioning & Transformation",
    description:
      "Commercial transformation of existing real estate assets to improve utilisation, competitiveness, revenue generation and long-term relevance.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Repositioning of underperforming properties",
      "Alternative-use identification",
      "Commercial redevelopment strategies",
      "Tenant mix restructuring",
      "Adaptive reuse",
      "Revenue diversification",
      "Brand and destination repositioning",
      "Technology-enabled asset transformation",
      "Turnaround of commercially distressed properties",
    ],
    closing:
      "Implementation may involve changes to the asset’s commercial model, tenant composition, operational systems, physical configuration or market positioning.",
  },
  {
    title: "Commercial Development & Establishment",
    description:
      "Development of commercial concepts and operating models for new and existing real estate assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Commercial concept development",
      "Asset programming and space utilisation",
      "Business and operating model development",
      "Operator and commercial partner identification",
      "Infrastructure and fit-out coordination",
      "Commercial systems establishment",
      "Pre-launch leasing and activation",
      "Operational readiness and launch",
    ],
    closing:
      "Physical construction, architectural design, engineering and statutory approvals are undertaken through appropriately qualified professionals and contractors.",
  },
  {
    title: "Destination Development & Activation",
    description:
      "Development and implementation of strategies that establish real estate assets as active commercial, recreational, cultural or community destinations.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Destination strategy and positioning",
      "Footfall development",
      "Events and experiential programming",
      "Community engagement",
      "Sports and recreational concepts",
      "Entertainment and leisure development",
      "Seasonal and recurring activation",
      "Commercial partnerships and sponsorships",
      "Temporary and permanent commercial installations",
    ],
    closing:
      "Our approach seeks to establish sustained activity and repeat visitation rather than relying exclusively on isolated promotional events.",
  },
  {
    title: "Sales & Acquisitions",
    description:
      "Commercial advisory and transaction support for the acquisition and disposal of real estate assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Acquisition strategy",
      "Asset identification and screening",
      "Commercial due diligence",
      "Investment feasibility",
      "Buyer and seller representation",
      "Commercial negotiations",
      "Unsold inventory strategies",
      "Asset disposal and exit planning",
      "Transaction coordination",
    ],
    closing:
      "Through our Private Capital Solutions practice, real estate acquisitions may also form part of broader investment, consolidation, restructuring and value-creation mandates.",
  },
  {
    title: "Asset Monetisation",
    description:
      "Identification and commercial development of revenue-generating opportunities within existing real estate and infrastructure assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Underutilised space identification",
      "Outdoor advertising inventory",
      "Rooftop commercialisation",
      "Parking revenue strategies",
      "Temporary commercial spaces",
      "Naming rights and sponsorship opportunities",
      "Renewable energy opportunities",
      "Commercial concessions",
      "Ancillary revenue development",
    ],
    closing:
      "Our approach considers both the primary revenue model of an asset and additional commercial opportunities that may remain unrealised.",
  },
  {
    title: "Asset & Property Management",
    description:
      "Strategic, commercial and contracted management of real estate assets under defined mandates.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Commercial performance monitoring",
      "Tenant relationship management",
      "Lease and contract administration",
      "Revenue optimisation",
      "Vendor and service-provider coordination",
      "Destination and community management",
      "Asset utilisation monitoring",
      "Digital asset management systems",
      "Operational reporting and governance",
    ],
    closing:
      "Technical facility management, engineering maintenance and specialist services may be delivered through qualified service partners.",
  },
  {
    title: "Sustainability & Resource Optimisation",
    description:
      "Assessment and development of opportunities to improve the environmental and commercial performance of real estate assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Energy utilisation assessments",
      "Rooftop solar feasibility",
      "Water resource optimisation",
      "Waste management strategies",
      "Energy management systems",
      "Green building certification coordination",
      "Sustainability-linked commercial opportunities",
      "Carbon market eligibility assessment",
    ],
    closing:
      "Recommendations consider technical feasibility, regulatory requirements, investment costs and commercial returns.",
  },
];

export interface AssetCategory {
  title: string;
  description: string;
  image: string;
}

export const RE_ASSET_CATEGORIES = {
  eyebrow: "Portfolio Spectrum",
  heading: "Asset Categories",
  intro:
    "ByRoice works across a range of commercial, residential, industrial, institutional and public real estate assets.",
  items: [
    {
      title: "Retail & Mixed-Use",
      description:
        "Shopping malls, shopping centres, high-street retail properties, commercial complexes and mixed-use developments.",
      image: unsplash("photo-1755314434786-7738d7f0906e"),
    },
    {
      title: "Commercial & Office",
      description:
        "Office buildings, business parks, technology parks, flexible workspaces and corporate campuses.",
      image: unsplash("photo-1769697534809-d36d30cdf58d"),
    },
    {
      title: "Hospitality",
      description:
        "Hotels, resorts, serviced apartments, homestays, retreats and hospitality-led developments.",
      image: unsplash("photo-1660839638447-07b3f67d340b"),
    },
    {
      title: "Industrial & Logistics",
      description:
        "Warehouses, logistics facilities, industrial parks, factories and underutilised industrial properties.",
      image: unsplash("photo-1759310347467-578dfd846229"),
    },
    {
      title: "Residential & Community",
      description:
        "Apartment communities, residential developments, gated communities and associated commercial and recreational facilities.",
      image: unsplash("photo-1515263487990-61b07816b324"),
    },
    {
      title: "Sports, Recreation & Entertainment",
      description:
        "Stadiums, sports complexes, recreation parks, entertainment venues, amusement facilities and visitor attractions.",
      image: unsplash("photo-1761927572211-fe9243b20417"),
    },
    {
      title: "Land & Development Assets",
      description:
        "Vacant land, underutilised land parcels, development sites and properties requiring alternative-use assessment.",
      image: unsplash("photo-1771476472938-703a17488eb5"),
    },
    {
      title: "Institutional & Public Assets",
      description:
        "Municipal properties, public infrastructure, institutional campuses, markets, public spaces and commercially utilisable government-owned assets.",
      image: unsplash("photo-1776100881135-1a96730d4161"),
    },
  ] satisfies AssetCategory[],
};

export const RE_MUNICIPAL = {
  eyebrow: "Institutional",
  heading: "Municipal & Public Asset Solutions",
  image: unsplash("photo-1782507421946-7f248fcfa957"),
  imageAlt: "Contemporary civic concrete architecture and public plaza",
  intro: [
    "Public institutions and local authorities manage diverse portfolios of physical and commercial assets, many of which require structured inventory management, contract monitoring and improved utilisation.",
    "ByRoice assists municipalities and public institutions in identifying, mapping, monitoring and commercially managing these assets.",
  ],
  capabilitiesLead: "Our capabilities include:",
  capabilities: [
    "Municipal asset identification and mapping",
    "Digital asset inventories",
    "Outdoor advertising asset management",
    "Lease, concession and contract monitoring",
    "Contract expiry and renewal tracking",
    "Commercial utilisation assessments",
    "Public market and commercial property repositioning",
    "Revenue opportunity identification",
    "Public space and destination activation",
    "Asset management dashboards and reporting systems",
  ],
  digitalNote:
    "Through our Software & AI Solutions practice, we develop and implement digital systems that provide authorities with greater visibility over their assets, contractual obligations, utilisation and commercial performance.",
  governanceNote:
    "All public asset mandates are undertaken within applicable procurement, regulatory and governance requirements.",
};

export const RE_CORPORATE_GCC = {
  eyebrow: "Infrastructure",
  heading: "Corporate Real Estate & GCC Infrastructure",
  image: unsplash("photo-1714321238450-05a69dfbf64c"),
  imageAlt: "Modern corporate glass office towers for commercial infrastructure",
  paragraphs: [
    "ByRoice assists domestic and international businesses in identifying, establishing and expanding their physical commercial infrastructure in India.",
    "Our capabilities include location strategy, office identification, commercial leasing, workspace development coordination, infrastructure planning and operational readiness.",
    "For international organisations establishing Global Capability Centres, our Real Estate Solutions practice supports the physical infrastructure component of the wider GCC establishment mandate.",
    "Comprehensive GCC mandates integrate real estate, organisational development, technology, cultural integration and operational management.",
  ],
  link: { label: "Explore GCC Solutions", href: "/solutions/gcc" },
};

export const RE_INVESTMENT = {
  eyebrow: "Private Capital",
  heading: "Real Estate Investment & Value Creation",
  image: unsplash("photo-1776348065415-69db8708744c"),
  imageAlt: "High-rise commercial towers viewed through floor-to-ceiling glazing",
  lead: "ByRoice works with property investors, private equity firms, family offices and asset owners to identify and pursue opportunities within real estate and real estate-dependent businesses.",
  opportunitiesLead: "These opportunities may include:",
  opportunities: [
    "Standalone asset acquisitions",
    "Underperforming commercial properties",
    "Distressed real estate assets",
    "Hospitality acquisitions",
    "Portfolio acquisitions",
    "Commercial repositioning",
    "Real estate consolidation",
    "Asset-backed business transformation",
    "Revenue enhancement and operational improvement",
  ],
  paragraphs: [
    "Engagements may involve individual advisory assignments, acquisition mandates, commercial transformation, ongoing management or comprehensive value-creation programmes.",
    "Through our Private Capital Solutions practice, ByRoice may also independently originate and pursue selected investment opportunities in collaboration with capital partners.",
  ],
  link: { label: "Explore Private Capital Solutions", href: "/solutions/capital" },
};

export const RE_TECHNOLOGY = {
  eyebrow: "Digital Systems",
  heading: "Technology & Digital Asset Management",
  intro: [
    "Effective real estate management requires reliable information on assets, utilisation, tenants, contracts, operating costs and commercial performance.",
    "Through our Software & AI Solutions practice, ByRoice develops and implements digital systems designed around the requirements of individual properties, asset portfolios and public institutions.",
  ],
  applicationsLead: "Applications include:",
  applications: [
    "Digital asset mapping and inventories",
    "Lease and contract management",
    "Tenant management systems",
    "Contract expiry and renewal alerts",
    "Occupancy and vacancy monitoring",
    "Access control systems",
    "Energy management systems",
    "Community management platforms",
    "Maintenance and service coordination",
    "Commercial performance dashboards",
    "AI-enabled analysis and reporting",
  ],
  closing:
    "Technology is evaluated and implemented according to its commercial and operational relevance rather than as a predetermined component of every engagement.",
  link: { label: "Explore Software & AI Solutions", href: "/solutions/software-ai" },
};

export const RE_ENGAGEMENT = {
  eyebrow: "How we engage",
  heading: "Engagement Models",
  intro:
    "ByRoice undertakes individual assignments, comprehensive commercial mandates and ongoing management engagements.",
  models: [
    {
      title: "Advisory",
      description:
        "Independent assessments, feasibility studies, commercial strategies, asset audits and investment evaluations.",
    },
    {
      title: "Transaction Mandates",
      description:
        "Tenant acquisition, leasing, buyer and seller representation, asset acquisition and disposal support.",
    },
    {
      title: "Develop & Launch",
      description:
        "Development of commercial concepts, operating models, tenant strategies, infrastructure coordination and commercial launch.",
    },
    {
      title: "Transform & Reposition",
      description:
        "Commercial restructuring, adaptive reuse, tenant mix transformation, revenue enhancement and turnaround of existing assets.",
    },
    {
      title: "Activate & Manage",
      description:
        "Destination activation, commercial management, tenant coordination, performance monitoring and ongoing asset management.",
    },
    {
      title: "Monetisation Mandates",
      description:
        "Identification, development and implementation of additional revenue opportunities within existing real estate and infrastructure assets.",
    },
    {
      title: "Investment & Value Creation",
      description:
        "Acquisition, transformation, management, growth and exit strategies undertaken through client mandates or independently sponsored investment structures.",
    },
  ],
  closing:
    "Commercial arrangements may include professional fees, transaction-linked fees, management fees, performance-linked compensation, revenue participation or equity participation, depending on the nature of the mandate and applicable regulatory requirements.",
};

export const RE_APPROACH = {
  eyebrow: "Process",
  heading: "Our Approach",
  steps: [
    {
      title: "Audit & Assess",
      description:
        "Understand the asset, its ownership, physical characteristics, location, catchment, existing utilisation, contractual arrangements, operating costs and commercial performance.\n\nIdentify constraints, unrealised potential and commercially viable opportunities.",
    },
    {
      title: "Architect",
      description:
        "Develop the appropriate commercial strategy, operating model, tenant mix, revenue structure, development requirements and implementation roadmap.\n\nEvaluate the resources, investment and specialist capabilities required to undertake the mandate.",
    },
    {
      title: "Execute",
      description:
        "Implement the agreed strategy through tenant acquisition, transaction coordination, commercial development, repositioning, technology deployment, infrastructure coordination and specialist partnerships.",
    },
    {
      title: "Activate & Launch",
      description:
        "Establish operational readiness, commercial activity, tenant onboarding, destination programming and market positioning.",
    },
    {
      title: "Manage, Scale or Transfer",
      description:
        "Continue commercial management, expand the asset’s capabilities, pursue additional value-creation opportunities or transfer responsibilities to the client according to the agreed mandate.",
    },
  ],
  closing:
    "The scope and sequence of activities are determined by the requirements of each asset and engagement.",
};

export const RE_INTEGRATED = {
  eyebrow: "Across ByRoice",
  heading: "Integrated Capabilities",
  intro:
    "Real Estate Solutions draws upon the wider commercial, technological, research and execution capabilities of ByRoice.",
  items: [
    {
      title: "Private Capital Solutions",
      description:
        "Asset acquisitions, investment strategies, consolidation, commercial transformation, independently sponsored transactions and exit planning.",
      href: "/solutions/capital",
    },
    {
      title: "Software & AI Solutions",
      description:
        "Digital asset management, contract monitoring, access control, energy management, automation and commercial intelligence.",
      href: "/solutions/software-ai",
    },
    {
      title: "GCC Solutions",
      description:
        "Commercial infrastructure, workspace establishment and real estate support for Global Capability Centres in India.",
      href: "/solutions/gcc",
    },
    {
      title: "Food & Beverage Solutions",
      description:
        "Restaurant concepts, food and beverage destinations, operator identification, commercial development and hospitality-related activation.",
      href: "/sectors/food-beverage",
    },
    {
      // ByRoice Research has no page yet, so this card is not a link.
      title: "ByRoice Research",
      description:
        "Proprietary and established analytical frameworks, indices, commercial assessments and research methodologies supporting real estate decisions.",
      href: undefined,
    },
  ],
};

export const RE_CONTACT = {
  label: "Contact",
  description:
    "For real estate advisory, tenanting and leasing, acquisitions, commercial development, asset repositioning, monetisation, destination activation or management requirements, connect with ByRoice.",
  button: { label: "Contact Real Estate Solutions", href: "/company#contact" },
};
