/**
 * Content for the GCC Solutions page (/solutions/gcc).
 *
 * Text with more than one paragraph separates them with a blank line ("\n\n").
 * Photography is from Unsplash (free licence, served from images.unsplash.com,
 * allowed in next.config.ts). Swap any `image` for your own photo at any time.
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const GCC_HERO = {
  title: "GCC Solutions",
  subtitle:
    "Advisory, establishment, management and transformation of Global Capability Centres in India.",
  image: unsplash("photo-1774069129040-05a274355383"),
  video: "/assets/GCC.mp4",
};

export const GCC_OVERVIEW = [
  "ByRoice works with international businesses, private equity firms and their portfolio companies to establish, manage and scale Global Capability Centres (GCCs) in India.",
  "Our engagements range from independent feasibility assessments and India entry strategies to the establishment and management of fully functional business capabilities.",
  "We bring together commercial advisory, real estate, organisational development, cultural integration, technology and implementation capabilities through a coordinated, mandate-based approach.",
  "Our objective is to establish Global Capability Centres that are commercially viable, operationally effective, culturally integrated and aligned with the wider strategic objectives of the parent organisation.",
];

export const GCC_INDIA = {
  heading: "India as a Global Capability Destination",
  image: unsplash("photo-1572021335469-31706a17aaef"),
  paragraphs: [
    "India offers international businesses access to a substantial professional talent pool, established technology ecosystems, competitive operating costs and developed commercial infrastructure.",
    "Beyond conventional outsourcing, India presents opportunities for organisations to establish dedicated capabilities across technology, finance, research, analytics, engineering, design and business operations.",
    "ByRoice evaluates the suitability of establishing these capabilities in India based on the client’s industry, organisational requirements, existing cost structures, talent requirements and long-term objectives.",
    "Our approach is not limited to cost reduction but extends to capability development, operational efficiency, innovation and organisational scalability.",
  ],
  /** The capability areas named in the second paragraph, shown as a ticker. */
  ticker: ["Technology", "Finance", "Research", "Analytics", "Engineering", "Design", "Business Operations"],
};

export const GCC_CULTURE = {
  heading: "Cultural Integration & Organisational Alignment",
  image: unsplash("photo-1690378820474-b468b8ee64d3"),
  intro: [
    "The effectiveness of a Global Capability Centre depends not only on talent, technology and operating costs, but also on the ability of people from different cultural environments to work together effectively.",
    "Through the Cultural Distance Spectrum (CDS), our proprietary cultural assessment framework, ByRoice helps organisations identify, understand and manage cultural differences between their home-country operations and their India-based teams.",
  ],
  challengesLead: "Our approach addresses three significant organisational challenges:",
  challenges: [
    {
      title: "Home-Country Clones",
      description:
        "Replicating the parent organisation’s home-country workplace culture without adequate consideration of local cultural realities.",
    },
    {
      title: "Cultural Disconnect",
      description:
        "Allowing the GCC to develop working practices and organisational behaviours that are incompatible with those of the parent organisation.",
    },
    {
      title: "Culture Shock",
      description:
        "Exposing employees and management to unfamiliar professional expectations, communication styles and workplace behaviours without adequate preparation.",
    },
  ],
  objective:
    "Our objective is to establish a working environment that preserves the parent organisation’s core values, professional standards and operational expectations while respecting the cultural context, professional expectations and legitimate needs of its India-based workforce.",
  principle:
    "We approach cultural integration as a process of mutual adaptation rather than one-sided cultural assimilation.",
  capabilities: [
    {
      title: "Cultural Assessment",
      description:
        "Assessment of cultural distance between the parent organisation and its prospective or existing India-based operations, identifying potential areas of friction, adaptation requirements and opportunities for organisational alignment.",
    },
    {
      title: "Workplace Culture & Governance",
      description:
        "Development of culturally informed workplace policies, communication protocols, management practices, reporting structures and professional expectations that support both the organisation and its employees.",
    },
    {
      title: "Cross-Cultural Training",
      description:
        "Structured training programmes for employees, managers and leadership teams in both the parent organisation and its India-based operations.\n\nTraining addresses country-specific cultural differences, communication, professional behaviour, workplace expectations, management styles and cross-cultural collaboration.",
    },
    {
      title: "Cultural Readiness & Certification",
      description:
        "CDS-based assessment, training and certification programmes designed to establish and demonstrate cultural readiness at individual, team and organisational levels.\n\nThese programmes can be tailored to specific countries, regions, organisations and professional environments.",
    },
    {
      title: "Continuous Cultural Alignment",
      description:
        "Periodic assessments to identify emerging cultural friction, evaluate organisational alignment and support the continued integration of geographically distributed teams as the GCC evolves and expands.",
    },
  ],
  closing:
    "Our cultural integration, training and certification capabilities are available as part of comprehensive GCC mandates or as standalone engagements for existing Global Capability Centres.",
  /** No CDS page exists yet, so this renders as an inactive button. */
  link: { label: "Explore the Cultural Distance Spectrum (CDS)" },
};

export interface GccCapability {
  title: string;
  description: string;
  image: string;
}

