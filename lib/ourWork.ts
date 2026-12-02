export type MandateGroupId = "client" | "independent";

export interface WorkProject {
  title: string;
  /** Concise category / industry subtitle displayed beneath the title. */
  category: string;
  /** Factual background / problem statement ("Description"). */
  description: string;
  /** Scope and execution undertaken by ByRoice ("Our Mandate"). */
  mandate: string;
  /** Optional PNG logo path in `/public/assets/logos/` and surface tone it expects. */
  logo?: string;
  logoTheme?: "dark" | "light";
  /** True when this project displays a named logo slot even without a raster logo file yet. */
  hasLogoSlot?: boolean;
  ongoing?: boolean;
  confidential?: boolean;
  website?: string;
}

export interface WorkSection {
  id: MandateGroupId;
  anchor: string;
  heading: string;
  projects: WorkProject[];
}

export const WORK_INTRO =
  "A selection of client-commissioned mandates and independently originated projects undertaken by ByRoice across industries. Certain project identities remain undisclosed due to commercial confidentiality.";

export const WORK_SECTIONS: WorkSection[] = [
  {
    id: "client",
    anchor: "client-mandates",
    heading: "Client Mandate",
    projects: [
      {
        title: "Botanics",
        category: "Food & Beverage",
        description:
          "A non-alcoholic sparkling beverage concept centred on botanical ingredients, developed as an alternative to conventional carbonated beverages.",
        mandate:
          "Conceptualisation and development of the beverage, including product formulation, brand architecture, packaging, commercial positioning and market-entry strategy.",
        hasLogoSlot: true,
        ongoing: true,
      },
      {
        title: "Institutional Modernisation",
        category: "Institutional & Technology",
        description:
          "A longstanding religious institution in Kerala with an established community, rich cultural heritage and an extensive institutional network.",
        mandate:
          "Modernisation of the institution's brand identity, digital infrastructure and community engagement mechanisms while preserving its heritage, traditions and institutional identity.",
        ongoing: true,
      },
      {
        title: "AI-Enabled Energy Management System",
        category: "Software & AI | Energy | United Kingdom",
        description:
          "An AI-enabled energy management platform initiative originated for a London-based entrepreneur.",
        mandate:
          "End-to-end development mandate encompassing product architecture, software development and commercial strategy.",
        ongoing: true,
      },
      {
        title: "Medical Equipment Business",
        category: "Healthcare | Medical Equipment | Oman",
        description:
          "An established medical equipment trading business operating in Oman seeking strategic transformation.",
        mandate:
          "Strategic transformation through product portfolio assessment, international sourcing, supplier identification and supply-chain development.",
        ongoing: true,
      },
      {
        title: "Restaurant Development",
        category: "Food & Beverage | Kerala, India",
        description:
          "A new restaurant business initiative established for the hospitality market in Kerala, India.",
        mandate:
          "Development of the restaurant proposition encompassing commercial feasibility, concept development, positioning, brand development, business modelling and launch planning.",
      },
      {
        title: "Plant-Based Chicken Alternative",
        category: "Food & Beverage | Consumer Products",
        description:
          "A plant-based chicken alternative concept developed around breadfruit as a primary culinary base.",
        mandate:
          "Product formulation exploration, consumer positioning, commercial feasibility assessment and evaluation of market opportunities.",
      },
      {
        title: "Probiotic Beverage",
        category: "Food & Beverage | Consumer Products",
        description:
          "A fermented, tepache-inspired probiotic beverage proposition designed for the contemporary functional beverage market.",
        mandate:
          "Product conceptualisation and commercial positioning aligned with contemporary consumer channels.",
      },
      {
        title: "Packaged Herbal Tea",
        category: "Food & Beverage | Consumer Products",
        description:
          "A packaged herbal tea consumer proposition developed for retail and consumer distribution.",
        mandate:
          "Product selection, brand development, packaging architecture and market positioning.",
      },
      {
        title: "Water Purification & Commercialisation",
        category: "Real Estate | Water & Utilities | Kerala, India",
        description:
          "A low-lying real estate property in Kerala possessing abundant water resources that was unsuitable for conventional real estate development.",
        mandate:
          "Identification of an alternative commercial use through evaluation of water resources and development of a water purification and commercial distribution business proposition.",
      },
      {
        title: "Private Retreat to Hospitality Asset",
        category: "Real Estate | Hospitality | Kerala, India",
        description:
          "A privately maintained getaway property in Kerala evaluated for commercial conversion.",
        mandate:
          "Transformation into a commercially viable hospitality asset through repositioning, experience development and commercial strategy.",
      },
      {
        title: "Heritage Audio Brand",
        category: "Consumer Electronics | Luxury Audio | Europe",
        description:
          "A historic European audio brand positioned for contemporary revival within the premium electronics market.",
        mandate:
          "Heritage research, brand architecture, product strategy and commercial repositioning.",
        confidential: true,
      },
      {
        title: "Heritage Industrial Engineering Brand",
        category: "Engineering | Industrial Technology | Europe",
        description:
          "A historic European industrial engineering brand targeted for strategic reconstitution across modern industrial domains.",
        mandate:
          "Revival and strategic reconstitution with a renewed focus on contemporary engineering, electronics and technology applications.",
        confidential: true,
      },
      {
        title: "Heritage Coffee Brand",
        category: "Food & Beverage | Kerala, India",
        description:
          "A historic Kerala coffee brand that ceased operations in the 1970s.",
        mandate:
          "Revival through heritage-led brand redevelopment, premium product positioning and a contemporary commercial strategy.",
      },
    ],
  },
  {
    id: "independent",
    anchor: "independent-mandates",
    heading: "Independent Mandate",
    projects: [
      {
        title: "Zuppgate",
        category: "Software & AI | Real Estate Technology",
        description:
          "A digital access and visitor management platform designed for residential communities and commercial establishments.",
        mandate:
          "Proprietary venture origination, product architecture, brand identity and software platform development.",
        logo: "/assets/logos/zuppgate.png",
        logoTheme: "dark",
        website: "https://knockster-website.vercel.app/",
      },
      {
        title: "Zuppdate",
        category: "Software | Digital Platforms",
        description:
          "A digital platform designed for discovering and sharing structured updates, announcements and real-time information.",
        mandate:
          "Independent venture creation encompassing concept architecture, brand identity and digital platform development.",
        logo: "/assets/logos/zuppdate.png",
        logoTheme: "dark",
        website: "https://www.zuppdate.com/",
      },
      {
        title: "Xortlist",
        category: "Software | Digital Platforms",
        description:
          "A digital platform built for structured listing, discovery and organisation of information.",
        mandate:
          "Proprietary origination, product architecture, brand identity and platform development.",
        logo: "/assets/logos/xortlist.png",
        logoTheme: "dark",
        website: "https://www.xortlist.com/",
      },
      {
        title: "OarWar",
        category: "Sports & Entertainment",
        description:
          "A competitive sporting property structured around an ecosystem spanning educational institutions, open competitions and franchise participation.",
        mandate:
          "Independent origination, competition architecture, brand identity, franchise model, sponsorship and media rights strategy.",
        hasLogoSlot: true,
      },
      {
        title: "Keekkoo",
        category: "Education | Media & Entertainment",
        description:
          "An educational and competitive engagement platform for children featuring knowledge-based competitions, spelling championships and quiz formats.",
        mandate:
          "Proprietary venture architecture covering competition formats, brand identity and multi-format engagement development.",
        logo: "/assets/logos/keekkoo.png",
        logoTheme: "light",
        website: "https://www.keekkoo.com/",
      },
      {
        title: "ECIOR",
        category: "Luxury | Horology",
        description:
          "A luxury watch proposition built around fine craftsmanship, heritage sensibility and contemporary collector positioning.",
        mandate:
          "Proprietary venture origination encompassing brand architecture, product conceptualisation and market positioning.",
        hasLogoSlot: true,
      },
    ],
  },
];
