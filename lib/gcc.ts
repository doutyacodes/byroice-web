/**
 * Content for the Market Entry & GCC Solutions page (/solutions/gcc).
 *
 * Text with more than one paragraph separates them with a blank line ("\n\n").
 * Photography is from Unsplash (free licence, served from images.unsplash.com,
 * allowed in next.config.ts). Swap any `image` for your own photo at any time.
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const GCC_HERO = {
  title: "Market Entry & GCC Solutions",
  subtitle: "Access India’s markets. Access India’s capabilities.",
  image: unsplash("photo-1774069129040-05a274355383"),
  video: "/assets/GCC.mp4",
};

export const GCC_OVERVIEW = [
  "ByRoice assists international businesses in entering, establishing, transforming and expanding their commercial and operational presence in India.",
  "India presents international businesses with two distinct opportunities: access to a large and evolving commercial market, and access to a diverse talent pool supported by established technology, professional services and business ecosystems.",
  "Our engagements range from independent market assessments and feasibility studies to comprehensive establishment, implementation and launch mandates.",
  "We work with international businesses, entrepreneurs, private equity firms, family offices and their portfolio companies, irrespective of their size or stage of development.",
];

/** The two complementary offerings, shown as cards beneath the overview. */
export const GCC_OFFERINGS = {
  lead: "ByRoice helps organisations pursue both opportunities through two complementary offerings:",
  items: [
    {
      title: "Market Entry",
      description:
        "For international businesses seeking to introduce their products and services, establish commercial operations and grow within the Indian market.",
    },
    {
      title: "Global Capability Centres (GCCs)",
      description:
        "For international organisations seeking to establish dedicated business, technology, research and operational capabilities in India.",
    },
  ],
};

export const GCC_INDIA = {
  heading: "India as a Market & Capability Destination",
  image: unsplash("photo-1666508130505-56624ed4b73e"),
  paragraphs: [
    "India is not a single homogeneous market. Its regional diversity, consumer behaviour, purchasing power, business practices, regulatory requirements and commercial ecosystems create both opportunities and challenges for international organisations.",
    "Successful market entry requires more than introducing a product or establishing a local office. It requires an understanding of where demand exists, how customers can be reached, which commercial structures are appropriate and how the business can establish a sustainable presence.",
    "Similarly, establishing business capabilities in India requires more than access to competitively priced talent. Location, organisational design, technology, governance, cultural alignment and operational readiness all influence the effectiveness of an India-based centre.",
    "ByRoice evaluates these factors in the context of each organisation’s commercial objectives, operational requirements and long-term strategy.",
  ],
};

