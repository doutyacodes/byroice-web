import type { ExpandListItem } from "@/components/gcc/ExpandList";

/**
 * Content for the Software & AI Solutions page (/solutions/software-ai).
 *
 * Text with more than one paragraph separates them with a blank line ("\n\n").
 * Photography is served from Unsplash (allowed in next.config.ts).
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const SW_HERO = {
  eyebrow: "ByRoice · Solutions",
  title: "Software & AI Solutions",
  subtitle:
    "Technology advisory, software development, artificial intelligence implementation and digital transformation.",
  image: unsplash("photo-1794535252347-15a16386427e"),
  imageAlt: "Monochrome geometric architectural glass facade representing structured software architecture",
};

export const SW_OVERVIEW = [
  "ByRoice works with businesses, entrepreneurs, investors, asset owners and institutions to develop and implement technology solutions aligned with their commercial and operational objectives.",
  "Our engagements range from independent technology assessments and AI feasibility studies to the development of software products, digital platforms, enterprise systems and AI-enabled solutions.",
  "We approach technology from a commercial and operational perspective, evaluating where software, automation and artificial intelligence can improve existing capabilities, address structural inefficiencies or enable entirely new business models.",
  "Our objective is to develop technology that serves a defined purpose, delivers measurable value and remains relevant as the organisation evolves.",
];

export const SW_AI_READINESS = {
  eyebrow: "Readiness",
  heading: "Artificial Intelligence & Organisational Readiness",
  image: unsplash("photo-1506399558188-acca6f8cbf41"),
  imageAlt: "Minimalist server rack infrastructure inside a dark enterprise data environment",
  intro: [
    "The adoption of artificial intelligence does not necessarily require the replacement of existing systems, processes or human capabilities.",
    "ByRoice evaluates artificial intelligence at the level of individual business functions, workflows and activities to determine where its implementation is commercially and operationally appropriate.",
    "Our AI assessments distinguish between three fundamental applications:",
  ],
  tiers: [
    {
      title: "Replacement",
      description:
        "Activities where artificial intelligence can perform existing functions with acceptable accuracy, reliability and commercial efficiency.",
    },
    {
      title: "Augmentation",
      description:
        "Activities where artificial intelligence can enhance human capabilities, improve productivity or support decision-making.",
    },
    {
      title: "No Material Application",
      description:
        "Activities where artificial intelligence offers insufficient value or where existing human-led or conventional software-based processes remain more appropriate.",
    },
  ],
  closing: [
    "This approach helps organisations avoid unnecessary technology expenditure, indiscriminate automation and premature replacement of human capabilities.",
    "Our assessments consider implementation costs, data availability, operational risks, workforce implications, security, regulatory requirements and expected commercial outcomes.",
    "Recommendations may involve artificial intelligence, conventional software, process redesign or a combination of these approaches.",
  ],
  ticker: [
    "AI Readiness",
    "Workflow Automation",
    "Product Architecture",
    "Enterprise Systems",
    "Data Intelligence",
    "Systems Integration",
    "Responsible AI",
  ],
};

export const SW_CAPABILITIES: ExpandListItem[] = [
  {
    title: "Technology Audit & Advisory",
    description:
      "Independent assessment of existing technology infrastructure, software systems, digital capabilities and organisational requirements.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Technology infrastructure assessments",
      "Software and systems audits",
      "Digital readiness assessments",
      "Business process mapping",
      "Technology gap identification",
      "Build-versus-buy assessments",
      "Technology investment feasibility",
      "Software vendor evaluation",
      "Technology roadmaps",
      "Digital transformation strategies",
    ],
    closing:
      "Recommendations are based on organisational requirements rather than predetermined technology platforms or vendors.",
  },
  {
    title: "AI Audit & Strategy",
    description:
      "Assessment of artificial intelligence opportunities across individual business functions and organisational workflows.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "AI readiness assessments",
      "Business function and workflow analysis",
      "Replacement and augmentation assessments",
      "AI use-case identification",
      "Data readiness assessments",
      "Commercial feasibility and return-on-investment analysis",
      "AI model and platform evaluation",
      "Workforce impact assessments",
      "AI implementation roadmaps",
      "AI governance and risk assessment",
    ],
    closing:
      "The objective is to determine where, how and to what extent artificial intelligence should be introduced within an organisation.",
  },
  {
    title: "Artificial Intelligence Development & Implementation",
    description:
      "Development and integration of AI-enabled solutions addressing specific commercial, operational and institutional requirements.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "AI-enabled business applications",
      "Intelligent workflow automation",
      "Document processing and analysis",
      "Enterprise knowledge systems",
      "Conversational AI and intelligent assistants",
      "AI agents and agentic workflows",
      "Retrieval-augmented generation systems",
      "AI-enabled research and analytical tools",
      "Predictive analytics",
      "AI-assisted decision-support systems",
      "Integration of AI capabilities into existing software",
    ],
    closing:
      "Solutions may utilise established AI platforms, open-source models, customised applications or hybrid architectures, depending on the requirements of the engagement.",
  },
  {
    title: "Software Product Development",
    description:
      "Development of proprietary and client-commissioned software products, from initial concept to commercial launch.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Product feasibility and validation",
      "Software product architecture",
      "User experience and interface design",
      "Minimum viable product development",
      "Web application development",
      "Mobile application development",
      "Software-as-a-Service platforms",
      "Subscription and commercialisation models",
      "Product testing and validation",
      "Deployment and commercial launch",
      "Product enhancement and scaling",
    ],
    closing:
      "We approach software products as commercial ventures, considering user requirements, competitive positioning, revenue models, development costs and long-term viability alongside technical development.",
  },
  {
    title: "Enterprise Software & Business Systems",
    description:
      "Development and implementation of software systems addressing specific organisational and operational requirements.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Business process management systems",
      "Enterprise dashboards",
      "Asset management systems",
      "Contract and lease management systems",
      "Inventory and resource management",
      "Workforce management platforms",
      "Customer and stakeholder management systems",
      "Operational monitoring and reporting",
      "Document and knowledge management",
      "Custom enterprise applications",
      "Integration with existing enterprise systems",
    ],
    closing:
      "Where established software adequately addresses the client’s requirements, we evaluate its adoption and integration rather than recommending unnecessary custom development.",
  },
  {
    title: "Websites & Digital Platforms",
    description:
      "Development of websites, applications and digital platforms serving commercial, institutional and organisational objectives.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Corporate and institutional websites",
      "Commercial websites and e-commerce platforms",
      "Membership and community platforms",
      "Customer and employee portals",
      "Digital marketplaces",
      "Booking and reservation systems",
      "Content management platforms",
      "Multilingual digital experiences",
      "User experience and interface design",
      "Platform integration and deployment",
    ],
    closing:
      "Our approach integrates brand identity, content architecture, functionality, accessibility and commercial objectives within the development process.",
  },
  {
    title: "Process Automation & Systems Integration",
    description:
      "Identification and implementation of opportunities to improve organisational efficiency through automation and integration.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Business process assessment",
      "Workflow automation",
      "Repetitive task automation",
      "Application and API integration",
      "Data synchronisation",
      "Automated reporting",
      "Document and approval workflows",
      "Customer service automation",
      "AI-assisted process optimisation",
      "Integration of legacy and modern systems",
    ],
    closing:
      "Automation may involve conventional software, artificial intelligence or a combination of both, depending on the nature of the process.",
  },
  {
    title: "Digital Transformation & Modernisation",
    description:
      "Transformation of existing organisations, business models and technology environments through structured technology adoption.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Legacy system modernisation",
      "Digital business model development",
      "Process redesign",
      "Software migration",
      "Enterprise systems integration",
      "Digital customer experience development",
      "AI-enabled organisational transformation",
      "Technology-led cost optimisation",
      "Digital revenue development",
      "Technology adoption and change management",
    ],
    closing:
      "Our engagements address the commercial and organisational implications of transformation alongside technical implementation.",
  },
  {
    title: "Data, Analytics & Commercial Intelligence",
    description:
      "Development of systems that enable organisations to collect, structure, analyse and utilise information more effectively.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Data architecture and integration",
      "Business intelligence systems",
      "Commercial performance dashboards",
      "Data visualisation",
      "Operational analytics",
      "Market and customer intelligence",
      "Predictive modelling",
      "Research and assessment platforms",
      "Automated data collection and reporting",
      "AI-assisted analytical systems",
    ],
    closing:
      "Data solutions are designed around defined organisational requirements, information quality and decision-making objectives.",
  },
  {
    title: "Technology Management & Product Evolution",
    description:
      "Ongoing management, maintenance and development of software products and digital systems under defined mandates.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Software maintenance and enhancement",
      "Product roadmap management",
      "Application performance monitoring",
      "Technology vendor coordination",
      "Systems administration coordination",
      "Feature development",
      "AI model and application performance evaluation",
      "Technology cost optimisation",
      "Platform expansion and scaling",
      "Technical documentation and knowledge transfer",
    ],
    closing:
      "Management responsibilities, service levels and technical requirements are defined according to each engagement.",
  },
];

export type AppliedTechDomainId =
  | "property"
  | "access"
  | "energy"
  | "municipal"
  | "investment"
  | "research";

export interface AppliedTechDomain {
  id: AppliedTechDomainId;
  title: string;
  description: string;
  applications: string[];
  note?: string;
  inactiveLinkLabel?: string;
}

export const SW_APPLIED_TECH = {
  eyebrow: "Applications",
  heading: "Applied Technology Solutions",
  intro:
    "ByRoice develops technology solutions around specific commercial, operational and institutional requirements.",
  domains: [
    {
      id: "property",
      title: "Asset & Property Technology",
      description:
        "Digital systems supporting the management, utilisation and commercial performance of real estate and infrastructure assets.",
      applications: [
        "Digital asset mapping",
        "Property and asset inventories",
        "Lease and contract management",
        "Contract expiry and renewal monitoring",
        "Occupancy and vacancy tracking",
        "Tenant management",
        "Commercial performance monitoring",
        "Property and portfolio dashboards",
      ],
    },
    {
      id: "access",
      title: "Access Control & Community Technology",
      description:
        "Digital platforms supporting residential communities, commercial properties, institutions and controlled-access environments.",
      applications: [
        "Visitor management",
        "Digital access authorisation",
        "Resident and member management",
        "Community communication",
        "Service-provider coordination",
        "Facility reservations",
        "Incident reporting",
        "Community engagement platforms",
      ],
    },
    {
      id: "energy",
      title: "Energy & Resource Management",
      description:
        "Software and AI-enabled systems supporting the monitoring, analysis and optimisation of energy and resource utilisation.",
      applications: [
        "Energy consumption monitoring",
        "Energy management systems",
        "Resource utilisation dashboards",
        "Consumption forecasting",
        "Operational anomaly detection",
        "Energy efficiency analysis",
        "Integration with compatible building and industrial systems",
      ],
    },
    {
      id: "municipal",
      title: "Municipal & Institutional Technology",
      description:
        "Digital solutions supporting municipalities, public institutions and organisations in managing assets, information, contracts and administrative processes.",
      applications: [
        "Municipal asset mapping",
        "Outdoor advertising inventory management",
        "Lease and concession monitoring",
        "Contract expiry alerts",
        "Public asset utilisation monitoring",
        "Institutional information systems",
        "Administrative workflow automation",
        "Public-facing digital platforms",
        "Governance and reporting dashboards",
      ],
    },
    {
      id: "investment",
      title: "Investment & Commercial Intelligence",
      description:
        "Technology solutions supporting investors, private equity firms, businesses and commercial decision-makers.",
      applications: [
        "Deal identification and screening platforms",
        "Investment research systems",
        "Commercial due diligence tools",
        "Portfolio monitoring dashboards",
        "Financial and operational reporting",
        "Market intelligence platforms",
        "Acquisition and consolidation tracking",
        "AI-assisted research and analysis",
      ],
    },
    {
      id: "research",
      title: "Research, Assessment & Certification Platforms",
      description:
        "Digital systems supporting the implementation and commercial application of research methodologies, indices, frameworks and assessment programmes.",
      applications: [
        "Digital assessment tools",
        "Index calculation systems",
        "Organisational diagnostic platforms",
        "Cultural assessment systems",
        "Training and certification platforms",
        "Benchmarking and ranking systems",
        "Research data collection and analysis",
        "Personalised assessment and reporting",
      ],
      note: "These capabilities also support the digital implementation of proprietary ByRoice research, including the Cultural Distance Spectrum (CDS) and other analytical frameworks.",
      inactiveLinkLabel: "Explore ByRoice Research",
    },
  ] satisfies AppliedTechDomain[],
};

export const SW_PRIVATE_CAPITAL = {
  eyebrow: "Private Capital",
  heading: "Technology for Private Capital & Portfolio Companies",
  image: unsplash("photo-1549483249-f0b359d1e289"),
  imageAlt: "Financial district skyline representing private capital portfolio technology mandates",
  paragraphs: [
    "ByRoice works with private equity firms, family offices, investors and their portfolio companies to evaluate and implement technology as part of acquisition, transformation and value-creation strategies.",
    "Our capabilities include technology assessments during commercial due diligence, identification of technology-related risks and opportunities, post-acquisition systems integration and the modernisation of portfolio businesses.",
  ],
  strategyLead: "Technology may form part of a wider strategy involving:",
  strategyItems: [
    "Operational cost optimisation",
    "Revenue enhancement",
    "Business process standardisation",
    "Post-acquisition integration",
    "Multi-business consolidation",
    "Legacy system modernisation",
    "Artificial intelligence adoption",
    "Digital business model development",
    "Portfolio performance monitoring",
    "Growth and scalability",
  ],
  closing:
    "Through our Private Capital Solutions practice, technology implementation can be incorporated into standalone acquisitions, corporate carve-outs, consolidation mandates, turnarounds and business transformation programmes.",
  link: { label: "Explore Private Capital Solutions", href: "/solutions/capital" },
};

export const SW_GCC = {
  eyebrow: "Global Capability Centres",
  heading: "Technology for Global Capability Centres",
  image: unsplash("photo-1718220216044-006f43e3a9b1"),
  imageAlt: "Modern technology and engineering workspace supporting Global Capability Centres",
  intro:
    "ByRoice supports international organisations establishing, managing and expanding Global Capability Centres in India through technology architecture, digital infrastructure, enterprise systems and software development.",
  capabilitiesLead: "Our capabilities include:",
  capabilities: [
    "Technology requirements assessment",
    "Digital infrastructure planning",
    "Enterprise application implementation",
    "Software development",
    "Systems integration",
    "Process migration support",
    "AI and automation implementation",
    "Data management and governance",
    "Technology scalability planning",
    "Cybersecurity coordination",
  ],
  closing: [
    "Technology solutions are aligned with the parent organisation’s existing infrastructure, security requirements, operational standards and long-term objectives.",
    "Through the Cultural Distance Spectrum, technology adoption and digital workflows can also be assessed in the context of cross-cultural communication, collaboration and organisational integration.",
  ],
  link: { label: "Explore GCC Solutions", href: "/solutions/gcc" },
};

export const SW_PROPRIETARY = {
  eyebrow: "Ventures & Platforms",
  heading: "Proprietary Software & Product Development",
  paragraphs: [
    "Alongside client-commissioned mandates, ByRoice identifies and develops proprietary software products addressing specific commercial and institutional requirements.",
    "Our product development activities focus on identifiable market needs, commercially viable applications and opportunities for scalable technology deployment.",
    "These initiatives may be developed as standalone software products, integrated technology platforms or independently established ventures.",
    "Our involvement encompasses opportunity identification, product architecture, development, commercial validation, launch, management and scaling.",
  ],
  products: [
    {
      title: "Zuppgate",
      category: "Software & AI | Real Estate Technology",
      description:
        "Development of a digital access and visitor management platform designed for residential communities and commercial establishments.",
      logo: "/assets/logos/zuppgate.png",
      href: "/our-work/independent-mandate",
    },
    {
      title: "Zuppdate",
      category: "Software | Digital Platforms",
      description:
        "Development of a digital platform for discovering and sharing updates, announcements and information.",
      logo: "/assets/logos/zuppdate.png",
      href: "/our-work/independent-mandate",
    },
    {
      title: "Xortlist",
      category: "Software | Digital Platforms",
      description:
        "Development of a digital platform for structured listing, discovery and organisation of information.",
      logo: "/assets/logos/xortlist.png",
      href: "/our-work/independent-mandate",
    },
    {
      title: "AI-Enabled Energy Management System",
      category: "Software & AI | Energy | United Kingdom",
      description:
        "End-to-end development mandate for a London-based entrepreneur to establish an AI-enabled energy management platform, encompassing product architecture, software development and commercial strategy.",
      ongoing: true,
      href: "/our-work/client-mandate",
    },
  ],
  link: { label: "Explore Our Work", href: "/our-work/independent-mandate" },
};

export const SW_GOVERNANCE = {
  eyebrow: "Standards & Safeguards",
  heading: "Technology Governance, Security & Responsible AI",
  intro: [
    "Technology implementation requires consideration of information security, data protection, operational reliability and organisational accountability.",
    "ByRoice incorporates these considerations into the assessment, architecture, development and implementation of software and AI solutions.",
  ],
  lead: "Our approach addresses:",
  items: [
    "Data privacy and protection",
    "Information security requirements",
    "Access control and permissions",
    "Data ownership and intellectual property",
    "AI model reliability and limitations",
    "Human oversight and accountability",
    "AI output validation",
    "Regulatory and contractual requirements",
    "Technology vendor dependencies",
    "System continuity and recovery planning",
  ],
  closing: [
    "The level of governance and technical safeguards is determined by the nature of the application, the sensitivity of the information involved and the client’s operational and regulatory environment.",
    "Specialist cybersecurity assessments, regulatory compliance reviews and technical certifications are coordinated through appropriately qualified professionals where required.",
  ],
};

export const SW_ENGAGEMENT = {
  eyebrow: "How we engage",
  heading: "Engagement Models",
  intro:
    "ByRoice undertakes individual assignments, comprehensive development mandates and ongoing technology management engagements.",
  models: [
    {
      title: "Advisory & Assessment",
      description:
        "Independent technology audits, AI readiness assessments, feasibility studies, technology strategies and implementation roadmaps.",
    },
    {
      title: "Design & Develop",
      description:
        "Architecture, design and development of software products, enterprise applications, digital platforms and AI-enabled solutions.",
    },
    {
      title: "Build & Launch",
      description:
        "End-to-end development and establishment of commercially or operationally functional technology products, including deployment, testing and launch.",
    },
    {
      title: "Implement & Integrate",
      description:
        "Implementation of established or customised software and AI solutions within existing organisational systems and workflows.",
    },
    {
      title: "Transform & Modernise",
      description:
        "Modernisation of legacy systems, digital transformation, process automation, AI adoption and technology-enabled business transformation.",
    },
    {
      title: "Manage & Scale",
      description:
        "Ongoing software management, product enhancement, systems optimisation, feature development and platform expansion.",
    },
    {
      title: "Proprietary Product Development",
      description:
        "Independent or collaborative development of software products and technology ventures under defined commercial, ownership and investment arrangements.",
    },
  ],
  closing:
    "Engagement structures may include project-based fees, development contracts, ongoing management agreements, software licensing, subscription models or commercial participation, depending on the nature of the mandate.",
};

export const SW_APPROACH = {
  eyebrow: "Process",
  heading: "Our Approach",
  steps: [
    {
      title: "Audit & Assess",
      description:
        "Understand the organisation, commercial objectives, existing technology, business processes, user requirements, data environment and operational constraints.\n\nIdentify opportunities where software, automation or artificial intelligence can deliver meaningful value.",
    },
    {
      title: "Architect",
      description:
        "Develop the appropriate product architecture, technology strategy, functional requirements, user experience, data structure, integration model and implementation roadmap.\n\nEvaluate whether the requirements are best addressed through existing software, custom development, artificial intelligence or a combination of these approaches.",
    },
    {
      title: "Develop & Implement",
      description:
        "Undertake software development, system configuration, AI implementation, data integration, workflow automation and specialist technology coordination according to the agreed requirements.",
    },
    {
      title: "Validate & Launch",
      description:
        "Conduct functional testing, user acceptance testing, performance evaluation, security reviews, operational readiness assessments and deployment.\n\nEstablish documentation, training and governance requirements for the effective use of the technology.",
    },
    {
      title: "Manage, Scale or Transfer",
      description:
        "Continue product development, manage and optimise systems, expand functionality or transfer operational responsibilities to the client according to the agreed mandate.",
    },
  ],
  closing:
    "The scope and sequence of activities are determined by the requirements of each engagement.",
};

export const SW_INTEGRATED = {
  eyebrow: "Across ByRoice",
  heading: "Integrated Capabilities",
  intro:
    "Software & AI Solutions draws upon the wider commercial, research, investment and execution capabilities of ByRoice.",
  items: [
    {
      title: "Real Estate Solutions",
      description:
        "Property technology, asset mapping, contract management, access control, energy management and commercial asset monitoring.",
      href: "/solutions/real-estate",
    },
    {
      title: "Private Capital Solutions",
      description:
        "Technology assessments, portfolio company transformation, investment intelligence, systems integration and technology-enabled value creation.",
      href: "/solutions/capital",
    },
    {
      title: "GCC Solutions",
      description:
        "Technology infrastructure, software development, enterprise systems, process migration, automation and AI implementation for Global Capability Centres.",
      href: "/solutions/gcc",
    },
    {
      title: "Food & Beverage Solutions",
      description:
        "Digital ordering systems, restaurant management platforms, inventory monitoring, commercial analytics and technology-enabled business operations.",
      href: "/sectors/food-beverage",
    },
    {
      // ByRoice Research has no page yet, so this card is not a link.
      title: "ByRoice Research",
      description:
        "Digital implementation of proprietary indices, frameworks, assessment methodologies, cultural readiness programmes and research platforms.",
      href: undefined,
    },
  ],
};

export const SW_CONTACT = {
  label: "Contact",
  description:
    "For technology advisory, AI assessments, software product development, enterprise systems, digital transformation, automation or technology management requirements, connect with ByRoice.",
  button: { label: "Contact Software & AI Solutions", href: "/company#contact" },
};
