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
  completed?: boolean;
  confidential?: boolean;
  website?: string;
}

export interface WorkSection {
  id: MandateGroupId;
  anchor: string;
  heading: string;
  /** The section's own page (listed under "Our Work" in the menus). */
  href: string;
  /** Lead statement for the page, taken from the original shared introduction. */
  intro: string;
  hero: { image: string; imageAlt: string };
  projects: WorkProject[];
}

export function getWorkSection(id: MandateGroupId): WorkSection {
  const section = WORK_SECTIONS.find((entry) => entry.id === id);
  if (!section) throw new Error(`Unknown mandate section: ${id}`);
  return section;
}

export const WORK_SECTIONS: WorkSection[] = [
  {
    id: "client",
    anchor: "client-mandates",
    heading: "Client Mandates",
    href: "/our-work/client-mandate",
    intro:
      "A selection of client-commissioned mandates undertaken by ByRoice across industries. Certain project identities remain undisclosed due to commercial confidentiality.",
    hero: {
      image: "https://images.unsplash.com/photo-1652081575943-873df8195c1c",
      imageAlt: "Contemporary steel and glass architectural development representing ByRoice client mandates",
    },
    projects: [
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
        title: "Apartment and Housing Society Management",
        category: "Community | Residential Management | India",
        description:
          "A residential apartment and housing society management application integrating community administration, resident approvals and app-based access management.",
        mandate:
          "Product architecture, community workflow design, interface development planning and commercial positioning.",
        completed: true,
      },
      {
        title: "AssetsOnMap",
        category: "Technology | Geospatial Systems | India",
        description:
          "A live, map-based dashboard enabling enterprises across real estate, logistics and manufacturing to track physical assets and monitor asset condition in real time from a single visual interface.",
        mandate:
          "Product conceptualisation, geospatial dashboard architecture, user interface design and enterprise commercial positioning.",
        completed: true,
      },
      {
        title: "Bespoke Footwear",
        category: "Consumer & Retail | Footwear | India",
        description:
          "A made-to-order footwear label for women and men engineered around individual sizing, personal styling and direct-to-consumer fulfilment rather than mass production.",
        mandate:
          "Brand architecture, bespoke ordering workflow design, product positioning and direct-to-consumer commercial strategy.",
        completed: true,
      },
      {
        title: "Bespoke Men's Formal Wear",
        category: "Consumer & Retail | Menswear | India",
        description:
          "A web-based custom formal wear proposition enabling made-to-measure tailoring across fabric selection and fit with direct doorstep delivery.",
        mandate:
          "Digital service blueprint, measurement and ordering workflow design, brand development and market-entry strategy.",
        completed: true,
      },
      {
        title: "Herbal Steam Inhalation Concentrate",
        category: "Healthcare | Botanical Wellness | India",
        description:
          "An herbal steam inhalation concentrate derived from the Coleus barbatus plant, rooted in traditional remedies for everyday congestion and common cold relief.",
        mandate:
          "Product conceptualisation, formulation positioning, packaging identity and consumer health channel strategy.",
        completed: true,
      },
      {
        title: "Herbal Topical Concentrate for Wound Care",
        category: "Healthcare | Botanical Formulations | India",
        description:
          "An herbal topical concentrate derived from the Strobilanthes alternata plant, developed around traditional botanical practices supporting natural wound care.",
        mandate:
          "Formulation positioning, brand identity, packaging strategy and consumer wellness commercialisation planning.",
        completed: true,
      },
      {
        title: "Heritage Audio Brand",
        category: "Premium Audio | Consumer Electronics | Europe",
        description:
          "The strategic repositioning of a heritage Anglo-German audio business into an independent premium audio brand, carrying forward its established legacy while defining a distinct identity for the contemporary market.",
        mandate:
          "Brand separation strategy, heritage research, brand architecture, identity development and premium market positioning.",
        completed: true,
      },
      {
        title: "Heritage Industrial Engineering Brand",
        category: "Industrial Engineering | Manufacturing | Europe",
        description:
          "The strategic transition of a legacy Anglo-German industrial engineering business into an independent company, establishing a distinct corporate identity while preserving its industrial heritage and engineering legacy.",
        mandate:
          "Corporate brand separation, heritage positioning, brand architecture, identity development and independent market positioning.",
        completed: true,
      },
      {
        title: "Heritage Coffee Brand",
        category: "Food & Beverage | India",
        description:
          "A historic Kerala coffee brand that ceased operations in the 1970s.",
        mandate:
          "Revival through heritage-led brand redevelopment, premium product positioning and a contemporary commercial strategy.",
        completed: true,
      },
      {
        title: "Home Delivery Platform",
        category: "Hospitality & Logistics | Delivery Technology | India",
        description:
          "A dedicated in-house delivery logistics platform engineered for hotels and restaurants to manage fulfilment independently of third-party aggregators.",
        mandate:
          "Logistics platform architecture, hospitality partner workflow design, brand identity and commercial positioning.",
        completed: true,
      },
      {
        title: "Infused Botanicals",
        category: "Food & Beverage | India",
        description:
          "A portfolio of non-alcoholic, botanically infused beverages formulated to offer structured complexity and social ritual without alcohol.",
        mandate:
          "Beverage concept development, flavour and botanical positioning, brand architecture and commercial strategy.",
        completed: true,
      },
      {
        title: "Institutional Modernisation",
        category: "Institution | Technology | India",
        description:
          "A longstanding religious institution in Kerala with an established community, rich cultural heritage and an extensive institutional network.",
        mandate:
          "Modernisation of the institution's brand identity, digital infrastructure and community engagement mechanisms while preserving its heritage, traditions and institutional identity.",
        completed: true,
      },
      {
        title: "Legal",
        category: "Software & AI | Legal Advisory Platforms | India",
        description:
          "An AI-enabled legal companion platform enabling individuals to submit legal issues and receive structured strategy guidance and procedural next steps.",
        mandate:
          "Product architecture, conversational legal-triage design, brand identity and consumer positioning.",
        completed: true,
      },
      {
        title: "Medical Equipment Business",
        category: "Healthcare | Oman",
        description:
          "An established medical equipment trading business operating in Oman seeking strategic transformation.",
        mandate:
          "Strategic transformation through product portfolio assessment, international sourcing, supplier identification and supply-chain development.",
        completed: true,
      },
      {
        title: "Packaged Herbal Tea",
        category: "Food & Beverage | Consumer Products | India",
        description:
          "A packaged herbal tea consumer proposition developed for retail and consumer distribution.",
        mandate:
          "Product selection, brand development, packaging architecture and market positioning.",
        completed: true,
      },
      {
        title: "Personality Analytics Platform",
        category: "Technology | Assessment Platforms | India",
        description:
          "A unified personality analytics platform consolidating established global assessment frameworks across personal discovery, organisational evaluation and clinical practice.",
        mandate:
          "Multi-framework psychometric integration, platform architecture, institutional UX and market-entry positioning.",
        completed: true,
      },
      {
        title: "Plant-Based Chicken Alternative",
        category: "Food & Beverage | Consumer Products | India",
        description:
          "A plant-based chicken alternative concept developed around breadfruit as a primary culinary base.",
        mandate:
          "Product formulation exploration, consumer positioning, commercial feasibility assessment and evaluation of market opportunities.",
        completed: true,
      },
      {
        title: "Private Retreat to Hospitality Asset",
        category: "Real Estate | Hospitality | India",
        description:
          "A privately maintained getaway property in Kerala evaluated for commercial conversion.",
        mandate:
          "Transformation into a commercially viable hospitality asset through repositioning, experience development and commercial strategy.",
        completed: true,
      },
      {
        title: "Probiotic Beverage",
        category: "Food & Beverage | Consumer Products | India",
        description:
          "A fermented, tepache-inspired probiotic beverage proposition designed for the contemporary functional beverage market.",
        mandate:
          "Product conceptualisation and commercial positioning aligned with contemporary consumer channels.",
        completed: true,
      },
      {
        title: "Restaurant Development",
        category: "Food & Beverage | India",
        description:
          "A new restaurant business initiative established for the hospitality market in Kerala, India.",
        mandate:
          "Development of the restaurant proposition encompassing commercial feasibility, concept development, positioning, brand development, business modelling and launch planning.",
        completed: true,
      },
      {
        title: "Rowing Competition",
        category: "Sports & Entertainment | Competitive Formats | India",
        description:
          "An original competitive boat-based sport formulated from the ground up to bring structured competition formats and spectator appeal to water sports.",
        mandate:
          "Sporting format design, competition ruleset architecture, brand creation and commercial property strategy.",
        completed: true,
      },
      {
        title: "Spelling Bee",
        category: "Education & Community | Competition Platforms | India",
        description:
          "An institutional spelling competition platform designed for schools to organise, administer and run structured academic spelling programmes.",
        mandate:
          "Competition management system design, school onboarding framework, programme structure and positioning.",
        completed: true,
      },
      {
        title: "Track and Field Competition",
        category: "Sports & Athletics | Competition Formats | India",
        description:
          "A reimagined track and field competition proposition formulated to introduce updated event formats and heightened spectator engagement to traditional athletics.",
        mandate:
          "Competition format architecture, brand positioning, event proposition design and stakeholder engagement strategy.",
        completed: true,
      },
      {
        title: "Water Purification & Commercialisation",
        category: "Real Estate | Water & Utilities | India",
        description:
          "A low-lying real estate property in Kerala possessing abundant water resources that was unsuitable for conventional real estate development.",
        mandate:
          "Identification of an alternative commercial use through evaluation of water resources and development of a water purification and commercial distribution business proposition.",
        completed: true,
      },
      {
        title: "Women Safety",
        category: "Community | Personal Safety | India",
        description:
          "A scheduled check-in safety application for women, children and individual users featuring dual safe and silent distress PIN verification during timed check-ins.",
        mandate:
          "Safety check-in workflow architecture, dual-PIN escalation logic, mobile experience design and brand positioning.",
        completed: true,
      },
    ],
  },
  {
    id: "independent",
    anchor: "independent-mandates",
    heading: "Independent Mandates",
    href: "/our-work/independent-mandate",
    intro:
      "A selection of independently originated projects undertaken by ByRoice across industries.",
    hero: {
      image: "https://images.unsplash.com/photo-1621831337128-35676ca30868",
      imageAlt: "Glass-walled building representing ByRoice independently originated ventures",
    },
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
        website: "https://www.zuppgate.com/",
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
        title: "Keekkoo",
        category: "Education | Media & Entertainment",
        description:
          "An educational and competitive engagement platform for children featuring knowledge-based competitions, spelling championships and quiz formats.",
        mandate:
          "Proprietary venture architecture covering competition formats, brand identity and multi-format engagement development.",
        logo: "/assets/logos/keekkoo.png",
        logoTheme: "dark",
        website: "https://www.keekkoo.com/",
      },
      {
        title: "Zamachar",
        category: "Media | News | Geospatial Platforms",
        description:
          "A map-based news platform that lets readers discover local and global stories by location, with language, country and world views.",
        mandate:
          "Proprietary venture origination, brand identity and map-based news platform development.",
        logo: "/assets/logos/zamachar.png",
        logoTheme: "dark",
        website: "https://www.zamachar.com",
      },
      {
        title: "Qatha",
        category: "Media | Interactive Storytelling",
        description:
          "An interactive storytelling platform where stories go beyond text, combining chats, images, audio, video, games, quizzes and real-world challenges for creators and audiences alike.",
        mandate:
          "Proprietary venture origination, product architecture, brand identity and platform development.",
        logo: "/assets/logos/qatha.png",
        logoTheme: "dark",
      },
      {
        title: "AssetMap",
        category: "Technology | Geospatial Systems",
        description:
          "A live, map-based dashboard enabling businesses to track physical assets and monitor their condition in real time from a single visual interface.",
        mandate:
          "Independent venture creation encompassing product architecture, geospatial dashboard design and platform development.",
        logo: "/assets/logos/assetmap.webp",
        logoTheme: "light",
        website: "https://asset-map.vercel.app/",
      },
      {
        title: "OpsMap",
        category: "Technology | Geospatial Systems",
        description:
          "A live, map-based dashboard showing businesses where their staff and operational issues are at any given moment, turning scattered field operations into one clear visual picture.",
        mandate:
          "Independent venture creation encompassing product architecture, geospatial dashboard design and platform development.",
        logo: "/assets/logos/opsmap.webp",
        logoTheme: "light",
        website: "https://opsmap-six.vercel.app/",
      },
    ],
  },
];