export const MARKET_ENTRY = {
  heading: "Market Entry",
  intro: [
    "ByRoice assists international businesses in identifying, evaluating and pursuing commercial opportunities in India.",
    "We work with organisations at different stages of their India journey, from businesses exploring the market for the first time to established international brands seeking to restructure or expand their existing Indian operations.",
  ],
  capabilitiesLabel: "Market Entry Capabilities",
  capabilities: [
    {
      title: "Market Intelligence & Opportunity Assessment",
      description:
        "Market sizing, demand assessment, competitive intelligence, customer segmentation, regional market analysis, consumer behaviour and identification of commercial opportunities.\n\nWe assess not only whether a market exists, but also where an organisation can realistically compete and establish a commercially viable position.",
    },
    {
      title: "Commercial Feasibility",
      description:
        "Assessment of pricing, landed costs, operating expenses, distribution margins, investment requirements, revenue potential and commercial risks.\n\nWe evaluate the financial and operational viability of entering India before significant resources are committed.",
    },
    {
      title: "Market Entry Strategy",
      description:
        "Development of appropriate entry models, commercial structures, geographic priorities, investment strategies and implementation roadmaps.\n\nWe evaluate alternative routes into India, including direct entry, distribution, licensing, franchising, joint ventures and acquisitions.",
    },
    {
      title: "Regulatory & Commercial Readiness",
      description:
        "Identification of applicable regulatory requirements, import restrictions, product registrations, sector-specific licensing, taxation, certification and statutory obligations.\n\nLegal, regulatory and compliance requirements are addressed in coordination with qualified professional partners.",
    },
    {
      title: "Product & Brand Localisation",
      description:
        "Assessment and adaptation of products, services, packaging, pricing, brand positioning and communication to suit Indian market conditions.\n\nOur objective is to establish local commercial relevance without compromising the organisation’s core identity or international brand positioning.",
    },
    {
      title: "Partner Identification & Development",
      description:
        "Identification, assessment and engagement of potential importers, distributors, dealers, franchisees, manufacturers, suppliers and strategic commercial partners.\n\nOur capabilities include partner screening, commercial evaluation, negotiation support and coordination of partnership establishment.",
    },
    {
      title: "Sales & Distribution Development",
      description:
        "Development of sales structures and distribution strategies across retail, wholesale, institutional, e-commerce and direct-to-consumer channels.\n\nEngagements may include distributor onboarding, dealer network development, sales team establishment, customer acquisition strategies and commercial process development.",
    },
    {
      title: "Digital & Technology Establishment",
      description:
        "Development of websites, e-commerce platforms, customer management systems, sales infrastructure, enterprise applications and other digital capabilities required for Indian operations.\n\nTechnology requirements are addressed through ByRoice’s Software & AI Solutions.",
    },
    {
      title: "Commercial Establishment",
      description:
        "Establishment of local sales offices, representative offices, regional headquarters, showrooms and other commercial facilities.\n\nOur capabilities encompass location assessment, property sourcing, workspace establishment, recruitment, technology infrastructure and coordination of administrative requirements.",
    },
    {
      title: "Market Launch & Activation",
      description:
        "Planning and coordination of product launches, brand introductions, trade engagements, channel activation, promotional initiatives and initial customer acquisition activities.\n\nWe work towards establishing a functional commercial presence rather than concluding engagements at the strategy stage.",
    },
    {
      title: "Market Expansion & Transformation",
      description:
        "Assessment and transformation of existing India-based operations, including geographic expansion, channel restructuring, commercial repositioning, product portfolio development, technology integration and sales transformation.",
    },
    {
      title: "Acquisition & Partnership-Led Entry",
      description:
        "Identification and evaluation of existing Indian businesses, strategic partnerships, joint ventures and acquisition opportunities as alternative routes into the market.\n\nTransaction-related engagements may draw upon ByRoice’s Private Capital Solutions.",
    },
  ],
};

export const GCC_ROUTES = {
  heading: "Routes to Market",
  intro:
    "There is no single entry model suitable for every international business. The appropriate structure depends on the organisation’s products, industry, investment capacity, regulatory requirements, desired level of control and long-term commercial objectives.",
  items: [
    {
      title: "Distribution-Led Entry",
      description:
        "Entering India through established importers, distributors, dealers or commercial representatives without immediately establishing extensive local infrastructure.",
    },
    {
      title: "Direct Market Entry",
      description:
        "Establishing a dedicated Indian commercial presence, including local sales teams, offices, digital platforms and distribution capabilities.",
    },
    {
      title: "Licensing & Franchising",
      description:
        "Entering India through local partners authorised to manufacture, distribute or operate under the international organisation’s brand, intellectual property or business model.",
    },
    {
      title: "Joint Ventures & Strategic Partnerships",
      description:
        "Establishing a commercial presence through collaboration with Indian businesses possessing complementary capabilities, infrastructure, relationships or market access.",
    },
    {
      title: "Acquisition-Led Entry",
      description:
        "Entering the Indian market through the acquisition of, or investment in, an existing business with established customers, infrastructure, distribution or operational capabilities.",
    },
    {
      title: "Digital-First Entry",
      description:
        "Establishing an initial commercial presence through digital platforms and online channels, where commercially and legally appropriate, before committing to extensive physical infrastructure.",
    },
  ],
  closing:
    "ByRoice assists organisations in evaluating, selecting and implementing the most appropriate route based on their specific requirements.",
};

export const MARKET_ENTRY_INDUSTRIES = {
  heading: "Market Entry Industries",
  intro: "Our market entry capabilities are applicable across a range of industries, including:",
  items: [
    "Food & Beverage",
    "Consumer Products & Retail",
    "Luxury & Lifestyle",
    "Industrial Products & Engineering",
    "Healthcare & Medical Equipment",
    "Software & Technology",
    "Tourism & Hospitality",
    "Sports & Entertainment",
    "Professional & Business Services",
    "Education & Training",
  ],
  closing:
    "Industry-specific requirements are assessed as part of each mandate, with specialist expertise brought in where necessary.",
};

export const GCC_INTRO = {
  heading: "Global Capability Centres",
  paragraphs: [
    "ByRoice assists international organisations in establishing, developing and transforming dedicated business capabilities in India.",
    "Our engagements range from the establishment of small specialist teams to multidisciplinary Global Capability Centres supporting multiple business functions.",
    "We work with organisations seeking to access specialist talent, develop technology capabilities, improve operational efficiency, expand organisational capacity or establish new centres of expertise.",
    "The size, structure and operating model of each centre are determined by the organisation’s requirements rather than a predetermined minimum workforce or investment size.",
  ],
  capabilitiesLabel: "GCC Capabilities",
};

