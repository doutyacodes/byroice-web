const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export interface PublicationItem {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  meta: { label: string; value: string }[];
  href: string;
  linkLabel: string;
}

export interface FrameworkItem {
  number: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  applications: string;
  link?: { label: string; href: string };
}

export const PUBLICATIONS_PAGE = {
  metaTitle: "Publications — ByRoice Research",
  metaDescription:
    "Original research papers, working papers and analytical studies across commercial, economic, cultural, technological and institutional domains.",
  hero: {
    breadcrumb: [{ label: "Research" }, { label: "Publications" }],
    title: "Publications",
    subtitle:
      "Original research papers, working papers and analytical studies across commercial, economic, cultural, technological and institutional domains.",
    image: unsplash("photo-1481627834876-b7833e8f5570"),
    imageAlt: "Quiet architectural research archive and reading collection",
  },
  overview: {
    label: "Research & Inquiry",
    heading: "Independent Perspectives",
    paragraphs: [
      "Our publications examine existing systems, identify gaps in established knowledge and explore alternative approaches through original research and interdisciplinary inquiry.",
      "Our research extends beyond immediate commercial applications, contributing to broader discussions across business, society, governance and technology.",
    ],
  },
  repository: {
    eyebrow: "Research Repository",
    heading: "Publications",
    items: [
      {
        number: "01",
        title: "The Citizen Attachment Framework (CAF)",
        subtitle: "The 27 Civic Identity Types",
        summary:
          "The Citizen Attachment Framework introduces a three-dimensional model of civic attachment, distinguishing national belonging, institutional legitimacy and alignment with government. Through 27 distinct civic configurations and the concept of the Perceived Exclusion Threshold, the framework provides an alternative approach to understanding civic identity, political polarisation, institutional erosion and democratic stability.",
        meta: [
          { label: "Author", value: "Kiran Roice" },
          {
            label: "Research areas",
            value: "Civic Identity, Governance, Political Stability",
          },
          { label: "Publication type", value: "Working Paper" },
          { label: "Repository", value: "SSRN" },
          { label: "Posted", value: "25 February 2026" },
          { label: "Last revised", value: "12 March 2026" },
          { label: "Pages", value: "65" },
          { label: "DOI", value: "10.2139/ssrn.6239658" },
        ],
        href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6239658",
        linkLabel: "View Paper on SSRN",
      },
      {
        number: "02",
        title: "The Cultural Distance Spectrum (CDS)",
        subtitle: "A Framework for Measuring Identity Adaptation in Human Mobility",
        summary:
          "The Cultural Distance Spectrum introduces a structured approach to understanding the adaptation demands individuals encounter across cultural and institutional environments. Through a continuous 0–100 spectrum and eight cultural impact dimensions, the framework examines anticipated adaptation strain and its implications for tourism, migration, education, workforce integration and international mobility.",
        meta: [
          { label: "Author", value: "Kiran Roice" },
          {
            label: "Research areas",
            value: "Cultural Distance, Identity Adaptation, Human Mobility",
          },
          { label: "Publication type", value: "Working Paper" },
          { label: "Repository", value: "SSRN" },
          { label: "Posted", value: "9 February 2026" },
          { label: "Pages", value: "33" },
          { label: "DOI", value: "10.2139/ssrn.6163750" },
        ],
        href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6163750",
        linkLabel: "View Paper on SSRN",
      },
    ] satisfies PublicationItem[],
  },
  collaboration: {
    label: "Collaboration",
    heading: "Research Collaboration",
    description:
      "We welcome independent academic review, methodological validation, constructive criticism and collaborative research opportunities.",
    buttonLabel: "Connect with ByRoice Research",
    buttonHref: "/contact",
  },
};

