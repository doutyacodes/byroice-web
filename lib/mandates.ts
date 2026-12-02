/**
 * Content for the Create / Transform / Revive service pages at
 * /services/[mandate]. Each entry renders through the same template
 * (app/services/[mandate]/page.tsx); their menu links live in lib/navigation.ts.
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export interface MandatePage {
  slug: string;
  name: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  overviewHeading?: string;
  intro: string[];
  scopeLabel?: string;
  areas: string[];
  approach: { title: string; description: string }[];
  engagementLabel?: string;
  engagementModel: string[];
  cta: { heading?: string; buttonLabel?: string; description: string };
}

export const MANDATE_PAGES: MandatePage[] = [
  {
    slug: "create",
    name: "Create",
    metaDescription:
      "ByRoice undertakes the development and establishment of new businesses, products, brands, platforms and commercial ventures.",
    image: unsplash("photo-1565862452829-e33c0b781ea3"),
    imageAlt: "Tower cranes on a building site at golden hour representing new venture creation",
    intro: [
      "ByRoice undertakes the development and establishment of new businesses, products, brands, platforms and commercial ventures. We work with entrepreneurs, investors, established businesses and institutions to translate opportunities and concepts into commercially viable, market-ready assets.",
      "Our engagements combine research, strategy, design and execution within a defined mandate, from initial assessment to launch and handover.",
    ],
    areas: [
      "New business and venture development",
      "Product and service development",
      "Brand creation and development",
      "Digital products and platforms",
      "Business verticals, subsidiaries and corporate spin-offs",
      "Commercial concepts and destinations",
      "New business models and intellectual property commercialisation",
      "Business replication and franchise model development",
      "Shared services and capability centre establishment",
    ],
    approach: [
      {
        title: "Audit",
        description:
          "Assessment of the opportunity, market demand, industry dynamics, client capabilities, resource requirements and commercial feasibility. Our assessments draw upon established methodologies and proprietary indices and frameworks developed by ByRoice Research.",
      },
      {
        title: "Architect",
        description:
          "Development of the strategic and commercial architecture of the proposed venture. This may include business modelling, product architecture, brand strategy, financial modelling, organisational structure, technology requirements and execution planning.",
      },
      {
        title: "Build",
        description:
          "Execution of the approved architecture through product development, design, technology implementation, systems establishment, specialist partner coordination and operational readiness.",
      },
      {
        title: "Launch",
        description:
          "Market introduction, commercial activation, validation and handover to the designated ownership and management teams.",
      },
    ],
    engagementModel: [
      "ByRoice undertakes comprehensive creation mandates as well as defined assignments within individual stages of development.",
      "Each engagement is structured around agreed objectives, scope, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant industry partners.",
      "The creation mandate concludes upon achieving the agreed deliverables and completing the launch and handover. Where required, subsequent management, development or expansion may be undertaken under a separately defined mandate.",
    ],
    cta: {
      description:
        "Connect with ByRoice to discuss a new business, product, project or commercial opportunity.",
    },
  },
  {
    slug: "transform",
    name: "Transform",
    metaDescription:
      "ByRoice undertakes strategic transformation mandates for existing businesses, brands, products and commercial assets.",
    image: unsplash("photo-1621831337128-35676ca30868"),
    imageAlt: "Modern geometric architecture representing strategic business transformation",
    intro: [
      "ByRoice undertakes strategic transformation mandates for existing businesses, brands, products and commercial assets. We work with business owners, investors and institutions to address structural challenges, unlock unrealised value and establish sustainable commercial direction.",
      "Our engagements encompass growth, diversification, repositioning, future-proofing, restructuring and business turnaround, combining strategic assessment with targeted execution.",
    ],
    areas: [
      "Business transformation and restructuring",
      "Growth and diversification",
      "Business model innovation and strategic pivots",
      "Business turnaround and recovery",
      "Brand repositioning and modernisation",
      "Product and service transformation",
      "Digital and AI-led transformation",
      "Commercial asset repositioning and monetisation",
      "Organisational and operational redesign",
      "Post-acquisition integration and value creation",
      "Business consolidation and operational integration",
      "Business replication and scalability",
    ],
    approach: [
      {
        title: "Audit",
        description:
          "Assess the business, commercial performance, structural challenges and unrealised potential.",
      },
      {
        title: "Architect",
        description:
          "Develop the transformation strategy and design the required interventions.",
      },
      {
        title: "Transform",
        description:
          "Implement the approved strategy through targeted interventions.",
      },
      {
        title: "Validate",
        description:
          "Validation of the transformation against agreed commercial, operational and strategic objectives, activation of revised business models where applicable, and structured handover to the designated ownership and management teams.",
      },
    ],
    engagementModel: [
      "ByRoice undertakes comprehensive transformation mandates as well as targeted assignments addressing specific commercial, strategic or organisational challenges.",
      "Each engagement is structured around defined objectives, scope, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant industry partners.",
      "The transformation mandate concludes upon achieving the agreed deliverables and completing the handover. Where required, subsequent management, commercial development or expansion may be undertaken under a separately defined mandate.",
    ],
    cta: {
      description:
        "Connect with ByRoice to discuss the transformation, repositioning or recovery of an existing business, product or commercial asset.",
    },
  },
  {
    slug: "revive",
    name: "Revive",
    metaDescription:
      "ByRoice undertakes revival mandates for dormant, discontinued and defunct businesses, brands, products and commercial assets.",
    image: unsplash("photo-1543097369-8472e40b1c3f"),
    imageAlt: "Textured heritage architectural facade representing brand and asset revival",
    intro: [
      "ByRoice undertakes revival mandates for dormant, discontinued and defunct businesses, brands, products and commercial assets. We work with asset owners, investors, rights holders and institutions to identify residual value and restore commercial relevance through strategic redevelopment and relaunch.",
      "Our engagements combine historical research, commercial assessment, strategic reimagination and targeted execution to establish renewed relevance in contemporary markets.",
    ],
    areas: [
      "Revival of dormant and discontinued businesses",
      "Heritage and legacy brand revival",
      "Relaunch of discontinued products and services",
      "Commercialisation of dormant intellectual property",
      "Reactivation of abandoned commercial projects",
      "Recovery and repurposing of defunct commercial assets",
      "Business reconstitution and redevelopment",
      "Salvage and commercial redeployment of residual assets",
    ],
    approach: [
      {
        title: "Audit",
        description:
          "Assess historical performance, reasons for cessation, ownership rights, surviving assets, residual equity and commercial revival potential.",
      },
      {
        title: "Architect",
        description:
          "Determine the appropriate revival strategy, whether through restoration, reinvention, repurposing or commercial redeployment.",
      },
      {
        title: "Revive",
        description:
          "Execute the approved strategy through targeted redevelopment, product development, systems establishment and specialist coordination.",
      },
      {
        title: "Relaunch",
        description:
          "Reintroduce the revived asset to the market, activate its commercial potential, validate outcomes and complete the handover.",
      },
    ],
    engagementModel: [
      "ByRoice undertakes comprehensive revival mandates as well as targeted assignments involving the assessment, recovery or redevelopment of dormant commercial assets.",
      "Revival does not necessarily entail restoring an asset to its original form. Depending on its residual value, market relevance and commercial feasibility, an asset may be restored, reimagined, repurposed or commercially redeployed.",
      "Each engagement is structured around defined objectives, scope, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant industry partners.",
      "The revival mandate concludes upon achieving the agreed deliverables and completing the handover. Where required, subsequent management, commercial development or expansion may be undertaken under a separately defined mandate.",
    ],
    cta: {
      description:
        "Connect with ByRoice to explore the revival, redevelopment or commercial reactivation of a dormant business, brand, product or asset.",
    },
  },
  {
    slug: "manage",
    name: "Manage",
    metaDescription:
      "Management of businesses, commercial assets, portfolios and operational functions through defined strategic and operational mandates.",
    image: unsplash("photo-1486406146926-c627a92ad1ab"),
    imageAlt: "Modern glass corporate headquarters representing institutional business and asset management",
    overviewHeading: "Management & Value Creation",
    intro: [
      "Management of businesses, commercial assets, portfolios and operational functions through defined strategic and operational mandates.",
      "ByRoice undertakes management mandates for businesses, commercial assets and organisational functions where continued strategic oversight, operational involvement or specialist management is required.",
      "Our involvement may encompass comprehensive management responsibility or the management of specific commercial, operational or strategic functions.",
      "We combine commercial discipline, technology, research and specialist expertise to improve performance, strengthen organisational capabilities and support long-term value creation.",
    ],
    scopeLabel: "Scope of Work",
    areas: [
      "Business and enterprise management",
      "Portfolio company management and value creation",
      "Commercial real estate and asset management",
      "Global Capability Centre management",
      "Commercial operations and revenue management",
      "Management of designated business functions",
      "Technology and digital platform management",
      "Post-acquisition management and integration",
      "Interim and transitional management",
      "Business expansion and multi-location management",
      "Specialist project and programme management",
      "Performance monitoring and commercial optimisation",
    ],
    approach: [
      {
        title: "Audit",
        description:
          "Assessment of existing operations, commercial performance, organisational capabilities, resources, governance structures and management requirements.",
      },
      {
        title: "Architect",
        description:
          "Development of the management structure, operating model, performance objectives, governance mechanisms and allocation of responsibilities.",
      },
      {
        title: "Manage",
        description:
          "Implementation of the agreed management model through focused teams, technology, specialist partnerships and defined operational responsibilities.",
      },
      {
        title: "Optimise",
        description:
          "Continuous performance assessment, commercial optimisation, operational improvements and adaptation to evolving organisational objectives.",
      },
    ],
    engagementLabel: "Engagement",
    engagementModel: [
      "ByRoice undertakes management mandates independently or following a Create, Transform or Revive engagement.",
      "Management responsibilities may be comprehensive, functional, interim or transitional, depending on the requirements of the client or investment structure.",
      "Each mandate is governed by defined responsibilities, decision-making authority, performance objectives, reporting mechanisms, duration and commercial terms.",
      "Engagements may be structured around management fees, performance-linked compensation, commercial participation or other agreed arrangements.",
    ],
    cta: {
      heading: "Management Mandates",
      buttonLabel: "Discuss a Mandate",
      description:
        "Connect with ByRoice to discuss business, commercial asset, portfolio company or functional management under a defined mandate.",
    },
  },
];

export function getMandatePage(slug: string): MandatePage | undefined {
  return MANDATE_PAGES.find((page) => page.slug === slug);
}