export interface GccCapability {
  title: string;
  description: string;
  image: string;
}

const CAP_IMAGES = [
  unsplash("photo-1460925895917-afdab827c52f"),
  unsplash("photo-1600596525163-36b26caa9c89"),
  unsplash("photo-1473186505569-9c61870c11f9"),
  unsplash("photo-1698680746129-89aea8bb512d"),
  unsplash("photo-1650526087824-163941841b52"),
];

const GCC_CAPABILITY_TEXT: { title: string; description: string }[] = [
  {
    title: "Capability Assessment & Feasibility",
    description:
      "Evaluation of existing business functions, operational requirements, workforce needs, technology dependencies, cost structures and the suitability of establishing specific capabilities in India.\n\nWe assess which functions can be established in India, which require adaptation and which are better retained within existing operations.",
  },
  {
    title: "GCC Strategy & Operating Model",
    description:
      "Development of the centre’s scope, organisational structure, ownership model, governance framework, investment requirements and implementation roadmap.\n\nOperating models are designed around the parent organisation’s strategic and operational objectives.",
  },
  {
    title: "Location Strategy",
    description:
      "Assessment of established and emerging capability destinations across India based on talent availability, operating costs, infrastructure, connectivity, industry ecosystems and long-term scalability.",
  },
  {
    title: "Workspace & Infrastructure",
    description:
      "Identification and establishment of suitable office facilities, including property sourcing, leasing, workspace planning, fit-out coordination, physical infrastructure and workplace readiness.\n\nRemote-first, hybrid and office-based models are evaluated according to the requirements of the organisation.",
  },
  {
    title: "Talent & Organisational Development",
    description:
      "Workforce planning, organisational design, leadership identification, compensation benchmarking, recruitment coordination and establishment of specialist teams.\n\nOur approach considers technical competence, organisational compatibility, cultural readiness and long-term workforce development.",
  },
  {
    title: "Technology & Digital Infrastructure",
    description:
      "Establishment of the technology environment required to support India-based operations, including enterprise systems, collaboration platforms, software infrastructure, data management and cybersecurity coordination.",
  },
  {
    title: "Process Migration & Knowledge Transfer",
    description:
      "Assessment, documentation and coordinated migration of business processes, operational knowledge, workflows and responsibilities from existing operations to India-based teams.",
  },
  {
    title: "Cultural Integration & Organisational Alignment",
    description:
      "Assessment and management of cultural differences between parent organisations and India-based teams, supported by ByRoice’s proprietary research and cultural assessment frameworks.",
  },
  {
    title: "Operational Readiness & Launch",
    description:
      "Coordination of workforce establishment, technology deployment, infrastructure readiness, process integration, training, governance and initial operational validation.",
  },
  {
    title: "GCC Transformation & Scaling",
    description:
      "Expansion, restructuring and transformation of existing capability centres through organisational redesign, technology modernisation, AI integration, automation, cost optimisation and development of additional business functions.",
  },
];

export const GCC_CAPABILITIES: GccCapability[] = GCC_CAPABILITY_TEXT.map((item, index) => ({
  ...item,
  image: CAP_IMAGES[index % CAP_IMAGES.length],
}));

export const GCC_FUNCTIONS = {
  heading: "GCC Business Functions",
  intro:
    "ByRoice assists organisations in establishing individual specialist functions or multidisciplinary capability centres across the following areas.",
  items: [
    {
      title: "Technology & Software",
      description:
        "Software engineering, product development, application management, quality assurance, IT support, technology operations and digital product development.",
    },
    {
      title: "Finance & Accounting",
      description:
        "Accounting, financial analysis, management reporting, financial modelling, transaction support and finance operations.",
    },
    {
      title: "Research & Analytics",
      description:
        "Market intelligence, industry research, investment research, data analysis, business analytics and decision-support functions.",
    },
    {
      title: "Engineering & Design",
      description:
        "Computer-based engineering, CAD, BIM, technical documentation, product design, simulation and engineering support.",
    },
    {
      title: "Business Operations",
      description:
        "Administrative functions, procurement support, documentation, workflow management, vendor coordination and business support functions.",
    },
    {
      title: "Customer Operations",
      description:
        "Customer support, service coordination, client administration and digitally enabled customer operations.",
    },
    {
      title: "Marketing & Creative",
      description:
        "Digital marketing, graphic design, content development, brand support, market research and marketing operations.",
    },
    {
      title: "AI & Automation",
      description:
        "Artificial intelligence development, enterprise AI implementation, data engineering, workflow automation and intelligent process optimisation.",
    },
  ],
  closing:
    "The suitability of each function for establishment in India is evaluated through commercial, operational, technological, regulatory and cultural assessments.",
};

