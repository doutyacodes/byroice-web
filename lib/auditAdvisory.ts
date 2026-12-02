export interface AssessmentMethodologyItem {
  title: string;
  paragraphs: string[];
}

export interface AssessmentServicePageData {
  slug: "audit" | "advisory";
  title: string;
  metaDescription: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  overviewLabel: string;
  overviewParagraphs: string[];
  scopeEyebrow: string;
  scopeHeading: string;
  scopeIntro: string;
  scopeAreasLabel: string;
  scopeAreas: string[];
  scopeAnchor: string;
  methodologyIntro: string;
  methodologies: AssessmentMethodologyItem[];
  researchNote: string;
  engagementDescription: string;
  companionLink: {
    label: string;
    href: string;
  };
}

export const AUDIT_PAGE: AssessmentServicePageData = {
  slug: "audit",
  title: "Audit",
  metaDescription:
    "Research-led commercial, organisational and institutional assessment services for businesses, investors, entrepreneurs and institutions.",
  subtitle:
    "ByRoice provides research-led commercial, organisational and institutional assessment services to businesses, investors, entrepreneurs and institutions.",
  image: "https://images.unsplash.com/photo-1603201667141-5a2d4c673378",
  imageAlt: "Analytical strategy review session inside a contemporary architectural workspace",
  overviewLabel: "Analytical Intelligence",
  overviewParagraphs: [
    "Our assessments draw upon internationally recognised methodologies, industry benchmarks and proprietary indices and frameworks developed through ByRoice Research.",
    "We combine quantitative assessment with qualitative analysis to evaluate viability, identify unrealised potential, diagnose underlying challenges and assess risks.",
    "Our audits establish an evidence-led foundation before major commercial, operational or capital commitments are made.",
  ],
  scopeEyebrow: "Scope of Work",
  scopeHeading: "Assessment & Diagnosis",
  scopeIntro:
    "Our audits are structured around relevant indices, frameworks and assessment methodologies, selected according to the nature, objectives and scope of each mandate.",
  scopeAreasLabel: "Our areas of assessment include:",
  scopeAnchor: "assessment-diagnosis",
  scopeAreas: [
    "Venture and product viability",
    "Business and commercial performance",
    "Market and industry dynamics",
    "Organisational capabilities and culture",
    "Operational efficiency and resource utilisation",
    "Asset performance and commercial potential",
    "Governance and institutional effectiveness",
    "Technology and AI readiness",
    "Financial sustainability and resilience",
    "Acquisition and consolidation potential",
    "Revival potential of dormant businesses, brands and products",
    "Strategic risks and opportunities",
  ],
  methodologyIntro:
    "Our audit engagements draw upon two complementary sources of analytical intelligence.",
  methodologies: [
    {
      title: "Established Methodologies",
      paragraphs: [
        "Internationally recognised frameworks, industry-specific benchmarks, analytical models and established assessment methodologies.",
      ],
    },
    {
      title: "Proprietary Methodologies",
      paragraphs: [
        "Original indices, diagnostic frameworks and analytical models developed by ByRoice Research to examine commercial, organisational, cultural and institutional challenges.",
        "These complement established methodologies and enable specialised assessments across areas including cultural compatibility, linguistic accessibility, governance effectiveness, functional occlusion, commercial viability, scalability and asset continuity.",
      ],
    },
  ],
  researchNote:
    "The selection and application of methodologies are determined by the requirements of each engagement.",
  engagementDescription:
    "Audits can be commissioned as independent assessments or undertaken as part of an Advisory, Create, Transform or Revive mandate.\n\nEach engagement is defined by its scope, assessment methodology, objectives and deliverables.\n\nClients may use our findings independently or engage ByRoice for subsequent advisory and execution.",
  companionLink: {
    label: "Explore Advisory",
    href: "/services/advisory",
  },
};

export const ADVISORY_PAGE: AssessmentServicePageData = {
  slug: "advisory",
  title: "Advisory",
  metaDescription:
    "Research-led strategic, commercial and organisational advisory services for businesses, investors, entrepreneurs and institutions.",
  subtitle:
    "ByRoice provides research-led strategic, commercial and organisational advisory services to businesses, investors, entrepreneurs and institutions.",
  image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
  imageAlt: "Architectural strategy meeting room representing ByRoice strategic advisory",
  overviewLabel: "Strategic Intelligence",
  overviewParagraphs: [
    "Our advisory engagements combine research, commercial intelligence, analytical insights and multidisciplinary expertise to inform strategic decisions.",
    "We evaluate alternative courses of action, identify commercial opportunities and develop actionable strategies aligned with the objectives, capabilities and circumstances of each client.",
    "Our recommendations are independent of predetermined technologies, business models or implementation requirements.",
  ],
  scopeEyebrow: "Scope of Work",
  scopeHeading: "Strategy & Direction",
  scopeIntro:
    "Our advisory services translate research, assessment findings and commercial insights into strategic recommendations and actionable roadmaps.",
  scopeAreasLabel: "Our areas of advisory include:",
  scopeAnchor: "strategy-direction",
  scopeAreas: [
    "Venture development and market entry",
    "Product development and commercialisation",
    "Business growth and diversification",
    "Brand strategy and market positioning",
    "Business replication and scalability",
    "Organisational transformation",
    "Business restructuring and turnaround",
    "Asset optimisation and monetisation",
    "Technology and AI adoption",
    "Acquisitions, consolidation and corporate carve-outs",
    "Revival and reinvention of dormant businesses, brands and products",
    "Strategic implementation planning",
  ],
  methodologyIntro:
    "Our advisory engagements draw upon two complementary sources of strategic intelligence.",
  methodologies: [
    {
      title: "Established Methodologies",
      paragraphs: [
        "Internationally recognised strategic frameworks, industry benchmarks, commercial models and established decision-making methodologies.",
      ],
    },
    {
      title: "Proprietary Methodologies",
      paragraphs: [
        "Original frameworks, indices and strategic models developed by ByRoice Research to address commercial, organisational, cultural and institutional challenges.",
        "These complement established methodologies and provide additional perspectives on business development, transformation, governance, scalability and long-term value creation.",
      ],
    },
  ],
  researchNote:
    "The selection and application of methodologies are determined by the objectives and requirements of each engagement.",
  engagementDescription:
    "Advisory services may be commissioned independently, following an Audit, or as part of a Create, Transform or Revive mandate.\n\nEach engagement is defined by its scope, strategic objectives, deliverables, timelines and commercial terms.\n\nClients may implement our recommendations independently or engage ByRoice for subsequent execution.",
  companionLink: {
    label: "Explore Audit",
    href: "/services/audit",
  },
};
