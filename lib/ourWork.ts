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
    heading: "Client Mandate",
    href: "/our-work/client-mandate",
    intro:
      "A selection of client-commissioned mandates undertaken by ByRoice across industries. Certain project identities remain undisclosed due to commercial confidentiality.",
    hero: {
      image: "https://images.unsplash.com/photo-1652081575943-873df8195c1c",
      imageAlt: "Contemporary steel and glass architectural development representing ByRoice client mandates",
    },
    projects: [
      {
        title: "Botanics",
        category: "Food & Beverage",
        description:
          "A non-alcoholic sparkling beverage concept centred on botanical ingredients, developed as an alternative to conventional carbonated beverages.",
        mandate:
          "Conceptualisation and development of the beverage, including product formulation, brand architecture, packaging, commercial positioning and market-entry strategy.",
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
        completed: true,
      },
      {
        title: "Plant-Based Chicken Alternative",
        category: "Food & Beverage | Consumer Products",
        description:
          "A plant-based chicken alternative concept developed around breadfruit as a primary culinary base.",
        mandate:
          "Product formulation exploration, consumer positioning, commercial feasibility assessment and evaluation of market opportunities.",
        completed: true,
      },
      {
        title: "Probiotic Beverage",
        category: "Food & Beverage | Consumer Products",
        description:
          "A fermented, tepache-inspired probiotic beverage proposition designed for the contemporary functional beverage market.",
        mandate:
          "Product conceptualisation and commercial positioning aligned with contemporary consumer channels.",
        completed: true,
      },
      {
        title: "Packaged Herbal Tea",
        category: "Food & Beverage | Consumer Products",
        description:
          "A packaged herbal tea consumer proposition developed for retail and consumer distribution.",
        mandate:
          "Product selection, brand development, packaging architecture and market positioning.",
        completed: true,
      },
      {
        title: "Water Purification & Commercialisation",
        category: "Real Estate | Water & Utilities | Kerala, India",
        description:
          "A low-lying real estate property in Kerala possessing abundant water resources that was unsuitable for conventional real estate development.",
        mandate:
          "Identification of an alternative commercial use through evaluation of water resources and development of a water purification and commercial distribution business proposition.",
        completed: true,
      },
      {
        title: "Private Retreat to Hospitality Asset",
        category: "Real Estate | Hospitality | Kerala, India",
        description:
          "A privately maintained getaway property in Kerala evaluated for commercial conversion.",
        mandate:
          "Transformation into a commercially viable hospitality asset through repositioning, experience development and commercial strategy.",
        completed: true,
      },
      {
        title: "Heritage Audio Brand",
        category: "Consumer Electronics | Luxury Audio | Europe",
        description:
          "A historic European audio brand positioned for contemporary revival within the premium electronics market.",
        mandate:
          "Heritage research, brand architecture, product strategy and commercial repositioning.",
        completed: true,
      },
      {
        title: "Heritage Industrial Engineering Brand",
        category: "Engineering | Industrial Technology | Europe",
        description:
          "A historic European industrial engineering brand targeted for strategic reconstitution across modern industrial domains.",
        mandate:
          "Revival and strategic reconstitution with a renewed focus on contemporary engineering, electronics and technology applications.",
        completed: true,
      },
      {
        title: "Heritage Coffee Brand",
        category: "Food & Beverage | Kerala, India",
        description:
          "A historic Kerala coffee brand that ceased operations in the 1970s.",
        mandate:
          "Revival through heritage-led brand redevelopment, premium product positioning and a contemporary commercial strategy.",
        completed: true,
      },
      {
        title: "AssetsOnMap",
        category: "Technology | Geospatial Systems",
        description:
          "A live, map-based dashboard enabling enterprises across real estate, logistics and manufacturing to track physical assets and monitor asset condition in real time from a single visual interface.",
        mandate:
          "Product conceptualisation, geospatial dashboard architecture, user interface design and enterprise commercial positioning.",
        completed: true,
      },
      {
        title: "Atheleto",
        category: "Sports & Athletics | Competition Formats",
        description:
          "A reimagined track and field competition proposition formulated to introduce updated event formats and heightened spectator engagement to traditional athletics.",
        mandate:
          "Competition format architecture, brand positioning, event proposition design and stakeholder engagement strategy.",
        completed: true,
      },
      {
        title: "Bespoke Footwear",
        category: "Consumer & Retail | Footwear",
        description:
          "A made-to-order footwear label for women and men engineered around individual sizing, personal styling and direct-to-consumer fulfilment rather than mass production.",
        mandate:
          "Brand architecture, bespoke ordering workflow design, product positioning and direct-to-consumer commercial strategy.",
        completed: true,
      },
      {
        title: "Bespoke Men's Formal Wear",
        category: "Consumer & Retail | Menswear",
        description:
          "A web-based custom formal wear proposition enabling made-to-measure tailoring across fabric selection and fit with direct doorstep delivery.",
        mandate:
          "Digital service blueprint, measurement and ordering workflow design, brand development and market-entry strategy.",
        completed: true,
      },
      {
        title: "BlueBox",
        category: "Mobility & Clean Technology",
        description:
          "A bolt-on conversion kit engineered to retrofit existing petrol two- and three-wheelers into electric or hybrid vehicles as an affordable alternative to full vehicle replacement.",
        mandate:
          "Product conceptualisation, conversion proposition framing, commercial feasibility and target-market positioning.",
        completed: true,
      },
      {
        title: "ChanceTrade",
        category: "Digital Platforms | Probability Exchanges",
        description:
          "A skill-based probability exchange allowing participants to trade shares priced between 0% and 100% reflecting real-time outcome probabilities across sports and other events.",
        mandate:
          "Exchange mechanics design, platform architecture, user experience structuring and product positioning.",
        completed: true,
      },
      {
        title: "Coleus",
        category: "Healthcare | Botanical Wellness",
        description:
          "An herbal steam inhalation concentrate derived from the Coleus barbatus plant, rooted in traditional remedies for everyday congestion and common cold relief.",
        mandate:
          "Product conceptualisation, formulation positioning, packaging identity and consumer health channel strategy.",
        completed: true,
      },
      {
        title: "ComplaintsOnMap",
        category: "Technology | Spatial Service Intelligence",
        description:
          "A geolocation-enabled customer service tool that allows issues to be logged against exact coordinates, providing businesses with live spatial visibility and trend tracking.",
        mandate:
          "Product architecture, location-tagging workflow design, reporting interface and enterprise positioning.",
        completed: true,
      },
      {
        title: "Dua 2 Wheelers",
        category: "Mobility | Electric Vehicles",
        description:
          "An electric two-wheeler enterprise proposition developed around efficiency, affordability and everyday urban commuting requirements.",
        mandate:
          "Brand development, product positioning, commercial modelling and urban mobility market-entry strategy.",
        completed: true,
      },
      {
        title: "ECIOR",
        category: "Consumer Luxury | Horology",
        description:
          "A luxury watch enterprise rooted in precision, traditional horological heritage and enduring industrial design for contemporary collectors.",
        mandate:
          "Brand architecture, design philosophy, luxury product positioning and commercial launch strategy.",
        completed: true,
      },
      {
        title: "Gigstar",
        category: "Marketplace | Workforce Platforms",
        description:
          "A direct gig marketplace connecting workers and job-givers to post short-term requirements, accept assignments and build verifiable profiles and reputations over time.",
        mandate:
          "Marketplace architecture, reputation system design, user journey mapping and platform commercialisation strategy.",
        completed: true,
      },
      {
        title: "Homedel",
        category: "Hospitality & Logistics | Delivery Technology",
        description:
          "A dedicated in-house delivery logistics platform engineered for hotels and restaurants to manage fulfilment independently of third-party aggregators.",
        mandate:
          "Logistics platform architecture, hospitality partner workflow design, brand identity and commercial positioning.",
        completed: true,
      },
      {
        title: "Hommunity",
        category: "Community | Residential Management",
        description:
          "A residential apartment and housing society management application integrating community administration, resident approvals and app-based access management.",
        mandate:
          "Product architecture, community workflow design, interface development planning and commercial positioning.",
        completed: true,
      },
      {
        title: "Hourloom",
        category: "Horology & Marketplace | Independent Design",
        description:
          "A bespoke watch enterprise paired with an integrated creator marketplace allowing independent horology designers to showcase and commercialise original watch designs.",
        mandate:
          "Hybrid brand and marketplace architecture, designer ecosystem structuring, brand identity and platform positioning.",
        completed: true,
      },
      {
        title: "Imhof & Mukle",
        category: "Consumer Electronics | Heritage Audio",
        description:
          "A revived nineteenth-century high-end audio brand bridging historical acoustic engineering with contemporary sound reproduction for a new generation of listeners.",
        mandate:
          "Heritage brand reconstitution, brand identity architecture, acoustic product positioning and market re-entry strategy.",
        completed: true,
      },
      {
        title: "Infused Botanicals",
        category: "Food & Beverage | Functional Beverages",
        description:
          "A portfolio of non-alcoholic, botanically infused beverages formulated to offer structured complexity and social ritual without alcohol.",
        mandate:
          "Beverage concept development, flavour and botanical positioning, brand architecture and commercial strategy.",
        completed: true,
      },
      {
        title: "JB Beha",
        category: "Luxury Horology | Heritage Clocks",
        description:
          "A revived nineteenth-century luxury clockmaker restoring historical timepiece craft for contemporary collectors and horological enthusiasts.",
        mandate:
          "Heritage research, brand reconstitution, collector product positioning and bespoke commercial strategy.",
        completed: true,
      },
      {
        title: "Judge (Zero Court)",
        category: "Software & AI | Legal Technology",
        description:
          "An AI-assisted dispute assessment platform that reviews recorded facts and conditions to issue structured initial rulings, supporting up to ten appeal rounds as new facts emerge for rapid first-layer resolution at police stations during FIR filing.",
        mandate:
          "AI decision-workflow design, multi-round appeal architecture, product specification and institutional deployment strategy.",
        completed: true,
      },
      {
        title: "Lawyer (FriendInLaw)",
        category: "Software & AI | Legal Advisory Platforms",
        description:
          "An AI-enabled legal companion platform enabling individuals to submit legal issues and receive structured strategy guidance and procedural next steps.",
        mandate:
          "Product architecture, conversational legal-triage design, brand identity and consumer positioning.",
        completed: true,
      },
      {
        title: "Mapogram Social",
        category: "Media & Social | Spatial Platforms",
        description:
          "A social networking platform structured around an interactive map interface connecting people through shared physical locations rather than chronological feeds.",
        mandate:
          "Spatial social architecture, interactive map experience design, brand identity and platform development strategy.",
        completed: true,
      },
      {
        title: "Multi Perspective News",
        category: "Media & Publishing | Journalism Formats",
        description:
          "An editorial news format designed to present each story simultaneously through the viewpoints of all involved parties to deliver balanced public context.",
        mandate:
          "Editorial format architecture, multi-angle content structure, publishing workflow design and reader positioning.",
        completed: true,
      },
      {
        title: "Near-Expiry Discount Marketplace",
        category: "Marketplace | Retail & Sustainability",
        description:
          "A commerce marketplace connecting consumers with brands and retailers offering verified price reductions on products approaching their expiry dates to curb inventory waste.",
        mandate:
          "Marketplace business modelling, retailer onboarding structure, trust mechanics and commercial launch strategy.",
        completed: true,
      },
      {
        title: "NewsOnMap",
        category: "Media & Technology | Spatial Journalism",
        description:
          "A digital news discovery platform plotting current reporting directly onto geographic coordinates at the locations where events unfold.",
        mandate:
          "Concept architecture, geo-indexed publishing system design, user interface framework and commercial positioning.",
        completed: true,
      },
      {
        title: "NewsPrep",
        category: "Education & AI | Test Preparation",
        description:
          "An AI-enabled current-affairs examination preparation platform integrating multi-perspective briefings, structured debates and guided practice for news-intensive assessments.",
        mandate:
          "Curriculum AI integration, structured practice architecture, student UX design and go-to-market positioning.",
        completed: true,
      },
      {
        title: "NewsTech",
        category: "Software & AI | Media Infrastructure",
        description:
          "An AI-enabled operational software suite built specifically for newspapers and media organisations to streamline newsroom workflows and editorial output.",
        mandate:
          "Newsroom workflow assessment, AI toolset architecture, enterprise product positioning and B2B commercial strategy.",
        completed: true,
      },
      {
        title: "OarWars",
        category: "Sports & Entertainment | Competitive Formats",
        description:
          "An original competitive boat-based sport formulated from the ground up to bring structured competition formats and spectator appeal to water sports.",
        mandate:
          "Sporting format design, competition ruleset architecture, brand creation and commercial property strategy.",
        completed: true,
      },
      {
        title: "OpsOnMap",
        category: "Technology | Field Operations",
        description:
          "A real-time geospatial operations dashboard giving businesses live visibility into field staff positioning and active operational issues across territories.",
        mandate:
          "Operational tracking architecture, live telemetry dashboard design and B2B SaaS commercial positioning.",
        completed: true,
      },
      {
        title: "PersAnalytics",
        category: "Technology | Assessment Platforms",
        description:
          "A unified personality analytics platform consolidating established global assessment frameworks across personal discovery, organisational evaluation and clinical practice.",
        mandate:
          "Multi-framework psychometric integration, platform architecture, institutional UX and market-entry positioning.",
        completed: true,
      },
      {
        title: "Petrichor XP",
        category: "Community & Lifestyle | Experiential Commerce",
        description:
          "A curated experiential platform offering ticketed hands-on recreational workshops and guided group activities.",
        mandate:
          "Concept architecture, workshop curation model, ticketing platform design and consumer brand positioning.",
        completed: true,
      },
      {
        title: "PingTales",
        category: "Media & Entertainment | Mobile Storytelling",
        description:
          "A mobile storytelling application structured around text and chat-style conversational narratives, combining catalogue-led discovery with creator publishing tools.",
        mandate:
          "Chat-narrative format design, content discovery architecture, creator workflow specification and brand positioning.",
        completed: true,
      },
      {
        title: "Qatha",
        category: "Media & Entertainment | Interactive Fiction",
        description:
          "An interactive multi-format storytelling platform combining chat threads, visual imagery, audio, video, games, quizzes and real-world challenges for creators and readers.",
        mandate:
          "Interactive story engine concept, multi-media format architecture, creator tooling strategy and brand identity.",
        completed: true,
      },
      {
        title: "Qoupled",
        category: "Community & AI | Matchmaking Platforms",
        description:
          "A matrimony, matchmaking and dating platform centred on personality compatibility and shared interests, supported throughout by an integrated AI companion.",
        mandate:
          "Compatibility matching architecture, AI companion workflow design, trust framework and brand positioning.",
        completed: true,
      },
      {
        title: "Roice Manta / W-I-G Craft",
        category: "Engineering | Aerospace & Marine Mobility",
        description:
          "A wing-in-ground-effect craft engineering initiative formulated for both military and personal or manned transport applications.",
        mandate:
          "Technical concept positioning, dual-use market evaluation, programme architecture and commercialisation strategy.",
        completed: true,
      },
      {
        title: "Roice Ratings",
        category: "Research & Advisory | Institutional Benchmarks",
        description:
          "A proprietary institutional ratings and benchmarking system producing hotel compatibility scores, tourism viability indices and language power rankings.",
        mandate:
          "Evaluation methodology architecture, scoring framework design, institutional positioning and governance model.",
        completed: true,
      },
      {
        title: "SalesOnMap",
        category: "Technology | Commercial Territory Intelligence",
        description:
          "A real-time geospatial sales intelligence dashboard mapping prospective customer locations to turn fragmented lead lists into visual field territories.",
        mandate:
          "Spatial CRM workflow design, territory mapping architecture and B2B sales enablement positioning.",
        completed: true,
      },
      {
        title: "Silent Prayer",
        category: "Community & AI | Devotional Platforms",
        description:
          "A spiritual and religious application pairing map-based discovery of places of worship with an AI prayer companion providing structured guidance and digital pooja support.",
        mandate:
          "Product architecture, location directory design, conversational devotional workflow and brand identity.",
        completed: true,
      },
      {
        title: "SpellBee",
        category: "Education & Community | Competition Platforms",
        description:
          "An institutional spelling competition platform designed for schools to organise, administer and run structured academic spelling programmes.",
        mandate:
          "Competition management system design, school onboarding framework, programme structure and positioning.",
        completed: true,
      },
      {
        title: "Strobilanthes",
        category: "Healthcare | Botanical Formulations",
        description:
          "An herbal topical concentrate derived from the Strobilanthes alternata plant, developed around traditional botanical practices supporting natural wound care.",
        mandate:
          "Formulation positioning, brand identity, packaging strategy and consumer wellness commercialisation planning.",
        completed: true,
      },
      {
        title: "Tenman App",
        category: "Real Estate & Proptech | Tenancy Management",
        description:
          "A landlord-and-tenant management application implementing a mandatory double-approval transaction system designed to safeguard transparency across rental operations.",
        mandate:
          "Dual-approval transaction architecture, tenancy workflow design, product UI specification and positioning.",
        completed: true,
      },
      {
        title: "Tepache",
        category: "Food & Beverage | Craft Beverages",
        description:
          "A fermented pineapple-based beverage enterprise adapting a traditional botanical fermentation craft for contemporary packaged retail.",
        mandate:
          "Product conceptualisation, fermentation positioning, brand creation, packaging strategy and retail go-to-market plan.",
        completed: true,
      },
      {
        title: "Tritwa Trikes",
        category: "Mobility | Three-Wheeler Engineering",
        description:
          "An electric and non-electric three-wheeler mobility company developed around the reverse-trike chassis format for efficient personal transport.",
        mandate:
          "Vehicle concept positioning, brand architecture, industrial design direction and personal mobility strategy.",
        completed: true,
      },
      {
        title: "WomSafe",
        category: "Community | Personal Safety",
        description:
          "A scheduled check-in safety application for women, children and individual users featuring dual safe and silent distress PIN verification during timed check-ins.",
        mandate:
          "Safety check-in workflow architecture, dual-PIN escalation logic, mobile experience design and brand positioning.",
        completed: true,
      },
      {
        title: "Wowfy Social / ChallengesOnMap",
        category: "Media & Engagement | Challenge Platforms",
        description:
          "A challenge-driven audience engagement platform enabling brands and public figures to connect with followers through participatory interactive challenges.",
        mandate:
          "Engagement mechanic architecture, spatial challenge format design, brand identity and partner positioning.",
        completed: true,
      },
      {
        title: "Wowffice",
        category: "Enterprise Culture | Team Engagement",
        description:
          "A workplace engagement platform structured around lightweight interactive team challenges designed to strengthen internal connection and participation.",
        mandate:
          "Corporate challenge framework design, engagement product architecture and B2B enterprise positioning.",
        completed: true,
      },
      {
        title: "WowSchool",
        category: "Education & Community | Student Engagement",
        description:
          "A campus engagement platform built around structured interactive challenges to boost student spirit and institutional participation.",
        mandate:
          "Campus challenge architecture, student participation workflow design and educational sector positioning.",
        completed: true,
      },
      {
        title: "Wowgage",
        category: "Hospitality & Retail | Guest Engagement",
        description:
          "A short-cycle interactive challenge platform engineered for hotels, restaurants and venues to run time-bound guest participation campaigns.",
        mandate:
          "Campaign template design, venue deployment workflow, hospitality UX specification and positioning.",
        completed: true,
      },
      {
        title: "Xertify",
        category: "Education & AI | Credentialing Platforms",
        description:
          "An AI-enabled self-testing and credentialing platform allowing learners to validate subject-matter knowledge across mainstream and niche disciplines.",
        mandate:
          "Adaptive assessment architecture, verification workflow design, platform identity and commercial positioning.",
        completed: true,
      },
    ],
  },
  {
    id: "independent",
    anchor: "independent-mandates",
    heading: "Independent Mandate",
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
    ],
  },
];