export const GCC_SHARED = {
  heading: "Shared Establishment Capabilities",
  intro: [
    "Market entry and GCC establishment serve different commercial objectives but share several underlying requirements.",
    "ByRoice brings these capabilities together through a coordinated, mandate-based approach.",
  ],
  items: [
    {
      title: "Entity Establishment & Governance",
      description:
        "Coordination of corporate establishment, ownership structures, statutory registrations, taxation, regulatory requirements, governance and administrative systems through qualified professional partners.",
    },
    {
      title: "Real Estate & Physical Infrastructure",
      description:
        "Location assessment, commercial property identification, leasing, workspace planning, fit-out coordination and physical infrastructure establishment.",
    },
    {
      title: "Talent & Recruitment",
      description:
        "Organisational design, workforce planning, leadership identification, compensation assessment, recruitment and team establishment.",
    },
    {
      title: "Software & AI",
      description:
        "Website development, software engineering, enterprise systems, digital infrastructure, artificial intelligence, automation and technology integration.",
    },
    {
      title: "Research & Intelligence",
      description:
        "Market intelligence, industry analysis, commercial feasibility, location assessment, proprietary research frameworks and decision-support tools.",
    },
    {
      title: "Commercial & Strategic Partnerships",
      description:
        "Identification and assessment of potential commercial partners, specialist service providers, suppliers, distributors and strategic collaborators.",
    },
    {
      title: "Operational Establishment & Transition",
      description:
        "Coordination of systems, infrastructure, workforce, governance, commercial processes and operational readiness, followed by launch and transition to the client.",
    },
  ],
};

export const GCC_CULTURE = {
  heading: "Cultural Integration & Organisational Alignment",
  image: unsplash("photo-1518135714426-c18f5ffb6f4d"),
  intro: [
    "International businesses entering India encounter cultural differences that influence commercial relationships, communication, workplace expectations, management practices and organisational behaviour.",
    "These differences can affect both the effectiveness of India-based teams and the ability of international businesses to engage successfully with local customers and commercial partners.",
    "Through the Cultural Distance Spectrum (CDS), ByRoice’s proprietary cultural assessment framework, we help organisations identify, understand and manage cultural differences.",
  ],
  challengesLead: "Our organisational integration approach addresses three significant challenges.",
  challenges: [
    {
      title: "Home-Country Clones",
      description:
        "Replicating the parent organisation’s workplace culture without adequate consideration of local cultural realities.",
    },
    {
      title: "Cultural Disconnect",
      description:
        "Allowing India-based operations to develop working practices and organisational behaviours that are incompatible with those of the parent organisation.",
    },
    {
      title: "Culture Shock",
      description:
        "Exposing employees and management to unfamiliar professional expectations, communication styles and workplace behaviours without adequate preparation.",
    },
  ],
  objective:
    "Our objective is to establish a working environment that preserves the parent organisation’s core values, professional standards and operational expectations while respecting the cultural context and legitimate needs of its India-based workforce.",
  principle:
    "We approach cultural integration as a process of mutual adaptation rather than one-sided cultural assimilation.",
  capabilitiesLead: "Our capabilities include:",
  capabilities: [
    "Cultural Assessment",
    "Cultural Readiness Assessment",
    "Workplace Culture & Governance",
    "Cross-Cultural Training",
    "Organisational Alignment",
    "Continuous Cultural Alignment",
  ],
  closing:
    "These capabilities are available as part of comprehensive Market Entry and GCC mandates or as standalone engagements for existing India-based operations.",
  /** No CDS page exists yet, so this renders as an inactive button. */
  link: { label: "Explore the Cultural Distance Spectrum (CDS)" },
};

