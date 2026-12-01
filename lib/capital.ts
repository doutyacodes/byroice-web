import type { ExpandListItem } from "@/components/gcc/ExpandList";

/**
 * Content for the Private Capital Solutions page (/solutions/capital).
 *
 * Text with more than one paragraph separates them with a blank line ("\n\n").
 * Photography is served from Unsplash (allowed in next.config.ts).
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const CAP_HERO = {
  eyebrow: "ByRoice · Solutions",
  title: "Private Capital Solutions",
  subtitle:
    "Investment research, transaction advisory, acquisitions, business transformation, portfolio management and independent sponsorship.",
  image: unsplash("photo-1706452585017-52b78a57b0a0"),
  imageAlt:
    "Monochrome architectural commercial facade viewed from below against a dark sky",
};

export const CAP_OVERVIEW = [
  "ByRoice works with private equity firms, family offices, independent investors, corporates and business owners across the investment lifecycle.",
  "Our engagements encompass investment research, deal origination, commercial due diligence, transaction structuring, buy-side and sell-side advisory, acquisitions, business transformation, portfolio management, growth and exit strategies.",
  "We undertake individual assignments and comprehensive mandates on behalf of clients. As an independent sponsor, ByRoice also originates and pursues proprietary investment opportunities in collaboration with capital partners on a transaction-specific basis.",
  "Our approach combines investment analysis with commercial, technological, organisational and execution capabilities, addressing both the merits of a transaction and the underlying commercial potential of the business or asset.",
];

export const CAP_BUSINESS_MODEL = {
  eyebrow: "Dual Structure",
  heading: "Our Business Model",
  pillars: [
    {
      title: "Client Mandates",
      paragraphs: [
        "ByRoice undertakes commissioned assignments on behalf of private equity firms, family offices, investors, corporates and business owners.",
        "Clients may engage ByRoice at any stage of the investment lifecycle, from identifying potential acquisition targets and evaluating opportunities to coordinating transactions, transforming acquired businesses, managing portfolio companies and preparing businesses for growth or exit.",
        "Engagements may encompass a single assignment, multiple interconnected activities or a comprehensive investment and value-creation mandate.",
      ],
    },
    {
      title: "Independent Sponsorship",
      paragraphs: [
        "ByRoice independently identifies, evaluates and develops investment opportunities in collaboration with capital partners.",
        "As an independent sponsor, we pursue transactions on a deal-by-deal basis rather than through a committed-capital fund structure.",
        "Our involvement may encompass investment thesis development, deal origination, commercial due diligence, transaction structuring, acquisition coordination, management, business transformation, growth and eventual value realisation.",
        "Investment opportunities are evaluated individually, with ownership structures, capital requirements, management responsibilities and investment horizons determined according to the characteristics of each transaction.",
      ],
    },
  ],
  ticker: [
    "Investment Research",
    "Deal Origination",
    "Due Diligence",
    "Transaction Structuring",
    "Independent Sponsorship",
    "Turnaround",
    "Value Realisation",
  ],
};

export const CAP_CAPABILITIES: ExpandListItem[] = [
  {
    title: "Investment Research & Strategy",
    description:
      "Development of investment strategies and identification of commercially attractive opportunities across businesses, industries and asset categories.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Industry and sector research",
      "Market mapping",
      "Investment thesis development",
      "Competitive landscape assessment",
      "Industry fragmentation analysis",
      "Emerging opportunity identification",
      "Business model assessment",
      "Market entry strategies",
      "Commercial risk assessment",
      "Investment feasibility studies",
    ],
    closing:
      "Our research draws upon established analytical methodologies, proprietary ByRoice frameworks and industry-specific expertise.",
  },
  {
    title: "Deal Origination & Identification",
    description:
      "Identification and preliminary evaluation of investment opportunities aligned with defined commercial and investment objectives.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Acquisition target identification",
      "Proprietary deal sourcing",
      "Off-market opportunity identification",
      "Target screening and shortlisting",
      "Business owner engagement",
      "Preliminary commercial assessment",
      "Acquisition pipeline development",
      "Identification of succession-driven opportunities",
      "Distressed and underperforming business identification",
      "Corporate divestment and carve-out opportunity identification",
    ],
    closing:
      "Deal origination may be undertaken on behalf of clients or as part of independently sponsored investment initiatives.",
  },
  {
    title: "Commercial & Operational Due Diligence",
    description:
      "Assessment of the commercial fundamentals, operational capabilities and future potential of businesses and assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Market and demand assessment",
      "Competitive positioning",
      "Revenue model assessment",
      "Customer and supplier concentration analysis",
      "Operational performance assessment",
      "Management and organisational assessment",
      "Technology and digital capability assessment",
      "Cultural and organisational compatibility assessment",
      "Growth potential evaluation",
      "Commercial risk identification",
      "Value-creation opportunity assessment",
    ],
    closing:
      "Financial, legal, tax, technical and regulatory due diligence is coordinated through appropriately qualified specialists where required.",
  },
  {
    title: "Business Valuation & Investment Assessment",
    description:
      "Commercial assessment of businesses and assets to support investment decisions, transaction negotiations and strategic planning.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Indicative business valuation",
      "Financial modelling",
      "Revenue and profitability projections",
      "Comparable business analysis",
      "Investment scenario modelling",
      "Acquisition economics",
      "Capital requirement assessment",
      "Sensitivity analysis",
      "Value-creation modelling",
      "Investment return assessment",
    ],
    closing:
      "Formal or statutory valuations are undertaken through appropriately qualified valuation professionals where required.",
  },
  {
    title: "Transaction Structuring",
    description:
      "Development and evaluation of transaction structures aligned with the commercial objectives, capital requirements and risk considerations of the parties involved.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Acquisition structure development",
      "Ownership and participation models",
      "Capital structure assessment",
      "Majority and minority acquisition structures",
      "Deferred consideration arrangements",
      "Earn-out structures",
      "Management participation models",
      "Seller equity rollover",
      "Performance-linked arrangements",
      "Transaction-specific investment vehicles",
      "Commercial negotiation support",
    ],
    closing:
      "Legal documentation, taxation, financing arrangements and regulatory compliance are coordinated with qualified professional partners.",
  },
  {
    title: "Buy-Side Advisory & Execution",
    description:
      "Support for investors, businesses and acquisition entities seeking to acquire companies, business divisions or commercial assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Acquisition strategy",
      "Target identification and screening",
      "Preliminary engagement with business owners",
      "Commercial due diligence",
      "Valuation assessment",
      "Offer and negotiation support",
      "Transaction structuring",
      "Acquisition coordination",
      "Closing readiness",
      "Post-acquisition planning",
    ],
    closing:
      "ByRoice may undertake individual buy-side assignments or coordinate the acquisition process under a comprehensive client mandate.",
  },
  {
    title: "Sell-Side Advisory & Execution",
    description:
      "Support for business owners, investors and corporates seeking to divest businesses, business divisions or commercial assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Exit readiness assessment",
      "Business positioning",
      "Pre-sale commercial transformation",
      "Indicative valuation assessment",
      "Transaction preparation",
      "Buyer identification and screening",
      "Commercial information preparation",
      "Negotiation support",
      "Due diligence coordination",
      "Transaction execution support",
    ],
    closing:
      "Sell-side mandates may involve complete divestment, partial stake sales, corporate separations or strategic ownership transitions.",
  },
  {
    title: "Post-Acquisition Integration",
    description:
      "Development and implementation of integration strategies following acquisitions where operational or organisational integration is required.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Integration planning",
      "Organisational restructuring",
      "Management and governance alignment",
      "Business process standardisation",
      "Technology and systems integration",
      "Brand and commercial alignment",
      "Procurement and supplier consolidation",
      "Workforce integration",
      "Cultural compatibility and integration",
      "Operational continuity planning",
      "Integration performance monitoring",
    ],
    closing:
      "Integration strategies are developed according to the investment thesis and the intended operating model of the acquired business.",
  },
];

export interface CapitalStrategy {
  title: string;
  paragraphs: string[];
  bulletsLabel?: string;
  bullets?: string[];
  closing?: string;
}

export const CAP_STRATEGIES = {
  eyebrow: "Strategies",
  heading: "Investment & Value-Creation Strategies",
  intro:
    "ByRoice evaluates investment opportunities according to their individual commercial characteristics rather than applying a predetermined acquisition or transformation model.",
  items: [
    {
      title: "Standalone Acquisitions",
      paragraphs: [
        "Acquisition of individual businesses or assets with attractive commercial fundamentals, sustainable revenue models, growth potential or identifiable opportunities for value creation.",
        "Standalone acquisitions may involve established profitable businesses, emerging enterprises, succession-driven transactions or businesses requiring strategic or operational improvement.",
      ],
    },
    {
      title: "Consolidation & Roll-ups",
      paragraphs: [
        "Identification and consolidation of fragmented industries through platform acquisitions and subsequent acquisitions of complementary businesses.",
      ],
      bulletsLabel: "Our capabilities include:",
      bullets: [
        "Industry fragmentation assessment",
        "Consolidation thesis development",
        "Platform company identification",
        "Bolt-on acquisition strategies",
        "Acquisition pipeline development",
        "Shared services development",
        "Operational and commercial standardisation",
        "Brand consolidation strategies",
        "Economies of scale assessment",
        "Centralised management structures",
        "Consolidated growth and exit strategies",
      ],
      closing:
        "Consolidation may involve full acquisitions, majority ownership, retained founder participation or alternative structures aligned with the investment thesis.",
    },
    {
      title: "Corporate Carve-outs & Separations",
      paragraphs: [
        "Identification, acquisition, separation and establishment of business divisions, subsidiaries, product lines or commercial assets within larger organisations.",
      ],
      bulletsLabel: "Our capabilities include:",
      bullets: [
        "Carve-out opportunity identification",
        "Standalone commercial viability assessment",
        "Separation strategy",
        "Independent operating model development",
        "Transitional service requirements",
        "Organisational and management establishment",
        "Technology and systems separation",
        "Brand and market positioning",
        "Operational readiness",
        "Independent business launch",
      ],
      closing:
        "Our objective is to establish commercially viable independent businesses while addressing the operational dependencies and complexities associated with corporate separation.",
    },
    {
      title: "Turnaround & Restructuring",
      paragraphs: [
        "Commercial and operational transformation of underperforming or financially distressed businesses.",
      ],
      bulletsLabel: "Our capabilities include:",
      bullets: [
        "Business viability assessment",
        "Identification of structural inefficiencies",
        "Revenue recovery strategies",
        "Operating cost optimisation",
        "Commercial restructuring",
        "Business model transformation",
        "Management and organisational restructuring",
        "Asset utilisation improvement",
        "Technology-enabled operational improvement",
        "Turnaround planning and implementation",
      ],
      closing:
        "Financial restructuring, insolvency-related activities and statutory processes are undertaken in coordination with appropriately qualified professionals.",
    },
    {
      title: "Special Situations",
      paragraphs: [
        "Assessment and pursuit of investment opportunities arising from exceptional commercial, financial or ownership circumstances.",
      ],
      bulletsLabel: "These may include:",
      bullets: [
        "Financially distressed businesses",
        "Underperforming portfolio companies",
        "Non-core corporate assets",
        "Founder succession challenges",
        "Ownership transitions",
        "Stalled commercial projects",
        "Discontinued business divisions",
        "Dormant brands and intellectual property",
        "Businesses requiring urgent commercial intervention",
      ],
      closing:
        "Each opportunity is evaluated according to its underlying viability, capital requirements, risks and realistic recovery potential.",
    },
    {
      title: "Revival & Salvage",
      paragraphs: [
        "Identification and recovery of commercial value from dormant businesses, discontinued products, heritage brands and underutilised commercial assets.",
        "Our approach evaluates whether value can be recovered through revival of the original business, repositioning, intellectual property commercialisation, alternative applications or selective asset disposal.",
        "Revival and salvage mandates may involve existing owners, creditors, investors or independently sponsored acquisition structures.",
      ],
    },
    {
      title: "Growth & Expansion",
      paragraphs: [
        "Development and implementation of growth strategies for acquired, established or independently originated businesses.",
      ],
      bulletsLabel: "Our capabilities include:",
      bullets: [
        "Organic growth strategies",
        "Acquisition-led expansion",
        "Geographic expansion",
        "Product and service diversification",
        "Franchise and replication models",
        "Platform business development",
        "New revenue stream development",
        "Commercial partnership strategies",
        "Technology-enabled scaling",
        "Organisational capability development",
      ],
      closing:
        "Growth may form part of a long-term ownership strategy or prepare a business for subsequent investment, recapitalisation or exit.",
    },
  ] satisfies CapitalStrategy[],
};

export const CAP_PORTFOLIO = {
  eyebrow: "Portfolio Value",
  heading: "Portfolio Management & Value Creation",
  image: unsplash("photo-1760921678729-9658c8b792bb"),
  imageAlt: "Large modern industrial and commercial building representing portfolio operating assets",
  intro: [
    "ByRoice works with investors and portfolio companies to improve commercial performance, operational effectiveness and long-term enterprise value.",
    "Our involvement may range from independent assessments and specific transformation mandates to ongoing strategic, executive or operational management.",
  ],
  items: [
    {
      title: "Commercial Performance",
      description:
        "Revenue enhancement, pricing strategies, customer acquisition, market expansion, commercial positioning and business development.",
    },
    {
      title: "Operational Improvement",
      description:
        "Process optimisation, cost reduction, procurement strategies, resource utilisation, operational standardisation and productivity improvement.",
    },
    {
      title: "Management & Governance",
      description:
        "Interim and contracted management, organisational restructuring, leadership development, governance frameworks, performance monitoring and management accountability.",
    },
    {
      title: "Technology & AI Transformation",
      description:
        "Technology audits, software implementation, process automation, artificial intelligence adoption, digital transformation and technology-enabled business model development.",
    },
    {
      title: "Brand & Commercial Repositioning",
      description:
        "Brand strategy, identity development, product repositioning, customer experience, market relevance and commercial redevelopment.",
    },
    {
      title: "Organisational & Cultural Integration",
      description:
        "Assessment and management of cultural differences arising from acquisitions, mergers, international ownership structures and geographically distributed operations.\n\nThrough the Cultural Distance Spectrum (CDS), ByRoice evaluates cultural distance and organisational compatibility, supporting management alignment, workforce integration, cross-cultural training and cultural readiness certification.",
    },
    {
      title: "Real Estate & Asset Optimisation",
      description:
        "Assessment and improvement of property utilisation, commercial leasing, physical infrastructure, asset monetisation and real estate-related operating costs.",
    },
    {
      title: "Portfolio Performance Monitoring",
      description:
        "Development of commercial, operational and financial performance frameworks, management dashboards, reporting systems and value-creation milestones.",
    },
  ],
  closing:
    "Portfolio management refers to strategic and operational management of portfolio businesses under defined mandates.",
};

export const CAP_VALUE_REALISATION = {
  eyebrow: "Long-Term Horizon",
  heading: "Growth, Scaling & Value Realisation",
  intro: [
    "Investment strategies are not necessarily structured around a predetermined exit.",
    "Depending on the characteristics of the business, investor objectives and commercial circumstances, ByRoice evaluates opportunities for continued ownership, reinvestment, expansion, recapitalisation or divestment.",
  ],
  pathways: [
    {
      title: "Grow & Scale",
      paragraphs: [
        "Development of businesses through organic growth, additional acquisitions, geographic expansion, product diversification, technology adoption and organisational development.",
        "Growth strategies may support long-term ownership and continued enterprise value creation.",
      ],
    },
    {
      title: "Recapitalisation & Ownership Restructuring",
      paragraphs: [
        "Assessment of opportunities to restructure ownership and capital arrangements, introduce new capital partners, facilitate partial liquidity or support subsequent stages of business growth.",
      ],
    },
    {
      title: "Exit Strategy & Execution",
      paragraphs: [
        "Development and implementation of strategies for the partial or complete realisation of investment value.",
      ],
      bulletsLabel: "Our capabilities include:",
      bullets: [
        "Exit readiness assessments",
        "Pre-exit business transformation",
        "Commercial value enhancement",
        "Indicative valuation assessment",
        "Strategic buyer identification",
        "Financial buyer identification",
        "Partial or complete divestment strategies",
        "Secondary transaction support",
        "Management buyout assessment",
        "Transaction preparation and coordination",
      ],
      closing:
        "Exit strategies are evaluated against continued ownership and growth opportunities rather than treated as an obligatory conclusion to every investment.",
    },
  ],
};

export const CAP_GCC = {
  eyebrow: "Global Capability Centres",
  heading: "Global Capability Centres for Private Capital",
  image: unsplash("photo-1718220216044-006f43e3a9b1"),
  imageAlt: "Modern corporate workspace supporting Global Capability Centres for portfolio companies",
  intro: [
    "ByRoice assists private equity firms, family offices and their portfolio companies in evaluating and establishing Global Capability Centres in India.",
    "For investment organisations, GCCs may support investment research, financial modelling, market intelligence, deal identification, portfolio monitoring, technology and administrative functions.",
  ],
  capabilitiesLead:
    "For portfolio companies, India-based capabilities may form part of a broader value-creation strategy involving:",
  capabilities: [
    "Operating cost optimisation",
    "Access to specialist talent",
    "Technology and software development",
    "Shared services establishment",
    "Research and analytical capabilities",
    "Process standardisation",
    "Business support functions",
    "Organisational scalability",
  ],
  closing: [
    "ByRoice evaluates dedicated GCC structures for individual portfolio companies as well as shared capability models across multiple businesses where commercially, legally and operationally appropriate.",
    "Our GCC Solutions practice integrates commercial feasibility, real estate, organisational development, technology, cultural integration, establishment and management.",
  ],
  link: { label: "Explore GCC Solutions", href: "/solutions/gcc" },
};

export const CAP_RESEARCH = {
  eyebrow: "Intelligence",
  heading: "Research & Investment Intelligence",
  intro: [
    "Research forms an integral part of our investment assessment, transaction advisory and value-creation activities.",
    "ByRoice draws upon established commercial and financial methodologies alongside proprietary research, indices and analytical frameworks.",
  ],
  lead: "Our research applications include:",
  applications: [
    "Industry and market assessments",
    "Business viability analysis",
    "Investment opportunity evaluation",
    "Organisational and cultural assessments",
    "Commercial risk analysis",
    "Business replication and scalability assessments",
    "Governance and institutional assessments",
    "Heritage brand and asset revival assessments",
    "Commercial benchmarking",
    "Technology and AI readiness assessments",
  ],
  closing:
    "Analytical methodologies are selected according to the characteristics of each opportunity rather than applying a uniform assessment framework across all industries and transactions.",
  inactiveLinkLabel: "Explore ByRoice Research",
};

export const CAP_ENGAGEMENT = {
  eyebrow: "How we engage",
  heading: "Engagement Models",
  intro:
    "ByRoice undertakes standalone assignments, comprehensive client mandates and independently sponsored investment initiatives.",
  models: [
    {
      title: "Research & Advisory",
      description:
        "Investment research, industry mapping, commercial assessments, investment thesis development, due diligence and strategic recommendations.",
    },
    {
      title: "Deal Origination Mandates",
      description:
        "Identification, screening and preliminary engagement with potential acquisition targets, business owners and commercial opportunities on behalf of clients.",
    },
    {
      title: "Buy-Side & Sell-Side Mandates",
      description:
        "Commercial assessment, transaction preparation, valuation support, negotiations, structuring and transaction coordination.",
    },
    {
      title: "Acquisition & Establishment Mandates",
      description:
        "Acquisition coordination, corporate carve-outs, business separation, operational establishment and post-acquisition readiness.",
    },
    {
      title: "Consolidation Mandates",
      description:
        "Development and implementation of industry consolidation strategies, including platform acquisitions, bolt-on acquisitions, integration and consolidated management structures.",
    },
    {
      title: "Transformation & Turnaround Mandates",
      description:
        "Commercial and operational improvement, business restructuring, technology transformation, recovery and value creation.",
    },
    {
      title: "Portfolio Management Mandates",
      description:
        "Strategic oversight, interim management, contracted management, operational improvement and portfolio company development.",
    },
    {
      title: "Growth & Scaling Mandates",
      description:
        "Organic and inorganic growth, geographic expansion, business replication, franchise development, platform expansion and commercial diversification.",
    },
    {
      title: "Exit Mandates",
      description:
        "Exit preparation, commercial value enhancement, buyer identification, divestment strategy and transaction coordination.",
    },
    {
      title: "Independent Sponsorship",
      description:
        "Proprietary investment origination and execution in collaboration with capital partners, with participation in acquisition, management, value creation, growth and value realisation according to transaction-specific arrangements.",
    },
  ],
  closing:
    "Commercial arrangements may include professional fees, project-based fees, transaction-linked compensation, management fees, performance-linked compensation, revenue participation or equity participation, subject to the nature of the engagement and applicable regulatory requirements.",
};

export const CAP_APPROACH = {
  eyebrow: "Process",
  heading: "Our Approach",
  steps: [
    {
      title: "Identify & Assess",
      description:
        "Identify investment opportunities or evaluate opportunities presented by clients.\n\nAssess the business, industry, market environment, ownership structure, commercial fundamentals, operational capabilities, risks and potential for value creation.",
    },
    {
      title: "Architect",
      description:
        "Develop the investment thesis, commercial strategy, transaction structure, capital requirements, operating model and implementation roadmap.\n\nDetermine the appropriate approach, whether a standalone acquisition, consolidation, carve-out, turnaround, restructuring, revival or growth mandate.",
    },
    {
      title: "Execute",
      description:
        "Coordinate the agreed transaction or commercial mandate, including negotiations, acquisition activities, due diligence, specialist engagement, business separation, restructuring or operational implementation as applicable.",
    },
    {
      title: "Manage & Create Value",
      description:
        "Implement the agreed commercial, operational, organisational and technological strategies.\n\nWhere required, undertake integration, management, transformation, performance improvement and business development.",
    },
    {
      title: "Grow, Scale or Realise Value",
      description:
        "Evaluate continued ownership, reinvestment, organic expansion, further acquisitions, recapitalisation, partial divestment or complete exit according to the investment objectives and commercial circumstances.",
    },
  ],
  closing:
    "The scope, sequence and duration of activities are determined by the nature of each mandate. Clients may engage ByRoice at any individual stage without undertaking the entire investment lifecycle.",
};

export const CAP_INTEGRATED = {
  eyebrow: "Across ByRoice",
  heading: "Integrated Capabilities",
  intro:
    "Private Capital Solutions draws upon the wider commercial, technological, research and execution capabilities of ByRoice.",
  items: [
    {
      title: "Real Estate Solutions",
      description:
        "Commercial asset assessments, property acquisitions, leasing, asset repositioning, monetisation and real estate management.",
      href: "/solutions/real-estate",
    },
    {
      title: "Software & AI Solutions",
      description:
        "Technology due diligence, enterprise software, artificial intelligence assessments, systems integration, automation and technology-enabled value creation.",
      href: "/solutions/software-ai",
    },
    {
      title: "GCC Solutions",
      description:
        "Establishment, management and scaling of India-based capabilities for investment organisations and portfolio companies.",
      href: "/solutions/gcc",
    },
    {
      title: "Food & Beverage Solutions",
      description:
        "Commercial development, product innovation, restaurant concepts, franchising, operational transformation and growth of food and beverage businesses.",
      href: "/sectors/food-beverage",
    },
    {
      // ByRoice Research has no page yet, so this card is not a link.
      title: "ByRoice Research",
      description:
        "Investment intelligence, proprietary indices, analytical frameworks, cultural assessments, governance diagnostics and commercial research.",
      href: undefined,
    },
  ],
};

export const CAP_CONTACT = {
  label: "Contact",
  description:
    "For investment research, deal origination, acquisitions, divestments, consolidation, corporate carve-outs, business transformation, portfolio management or independently sponsored investment opportunities, connect with ByRoice.",
  button: { label: "Contact Private Capital Solutions", href: "/company#contact" },
};
