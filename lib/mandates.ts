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
  intro: string[];
  areas: string[];
  approach: { title: string; description: string }[];
  engagementModel: string[];
  cta: { description: string };
}

export const MANDATE_PAGES: MandatePage[] = [
  {
    slug: "create",
    name: "Create",
    metaDescription:
      "ByRoice undertakes the development and establishment of new businesses, products, brands, platforms and commercial ventures.",
    image: unsplash("photo-1603201667230-bd139210db18"),
    imageAlt: "Architectural collaborative workspace representing new venture creation",
    intro: [
      "ByRoice undertakes the development and establishment of new businesses, products, brands, platforms and commercial ventures. We work with entrepreneurs, investors, established businesses and institutions to translate opportunities and concepts into commercially viable, market-ready assets.",
      "Our engagements combine research, strategy, design and execution within a defined mandate, from initial assessment to launch and handover.",
    ],
    areas: [
      "New business and venture development",
      "Product and service development",
      "Brand creation and development",
      "Digital products and platforms",
      "Business verticals and corporate spin-offs",
      "Commercial concepts and destinations",
      "New business models and intellectual property commercialisation",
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
      "ByRoice undertakes end-to-end creation mandates as well as defined assignments within individual stages of development.",
      "Each engagement is structured around agreed objectives, scope, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant industry partners.",
      "Our mandate concludes upon achieving the agreed deliverables and completing the handover. Ongoing business operations remain the responsibility of the client and its designated management.",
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
      "Commercial asset repositioning",
      "Organisational and operational redesign",
      "Post-acquisition integration and value creation",
    ],
    approach: [
      {
        title: "Audit",
        description:
          "Assessment of the existing business or asset, including its commercial performance, market position, organisational capabilities, resource utilisation, structural challenges and growth potential. Our assessments draw upon established methodologies and proprietary indices and frameworks developed by ByRoice Research.",
      },
      {
        title: "Architect",
        description:
          "Development of a transformation strategy aligned with the findings of the audit. This may include business model redesign, commercial restructuring, strategic repositioning, technology adoption, organisational redesign and resource reallocation.",
      },
      {
        title: "Transform",
        description:
          "Implementation of the approved transformation strategy through targeted interventions, product and service development, systems modernisation, brand development, process redesign and specialist partner coordination.",
      },
      {
        title: "Launch",
        description:
          "Activation of the transformed business, product or asset, assessment against agreed performance criteria and structured handover to the designated ownership and management teams.",
      },
    ],
    engagementModel: [
      "ByRoice undertakes comprehensive transformation mandates as well as targeted assignments addressing specific commercial, strategic or organisational challenges.",
      "Each engagement is structured around defined objectives, scope, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant industry partners.",
      "Our mandate concludes upon achieving the agreed deliverables and completing the handover. Ongoing business operations remain the responsibility of the client and its designated management.",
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
          "Assessment of the dormant or discontinued asset, including its history, intellectual property, ownership rights, residual brand equity, reasons for cessation, market relevance and revival potential. Our assessments draw upon established methodologies and proprietary indices and frameworks developed by ByRoice Research.",
      },
      {
        title: "Architect",
        description:
          "Development of a revival strategy aligned with contemporary market conditions and commercial opportunities. This may include brand repositioning, business model redevelopment, product reimagination, intellectual property strategy, technology integration and resource planning.",
      },
      {
        title: "Revive",
        description:
          "Execution of the approved revival strategy through brand redevelopment, product development, systems establishment, technology implementation, commercial infrastructure and specialist partner coordination.",
      },
      {
        title: "Launch",
        description:
          "Reintroduction of the revived business, brand, product or asset to the market, commercial activation, validation and structured handover to the designated ownership and management teams.",
      },
    ],
    engagementModel: [
      "ByRoice undertakes comprehensive revival mandates as well as targeted assignments involving the assessment, recovery or redevelopment of dormant commercial assets.",
      "Revival does not necessarily entail restoring an asset to its original form. Depending on its residual value, market relevance and commercial feasibility, an asset may be restored, reimagined or repurposed into an entirely new commercial proposition.",
      "Each engagement is structured around defined objectives, scope, deliverables, timelines and commercial terms. Where specialist expertise is required, we engage and coordinate relevant industry partners.",
      "Our mandate concludes upon achieving the agreed deliverables and completing the handover. Ongoing business operations remain the responsibility of the client and its designated management.",
    ],
    cta: {
      description:
        "Connect with ByRoice to explore the revival, redevelopment or commercial reactivation of a dormant business, brand, product or asset.",
    },
  },
];

export function getMandatePage(slug: string): MandatePage | undefined {
  return MANDATE_PAGES.find((page) => page.slug === slug);
}