export const GCC_ENGAGEMENT = {
  intro:
    "ByRoice undertakes standalone assignments, defined-scope engagements and comprehensive establishment mandates. Organisations may engage us at any stage of their India journey, from initial assessment to implementation, launch or transformation.",
  models: [
    {
      title: "Advisory & Feasibility",
      description:
        "Independent assessments covering market opportunities, commercial viability, capability establishment, location selection, entry strategies and operating models.",
    },
    {
      title: "Partner Identification & Commercial Development",
      description:
        "Defined-scope engagements covering identification, assessment and engagement of distributors, franchisees, commercial partners, strategic collaborators and acquisition targets.",
    },
    {
      title: "Market Entry & Launch",
      description:
        "Comprehensive or defined-scope mandates covering market assessment, commercial planning, brand localisation, partner development, local establishment and market launch.",
    },
    {
      title: "Build & Transfer",
      description:
        "Establishment of commercial operations, specialist teams or Global Capability Centres, followed by the transfer of operational responsibilities to the client.",
    },
    {
      title: "Build, Operate & Transfer (BOT)",
      description:
        "Establishment and transitional management of India-based operations for a defined period, followed by transfer to the client. The scope, duration, responsibilities and transfer conditions are established at the commencement of the mandate.",
    },
    {
      title: "Transform & Scale",
      description:
        "Transformation, restructuring, modernisation and expansion of existing India-based commercial operations and capability centres.",
    },
    {
      title: "Cultural Integration & Training",
      description:
        "Standalone cultural assessment, workplace alignment, cross-cultural training and organisational development engagements.",
    },
  ],
  closing:
    "Commercial arrangements, ownership structures, governance, operational responsibilities and deliverables are determined according to the requirements of each mandate.",
};

export const GCC_PRIVATE_EQUITY = {
  heading: "Private Equity, Family Offices & Portfolio Companies",
  image: unsplash("photo-1549483249-f0b359d1e289"),
  lead: "India presents private equity firms, family offices and their portfolio companies with opportunities for both commercial expansion and capability development.",
  intro:
    "ByRoice assists investment organisations in evaluating and implementing India-based opportunities at both the investment organisation and portfolio company levels.",
  blocks: [
    {
      title: "For Investment Organisations",
      text: "Establishment of specialist capabilities supporting investment research, market intelligence, financial modelling, deal identification, transaction support, portfolio monitoring, technology and administrative functions.",
      bullets: [] as string[],
    },
    {
      title: "For Portfolio Companies",
      text: "Development and implementation of India strategies focused on:",
      bullets: [
        "Entry into the Indian market",
        "New revenue opportunities",
        "Sales and distribution establishment",
        "Acquisition-led market entry",
        "Access to specialist talent",
        "Technology and product development",
        "Operating cost optimisation",
        "Business process transformation",
        "AI and automation",
        "Organisational scalability",
      ],
    },
    {
      title: "Portfolio-Level Opportunities",
      text: "Where appropriate, ByRoice evaluates opportunities to establish shared capability structures across multiple portfolio companies, subject to commercial, legal, governance and operational requirements.",
      bullets: [] as string[],
    },
  ],
  closing:
    "Through our Private Capital Solutions, market entry and capability establishment may also be incorporated into acquisition strategies, corporate carve-outs, industry consolidation, post-acquisition transformation and portfolio value-creation mandates.",
  link: { label: "Explore Private Capital Solutions", href: "/solutions/capital" },
};

export const GCC_APPROACH = {
  intro:
    "Every mandate begins with an assessment of the organisation, its objectives and the commercial or operational opportunity it seeks to pursue. Our approach follows ByRoice’s structured mandate framework.",
  steps: [
    {
      title: "Audit",
      description:
        "Understand the organisation, its products, services, capabilities, existing operations and strategic objectives.\n\nAssess the Indian market or capability opportunity, commercial feasibility, regulatory requirements, organisational readiness, cultural considerations and potential risks.",
    },
    {
      title: "Architect",
      description:
        "Develop the appropriate market entry or GCC strategy.\n\nDefine the commercial structure, operating model, location strategy, organisational requirements, technology infrastructure, governance framework, investment requirements and implementation roadmap.",
    },
    {
      title: "Build",
      description:
        "Coordinate the establishment of the required commercial or operational capabilities.\n\nDepending on the mandate, this may include entity establishment, partner development, recruitment, workspace establishment, technology development, infrastructure coordination, distribution development and process integration.",
    },
    {
      title: "Launch",
      description:
        "Coordinate commercial activation, product introduction, channel onboarding, workforce readiness, knowledge transfer and operational launch.\n\nConclude the mandate through a structured handover, agreed transitional support or subsequent transformation and expansion engagements.",
    },
  ],
  closing:
    "Our objective is to move organisations from assessment and intent to a functional commercial or operational presence in India.",
};