export const FRAMEWORKS_PAGE = {
  metaTitle: "Frameworks — ByRoice Research",
  metaDescription:
    "Original conceptual, diagnostic and strategic frameworks developed to understand complex systems, identify underlying challenges and inform decision-making.",
  hero: {
    breadcrumb: [{ label: "Research" }, { label: "Frameworks" }],
    title: "Frameworks",
    subtitle:
      "Original conceptual, diagnostic and strategic frameworks developed to understand complex systems, identify underlying challenges and inform decision-making.",
    image: unsplash("photo-1454165804606-c3d57bc86b40"),
    imageAlt: "Analytical strategy workspace representing proprietary diagnostic frameworks",
  },
  overview: {
    label: "Structured Thinking",
    heading: "Alternative Perspectives",
    paragraphs: [
      "ByRoice develops proprietary frameworks to address challenges across commercial, organisational, cultural, institutional and societal domains.",
      "Our frameworks provide structured approaches to examining existing systems, questioning conventional assumptions and identifying alternative courses of action.",
    ],
  },
  repository: {
    eyebrow: "Research Repository",
    heading: "Our Frameworks",
    items: [
      {
        number: "01",
        title: "Dosa Batter Strategy (DBS)",
        subtitle: "Business Replication & Diversification",
        paragraphs: [
          "A strategic framework for identifying the fundamental capabilities, resources, processes or intellectual property within a business that can serve as reusable foundations for multiple products, services, ventures or operating models.",
          "The framework examines how businesses can diversify, replicate and scale without proportionately duplicating resources and infrastructure.",
        ],
        applications:
          "Business strategy, diversification, franchising, scalability and commercial expansion.",
      },
      {
        number: "02",
        title: "Canopy Audit",
        subtitle: "Functional Occlusion & Systemic Inefficiencies",
        paragraphs: [
          "A diagnostic framework examining how established rules, structures, processes and institutional arrangements may obscure or obstruct the underlying purpose of a system.",
          "The framework seeks to identify functional occlusion, where mechanisms originally established to serve an objective progressively become barriers to achieving it.",
        ],
        applications:
          "Organisational audits, institutional reform, process optimisation and governance.",
      },
      {
        number: "03",
        title: "The Governance Stack",
        subtitle: "Governance & Rule Effectiveness",
        paragraphs: [
          "A diagnostic framework examining the relationship between the severity of rules, their internalisation by the governed population and the effectiveness of enforcement mechanisms.",
          "The framework seeks to understand why certain governance systems achieve sustainable compliance while others become dependent on increasingly restrictive rules and enforcement.",
        ],
        applications:
          "Corporate governance, organisational policies, regulatory design, institutional reform and public administration.",
      },
      {
        number: "04",
        title: "The Continuity Crucible / CLIP Framework",
        subtitle: "Asset Continuity, Preservation & Revival",
        paragraphs: [
          "A decision-making framework examining the evolution of an asset's value over time, particularly the transition from functional and commercial utility towards historical, cultural, symbolic or collectible value.",
          "The framework provides a structured approach to evaluating whether an ageing, declining or dormant asset should be preserved, transformed, revived, repurposed or replaced.",
        ],
        applications:
          "Heritage assets, legacy businesses, brand revival, real estate, cultural preservation and asset redevelopment.",
      },
      {
        number: "05",
        title: "The Citizen Attachment Framework (CAF)",
        subtitle: "Civic Identity & Institutional Relationships",
        paragraphs: [
          "A three-dimensional framework examining the relationship between citizens and their nation, institutions and government.",
          "The framework identifies 27 civic identity configurations and introduces the Perceived Exclusion Threshold to examine changes in civic attachment, institutional legitimacy and political alignment.",
        ],
        applications:
          "Political research, institutional governance, civic engagement and public policy.",
        link: {
          label: "Read the Working Paper on SSRN",
          href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6239658",
        },
      },
      {
        number: "06",
        title: "Court Zero / Unified Justice Interface (UJI)",
        subtitle: "Judicial Accessibility & Dispute Resolution",
        paragraphs: [
          "A proposed AI-assisted dispute resolution framework designed to facilitate structured, accessible and efficient resolution of suitable disputes before conventional judicial adjudication.",
          "The framework examines verified submissions, structured rebuttals, procedural fairness, reasoned proposed orders and escalation to human adjudication.",
        ],
        applications:
          "Judicial reform, digital justice infrastructure, dispute resolution and public institutional innovation.",
      },
      {
        number: "07",
        title: "Corruption Equilibrium",
        subtitle: "Institutional Behaviour & Corruption",
        paragraphs: [
          "A conceptual framework examining the conditions under which corruption becomes an established and self-reinforcing feature of organisational or institutional systems.",
          "The framework explores the relationship between individual incentives, institutional structures, enforcement mechanisms and collective behaviour.",
        ],
        applications:
          "Governance diagnostics, institutional reform, anti-corruption strategies and organisational integrity.",
      },
    ] satisfies FrameworkItem[],
  },
  applications: {
    eyebrow: "Applications",
    heading: "From Concept to Practice",
    paragraphs: [
      "Our frameworks may be applied independently or incorporated into ByRoice's audit, advisory and execution mandates.",
      "Their application is determined by the nature, context and objectives of each engagement.",
    ],
  },
  collaboration: {
    label: "Collaboration",
    heading: "Research & Methodological Development",
    description:
      "We welcome independent review, methodological validation, research collaboration and opportunities for practical application.",
    buttonLabel: "Connect with ByRoice Research",
    buttonHref: "/contact",
  },
};