export const GCC_CAPABILITIES: GccCapability[] = [
  {
    title: "GCC Strategy & Feasibility",
    description:
      "Assessment of business requirements, functions suitable for relocation, operating costs, talent availability, location alternatives, regulatory considerations and commercial viability.\n\nDevelopment of GCC strategies, operating models, financial projections and implementation roadmaps aligned with the client’s organisational objectives.",
    image: unsplash("photo-1603201667141-5a2d4c673378"),
  },
  {
    title: "Location & Real Estate",
    description:
      "City selection, location assessment, office identification, commercial leasing, workspace planning, fit-out coordination and physical infrastructure establishment.\n\nLocation recommendations are based on talent availability, operating costs, connectivity, industry ecosystems and long-term scalability.",
    image: unsplash("photo-1600596525163-36b26caa9c89"),
  },
  {
    title: "Entity Establishment & Governance",
    description:
      "Coordination of corporate establishment, regulatory requirements, taxation, statutory compliance, governance structures and administrative systems through qualified professional partners.",
    image: unsplash("photo-1549923746-c502d488b3ea"),
  },
  {
    title: "Talent & Organisation",
    description:
      "Organisational design, workforce planning, leadership identification, compensation benchmarking, recruitment coordination and talent acquisition.\n\nWorkforce establishment is complemented by CDS-based cultural orientation, training and readiness assessments.",
    image: unsplash("photo-1577962917302-cd874c4e31d2"),
  },
  {
    title: "Cultural Integration & Development",
    description:
      "Cultural distance assessments, workplace culture development, cross-cultural training, individual and organisational certification, and ongoing cultural alignment between the GCC and its parent organisation.",
    image: unsplash("photo-1542323228-002ac256e7b8"),
  },
  {
    title: "Technology & Infrastructure",
    description:
      "Technology architecture, enterprise systems, digital infrastructure, software development, cybersecurity coordination, data governance and artificial intelligence implementation.\n\nTechnology solutions are designed around the client’s existing systems, operational requirements, security standards and future scalability.",
    image: unsplash("photo-1762163516269-3c143e04175c"),
  },
  {
    title: "Process Migration & Launch",
    description:
      "Identification and documentation of business processes, knowledge transfer, phased migration, systems integration, operational readiness assessments and launch coordination.",
    image: unsplash("photo-1603201667230-bd139210db18"),
  },
  {
    title: "GCC Management",
    description:
      "Interim or contracted management of Global Capability Centres, including operational oversight, performance monitoring, administrative coordination, workforce development, governance and organisational alignment.\n\nManagement responsibilities are defined according to the client’s requirements and the agreed engagement structure.",
    image: unsplash("photo-1718220216044-006f43e3a9b1"),
  },
  {
    title: "Transformation & Scaling",
    description:
      "Expansion, restructuring and modernisation of existing Global Capability Centres through additional capability development, operational improvement, automation, artificial intelligence adoption, cost optimisation and organisational transformation.",
    image: unsplash("photo-1621831337128-35676ca30868"),
  },
];

export const GCC_FUNCTIONS = {
  intro:
    "ByRoice assists organisations in establishing individual business functions or multidisciplinary capability centres based on their operational requirements.",
  items: [
    {
      title: "Technology & Software",
      description:
        "Software engineering, product development, application management, software testing, IT support and technology operations.",
    },
    {
      title: "Finance & Accounting",
      description:
        "Financial analysis, accounting, management reporting, financial modelling, transaction support and finance operations.",
    },
    {
      title: "Research & Analytics",
      description:
        "Market intelligence, industry research, investment research, business analytics, data analysis and decision-support functions.",
    },
    {
      title: "Engineering & Design",
      description:
        "Computer-based engineering, CAD, BIM, product design, technical documentation, simulation and engineering support.",
    },
    {
      title: "Business Operations",
      description:
        "Administrative functions, procurement support, documentation, vendor coordination, workflow management and business support services.",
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
        "Artificial intelligence development, enterprise AI implementation, workflow automation, data engineering and intelligent process optimisation.",
    },
  ],
  closing:
    "The suitability of each function for establishment in India is evaluated through commercial, operational, technological and cultural assessments.",
};

export const GCC_ENGAGEMENT = {
  intro:
    "ByRoice undertakes individual assignments, comprehensive GCC establishment mandates and ongoing management engagements.",
  models: [
    {
      title: "Advisory",
      description:
        "Independent feasibility assessments, India entry strategies, location selection, operating model development and commercial planning.",
    },
    {
      title: "Build & Transfer",
      description:
        "Establishment of the GCC, including physical infrastructure, organisational structure, workforce, technology and operational readiness, followed by handover to the client.",
    },
    {
      title: "Build, Operate & Transfer (BOT)",
      description:
        "Establishment and management of the GCC for an agreed period, followed by the transfer of operational responsibilities to the client’s management.",
    },
    {
      title: "Build & Manage",
      description:
        "Establishment and continued management of the GCC under a defined contractual arrangement.",
    },
    {
      title: "Transform & Scale",
      description:
        "Modernisation, restructuring, expansion and performance improvement of existing Global Capability Centres.",
    },
    {
      title: "Cultural Integration, Training & Certification",
      description:
        "Standalone CDS-based cultural assessments, organisational alignment, workforce training, leadership development and cultural readiness certification for new and existing Global Capability Centres.",
    },
  ],
  closing:
    "Ownership, governance, operational responsibilities, commercial arrangements and transfer conditions are determined according to the requirements of each engagement.",
};