export interface GccLocation {
  city: string;
  state: string;
  lat: number;
  lng: number;
  /** Optional photo shown on the city card; cities without one show text only. */
  image?: string;
}

export const GCC_LOCATIONS_TEXT = {
  intro:
    "ByRoice evaluates established and emerging commercial and capability destinations across India.",
  listLead: "Potential locations include:",
  closing: [
    "For market entry mandates, location decisions are influenced by customer concentration, distribution infrastructure, commercial accessibility, regional demand and sector-specific requirements.",
    "For GCC mandates, location decisions are influenced by talent availability, industry ecosystems, operating costs, infrastructure, connectivity, workforce considerations and long-term scalability.",
    "Our recommendations are based on the requirements of each organisation rather than a predetermined geographic preference.",
  ],
};

export const GCC_LOCATIONS: GccLocation[] = [
  { city: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946, image: unsplash("photo-1596796679119-7cf1a9e5448b") },
  { city: "Mumbai", state: "Maharashtra", lat: 19.076, lng: 72.8777 },
  { city: "Delhi NCR", state: "Delhi & National Capital Region", lat: 28.6139, lng: 77.209 },
  { city: "Hyderabad", state: "Telangana", lat: 17.385, lng: 78.4867 },
  { city: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, image: unsplash("photo-1661366698983-3cb843219300") },
  { city: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567 },
  { city: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714 },
  { city: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639 },
  { city: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673, image: unsplash("photo-1590123732197-e7079d2ceb89") },
  { city: "Thiruvananthapuram", state: "Kerala", lat: 8.5241, lng: 76.9366, image: unsplash("photo-1644773182204-f0bf03cae0cb") },
  { city: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558, image: unsplash("photo-1655275599588-93f142e4678c") },
];

export const GCC_MANDATES = {
  heading: "Selected Mandates",
  items: [
    {
      title: "AI-Enabled Energy Management System",
      category: "United Kingdom & India | Technology & Energy",
      description:
        "Development of an AI-enabled Energy Management System for a UK-based client, alongside recruitment and the establishment of technology development capabilities in Bengaluru, India.",
      solutions: ["GCC", "Software & AI", "Real Estate"],
      status: "Ongoing",
    },
  ],
  link: { label: "Explore Our Work", href: "/our-work" },
};

export const GCC_INTEGRATED = {
  heading: "Integrated Solutions",
  intro: "Market Entry & GCC Solutions draws upon the wider capabilities of ByRoice.",
  items: [
    {
      title: "Private Capital Solutions",
      description:
        "Investment origination, acquisitions, transaction support, strategic partnerships and portfolio transformation.",
      href: "/solutions/capital" as string | undefined,
    },
    {
      title: "Real Estate Solutions",
      description:
        "Commercial property identification, leasing, location assessment, workspace establishment and commercial asset development.",
      href: "/solutions/real-estate" as string | undefined,
    },
    {
      title: "Software & AI Solutions",
      description:
        "Website and software development, digital transformation, enterprise systems, artificial intelligence and automation.",
      href: "/solutions/software-ai" as string | undefined,
    },
    {
      // The sector pages are not in the menu yet, so these three cards are not links.
      title: "Food & Beverage Solutions",
      description:
        "Food and beverage product development, commercialisation, brand establishment, restaurant development and business transformation.",
      href: undefined as string | undefined,
    },
    {
      title: "Sports, Media & Entertainment Solutions",
      description:
        "Sports and entertainment property development, competition design, commercial strategy, licensing and market development.",
      href: undefined as string | undefined,
    },
    {
      title: "Tourism & Hospitality Solutions",
      description:
        "Hospitality business development, destination development, commercial feasibility, experiential tourism and asset repositioning.",
      href: undefined as string | undefined,
    },
    {
      title: "ByRoice Research",
      description:
        "Proprietary research, market intelligence, cultural assessment frameworks, indices and decision-support tools.",
      href: "/research/publications" as string | undefined,
    },
  ],
};

export const GCC_CONTACT = {
  label: "Establish Your Presence in India",
  description:
    "Whether you are evaluating India as a potential market, introducing a new product, establishing a local sales office, developing a specialist technology team or building a multidisciplinary Global Capability Centre, ByRoice can assist at any stage of your journey.",
  secondary: "From assessment and strategy to establishment, launch and transformation.",
  tagline: "Independent thinking. Relentless execution.",
  button: { label: "Contact Market Entry & GCC Solutions", href: "/contact" },
};
