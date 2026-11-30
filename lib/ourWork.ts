/** Projects shown on /our-work, grouped by the type of mandate. */

export interface WorkProject {
  title: string;
  /** Sector, category and location labels, shown as "A | B | C". */
  tags: string[];
  description: string;
  ongoing?: boolean;
  confidential?: boolean;
}

export interface WorkGroup {
  name: "Create" | "Transform" | "Revive";
  /** The service page describing this kind of mandate. */
  href: string;
  projects: WorkProject[];
}

export const WORK_INTRO =
  "A selection of client-commissioned mandates and independently originated projects undertaken by ByRoice across industries. Certain project identities remain undisclosed due to commercial confidentiality.";

export const WORK_GROUPS: WorkGroup[] = [
  {
    name: "Create",
    href: "/services/create",
    projects: [
      {
        title: "Restaurant Development",
        tags: ["Food & Beverage", "Kerala, India"],
        description:
          "Development of a new restaurant business, encompassing commercial feasibility, concept development, positioning, brand development, business modelling and launch planning.",
      },
      {
        title: "Plant-Based Chicken Alternative",
        tags: ["Food & Beverage", "Consumer Products"],
        description:
          "Development of a breadfruit-based alternative to chicken, exploring product formulation, consumer positioning, commercial feasibility and market opportunities.",
      },
      {
        title: "Botanics",
        tags: ["Food & Beverage", "Consumer Products"],
        description:
          "Development of a non-alcoholic sparkling beverage concept, encompassing product development, brand architecture, positioning and commercial strategy.",
      },
      {
        title: "Probiotic Beverage",
        tags: ["Food & Beverage", "Consumer Products"],
        description:
          "Development of a fermented, tepache-inspired beverage for the contemporary functional beverage market, encompassing product conceptualisation and commercial positioning.",
      },
      {
        title: "Packaged Herbal Tea",
        tags: ["Food & Beverage", "Consumer Products"],
        description:
          "Development of a packaged herbal tea proposition, encompassing product selection, brand development, packaging and market positioning.",
      },
      {
        title: "AI-Enabled Energy Management System",
        tags: ["Software & AI", "Energy", "United Kingdom"],
        description:
          "End-to-end development mandate for a London-based entrepreneur to establish an AI-enabled energy management platform, encompassing product architecture, software development and commercial strategy.",
        ongoing: true,
      },
      {
        title: "Zuppgate",
        tags: ["Software & AI", "Real Estate Technology"],
        description:
          "Development of a digital access and visitor management platform designed for residential communities and commercial establishments.",
      },
      {
        title: "Zuppdate",
        tags: ["Software", "Digital Platforms"],
        description:
          "Development of a digital platform for discovering and sharing updates, announcements and information.",
      },
      {
        title: "Xortlist",
        tags: ["Software", "Digital Platforms"],
        description:
          "Development of a digital platform for structured listing, discovery and organisation of information.",
      },
      {
        title: "OarWar",
        tags: ["Sports & Entertainment"],
        description:
          "Development of a competitive sporting property with a structured ecosystem spanning educational institutions, open competitions, franchise participation, sponsorship and media rights.",
      },
      {
        title: "Keekkoo",
        tags: ["Education", "Media & Entertainment"],
        description:
          "Development of an educational and competitive engagement platform for children, incorporating knowledge-based competitions, spelling championships and quiz formats.",
      },
      {
        title: "ECIOR",
        tags: ["Luxury", "Horology"],
        description:
          "Development of a luxury watch proposition, encompassing brand architecture, product conceptualisation and market positioning.",
      },
    ],
  },
  {
    name: "Transform",
    href: "/services/transform",
    projects: [
      {
        title: "Water Purification & Commercialisation",
        tags: ["Real Estate", "Water & Utilities", "Kerala, India"],
        description:
          "Identification of an alternative commercial use for a low-lying property unsuitable for conventional development. The mandate involved evaluating its abundant water resources and developing a water purification and commercial distribution business proposition.",
      },
      {
        title: "Private Retreat to Hospitality Asset",
        tags: ["Real Estate", "Hospitality", "Kerala, India"],
        description:
          "Transformation of a privately maintained getaway into a commercially viable hospitality asset through repositioning, experience development and commercial strategy.",
      },
      {
        title: "Institutional Modernisation",
        tags: ["Institutional", "Software & AI", "Kerala, India"],
        description:
          "A comprehensive modernisation mandate for an established religious institution, encompassing brand communication, digital infrastructure, member engagement and institutional interaction. The initiative focuses on strengthening relevance and accessibility among younger generations, particularly Generation Z and Generation Alpha.",
        ongoing: true,
      },
      {
        title: "Medical Equipment Business",
        tags: ["Healthcare", "Medical Equipment", "Oman"],
        description:
          "Strategic transformation of a medical equipment trading business through product portfolio assessment, international sourcing, supplier identification and supply-chain development.",
        ongoing: true,
      },
    ],
  },
  {
    name: "Revive",
    href: "/services/revive",
    projects: [
      {
        title: "Heritage Audio Brand",
        tags: ["Consumer Electronics", "Luxury Audio", "Europe"],
        description:
          "Revival of a historic European brand through the development of a contemporary premium audio proposition. The mandate encompasses heritage research, brand architecture, product strategy and commercial repositioning.",
        confidential: true,
      },
      {
        title: "Heritage Industrial Engineering Brand",
        tags: ["Engineering", "Industrial Technology", "Europe"],
        description:
          "Revival and strategic reconstitution of a historic industrial engineering brand, with a renewed focus on contemporary engineering, electronics and technology applications.",
        confidential: true,
      },
      {
        title: "Heritage Coffee Brand",
        tags: ["Food & Beverage", "Kerala, India"],
        description:
          "Revival of a Kerala coffee brand that ceased operations in the 1970s, through heritage-led brand redevelopment, premium product positioning and a contemporary commercial strategy.",
      },
    ],
  },
];