export const GCC_PRIVATE_EQUITY = {
  heading: "GCCs for Private Equity & Portfolio Companies",
  image: unsplash("photo-1549483249-f0b359d1e289"),
  paragraphs: [
    "ByRoice works with private equity firms, family offices and investment organisations to evaluate opportunities for establishing India-based capabilities within their own organisations and across their portfolio companies.",
    "For investment organisations, these capabilities may include investment research, financial modelling, market intelligence, deal identification, portfolio monitoring, technology and administrative functions.",
    "For portfolio companies, GCC establishment may form part of a broader value-creation strategy involving operating cost optimisation, access to specialist talent, technology enablement, business transformation and organisational scalability.",
    "Engagements may involve establishing dedicated centres for individual portfolio companies or developing shared capability structures across multiple businesses where commercially, legally and operationally appropriate.",
    "Through our Private Capital Solutions practice, GCC establishment can also be incorporated into acquisition strategies, post-acquisition transformation, corporate carve-outs, consolidation mandates and portfolio growth initiatives.",
  ],
  link: { label: "Explore Private Capital Solutions", href: "/solutions/capital" },
};

export const GCC_APPROACH = {
  steps: [
    {
      title: "Audit & Assess",
      description:
        "Understand the organisation, its existing operations, cost structures, workforce, technology, business processes, cultural environment and strategic objectives.\n\nEvaluate which functions can be effectively established in India and identify the commercial, operational and cultural implications.",
    },
    {
      title: "Architect",
      description:
        "Develop the GCC’s operating model, financial structure, location strategy, organisational design, technology architecture, governance framework and cultural integration strategy.",
    },
    {
      title: "Establish",
      description:
        "Coordinate corporate establishment, workspace development, infrastructure, recruitment, technology deployment, cultural training and organisational readiness.",
    },
    {
      title: "Transition & Launch",
      description:
        "Undertake knowledge transfer, process migration, systems integration, workforce orientation, cultural readiness assessments and operational launch.",
    },
    {
      title: "Manage, Transfer or Scale",
      description:
        "Continue management, transfer operational responsibilities to the client or expand the GCC’s capabilities according to the agreed mandate.",
    },
  ],
  closing:
    "Cultural alignment, performance assessment and organisational development remain integral throughout the GCC lifecycle.",
};

export interface GccLocation {
  city: string;
  state: string;
  lat: number;
  lng: number;
  image: string;
}

export const GCC_LOCATIONS_TEXT = {
  intro: "ByRoice evaluates established and emerging GCC destinations across India.",
  listLead: "Potential locations include:",
  closing: [
    "Location selection is determined by talent requirements, infrastructure, connectivity, operating costs, industry ecosystems, workforce considerations and long-term scalability.",
    "Our recommendations are based on the requirements of the client rather than a predetermined geographic preference.",
  ],
};

export const GCC_LOCATIONS: GccLocation[] = [
  { city: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946, image: unsplash("photo-1596796679119-7cf1a9e5448b") },
  { city: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, image: unsplash("photo-1661366698983-3cb843219300") },
  { city: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673, image: unsplash("photo-1590123732197-e7079d2ceb89") },
  { city: "Thiruvananthapuram", state: "Kerala", lat: 8.5241, lng: 76.9366, image: unsplash("photo-1644773182204-f0bf03cae0cb") },
  { city: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558, image: unsplash("photo-1655275599588-93f142e4678c") },
];

export const GCC_INTEGRATED = {
  heading: "Integrated Capabilities",
  intro:
    "GCC Solutions draws upon the wider commercial, technological, research and execution capabilities of ByRoice.",
  items: [
    {
      title: "Real Estate Solutions",
      description:
        "Location assessment, commercial leasing, workspace establishment and physical infrastructure coordination.",
      href: "/solutions/real-estate",
    },
    {
      title: "Private Capital Solutions",
      description:
        "GCC establishment for investment organisations and portfolio companies as part of broader commercial and value-creation mandates.",
      href: "/solutions/capital",
    },
    {
      title: "Software & AI Solutions",
      description:
        "Technology infrastructure, enterprise software, digital transformation, artificial intelligence and automation.",
      href: "/solutions/software-ai",
    },
    {
      // ByRoice Research has no page yet, so this card is not a link.
      title: "ByRoice Research — Cultural Distance Spectrum",
      description:
        "Cultural assessment, organisational alignment, cross-cultural training and individual and organisational cultural readiness certification.",
      href: undefined,
    },
  ],
};

export const GCC_CONTACT = {
  label: "Contact",
  description:
    "For GCC feasibility assessments, India entry strategies, establishment mandates, cultural integration, training, certification, management or expansion requirements, connect with ByRoice.",
  button: { label: "Contact GCC Solutions", href: "/company#contact" },
};
