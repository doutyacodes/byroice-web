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
  /** Optional custom tile background colour (overrides the logoTheme surface). */
  logoBg?: string;
  /** True when this project displays a named logo slot even without a raster logo file yet. */
  hasLogoSlot?: boolean;
  ongoing?: boolean;
  completed?: boolean;
  confidential?: boolean;
  website?: string;
}

/** The Our Work page: one portfolio of mandates and ventures, shown together. */
export const OUR_WORK = {
  anchor: "portfolio",
  heading: "Our Work",
  intro:
    "A selection of mandates undertaken by ByRoice across industries and markets, spanning assessment, strategy and execution.",
  /** Shown under the introduction. */
  note: "Certain project identities remain undisclosed due to commercial confidentiality.",
  hero: {
    image: "https://images.unsplash.com/photo-1652081575943-873df8195c1c",
    imageAlt: "Contemporary steel and glass architectural development representing the work of ByRoice",
  },
  /** Alphabetical by title. A project with a logo shows it on its card; one without shows a text-only header. */
  projects: [
      {
        title: "AI-Enabled Energy Management System",
        category: "Market Entry & GCC | Create | United Kingdom",
        description:
          "An AI-enabled energy management platform initiated by a London-based entrepreneur to help businesses monitor, manage and optimise energy consumption.",
        mandate:
          "End-to-end product development and establishment of development capabilities in India, encompassing software development, commercial strategy, talent acquisition and workspace identification.",
        ongoing: true,
      },
      {
        title: "AssetMap",
        category: "Real Estate | Create | India",
        description:
          "A map-based asset management platform that enables organisations to locate, monitor and manage their physical assets through a unified visual interface.",
        mandate:
          "Development of a digital asset management system, combining geographical asset mapping, monitoring workflows and management dashboards to simplify the oversight of distributed physical assets.",
        logo: "/assets/logos/assetmap.webp",
        logoTheme: "light",
        website: "https://asset-map.vercel.app",
        completed: true,
      },
      {
        title: "Bespoke Footwear",
        category: "Other Sectors | Advisory | India",
        description:
          "A proposed luxury footwear brand specialising in bespoke, individually crafted shoes.",
        mandate:
          "Advisory to an aspiring entrepreneur on establishing a bespoke luxury footwear business, covering business model, market positioning, product strategy and commercial considerations.",
        completed: true,
      },
      {
        title: "Bespoke Men's Formal Wear",
        category: "Other Sectors | Create | India",
        description:
          "An online made-to-measure menswear concept offering customised formal clothing through fabric selection, personalised measurements and doorstep delivery.",
        mandate:
          "Development of a direct-to-consumer bespoke menswear business model, including digital ordering, customer measurement workflows, brand identity and the personalised purchasing experience.",
        completed: true,
      },
      {
        title: "ECIOR",
        category: "Other Sectors | Create | India",
        description:
          "An Indian luxury watch house distinguished by original timepiece designs, unconventional dial architecture and understated luxury.",
        mandate:
          "End-to-end business creation, encompassing brand identity, timepiece design, collection development, commercial strategy and digital experience.",
        logo: "/assets/logos/ecior.jpg",
        logoTheme: "dark",
        logoBg: "#055228",
        website: "https://www.eciorwatches.com",
        ongoing: true,
      },
      {
        title: "Herbal Steam Inhalation Concentrate",
        category: "Other Sectors | Advisory | India",
        description:
          "A botanical steam inhalation product based on Coleus barbatus, drawing on traditional herbal wellness practices.",
        mandate:
          "Advisory on developing a commercially viable consumer product around the botanical ingredient, including product positioning, packaging identity and potential market opportunities.",
        completed: true,
      },
      {
        title: "Herbal Topical Concentrate for Wound Care",
        category: "Other Sectors | Advisory | India",
        description:
          "A botanical topical product based on Strobilanthes alternata, drawing on traditional herbal wound-care practices.",
        mandate:
          "Advisory on translating the traditional botanical preparation into a consumer product concept, covering brand identity, packaging strategy and positioning within the wellness market.",
        completed: true,
      },
      {
        title: "Heritage Audio Brand",
        category: "Other Sectors | Revive | United Kingdom",
        description:
          "A heritage audio brand originating from an Anglo-German business with an established legacy in precision engineering and audio products.",
        mandate:
          "Revival of the dormant audio brand as a distinct premium consumer electronics business, encompassing brand separation, heritage research, identity redevelopment and positioning within the contemporary luxury audio market.",
        ongoing: true,
      },
      {
        title: "Heritage Coffee Brand",
        category: "Food & Beverage | Revive | India",
        description:
          "A historic coffee brand from Kerala that ceased operations in the 1970s.",
        mandate:
          "Revival of the dormant brand through its historical identity, repositioning it for the contemporary premium coffee market and developing a commercial strategy for its return.",
        completed: true,
      },
      {
        title: "Heritage Industrial Engineering Brand",
        category: "Other Sectors | Revive | Germany",
        description:
          "A legacy industrial engineering brand with Anglo-German origins and a historical association with precision instruments and engineering products.",
        mandate:
          "Revival of the industrial engineering brand as an independent business, establishing a distinct corporate identity, preserving its engineering heritage and defining its relevance within contemporary industrial markets.",
        ongoing: true,
      },
      {
        title: "Home Delivery Platform",
        category: "Food & Beverage | Create | India",
        description:
          "A dedicated food delivery management platform designed to help restaurants and hotels manage their own delivery operations without relying entirely on third-party aggregators.",
        mandate:
          "Development of a dedicated food delivery business model, including restaurant onboarding, delivery management workflows, logistics systems, brand identity and commercial positioning.",
        completed: true,
      },
      {
        title: "Hourloom",
        category: "Other Sectors | Create | India",
        description:
          "A custom watch house offering personalised timepieces through modular design, digital configuration and a creator marketplace.",
        mandate:
          "End-to-end business creation, encompassing brand development, modular product design, digital configuration and commercial strategy.",
        logo: "/assets/logos/hourloom.png",
        logoTheme: "light",
        logoBg: "#FFFFFF",
        website: "https://www.hourloomwatches.com",
        ongoing: true,
      },
      {
        title: "Infused Botanicals",
        category: "Food & Beverage | Create | India",
        description:
          "A range of non-alcoholic botanical beverages offering distinctive flavour combinations and an alternative to conventional alcoholic and soft drinks.",
        mandate:
          "Development of the beverage range, encompassing product concepts, botanical and flavour direction, brand identity, market positioning and commercialisation strategy.",
        ongoing: true,
      },
      {
        title: "Institutional Modernisation",
        category: "Software & AI | Transform | India",
        description:
          "A longstanding religious institution in Kerala with a global community of approximately one million members, an extensive institutional network and a rich cultural heritage.",
        mandate:
          "Modernisation of the institution's brand identity, digital infrastructure and community engagement systems, enabling greater accessibility and relevance across generations while preserving its traditions and institutional character.",
        ongoing: true,
      },
      {
        title: "Keekkoo",
        category: "Sports, Media & Entertainment | Create | India",
        description:
          "A children's media and experiences platform for ages 3–12, offering interactive stories, age-specific news, curated experiences, challenges and competitions.",
        mandate:
          "End-to-end business creation, encompassing concept development, brand identity, product strategy and digital platform development, with particular attention to age appropriateness and child safety.",
        logo: "/assets/logos/keekkoo.png",
        logoTheme: "light",
        logoBg: "#FFFFFF",
        website: "https://www.keekkoo.com",
        completed: true,
      },
      {
        title: "Legal",
        category: "Software & AI | Create | India",
        description:
          "An AI-enabled legal companion designed to help individuals understand legal issues, explore available options and identify potential next steps.",
        mandate:
          "Development of an accessible legal information platform, including AI-assisted enquiry workflows, conversational user experience, product structure and consumer positioning.",
        completed: true,
      },
      {
        title: "Medical Equipment Business",
        category: "Other Sectors | Advisory | Oman",
        description:
          "An established medical equipment trading business serving the healthcare market in Oman.",
        mandate:
          "Advisory on business expansion and commercial improvement through product portfolio assessment, identification of international suppliers, alternative sourcing opportunities and supply-chain strategy.",
        completed: true,
      },
      {
        title: "OpsMap",
        category: "Software & AI | Create | India",
        description:
          "A map-based operations management platform that enables organisations to monitor field personnel, operational activities and reported issues through a single visual interface.",
        mandate:
          "Development of an enterprise operations monitoring system, combining location-based activity tracking, operational reporting, management dashboards and centralised visibility of field operations.",
        logo: "/assets/logos/opsmap.webp",
        logoTheme: "light",
        website: "https://opsmap-six.vercel.app",
        completed: true,
      },
      {
        title: "Packaged Herbal Tea",
        category: "Food & Beverage | Advisory | India",
        description:
          "A packaged herbal tea product intended for the consumer retail market.",
        mandate:
          "Advisory on developing and positioning the herbal tea offering for commercial retail, including product selection, brand identity, packaging design and market positioning.",
        completed: true,
      },
      {
        title: "Personality Analytics Platform",
        category: "Software & AI | Create | India",
        description:
          "A unified personality assessment platform bringing multiple established assessment frameworks into a single digital environment for individuals and organisations.",
        mandate:
          "Development of a consolidated personality assessment platform, encompassing the integration of multiple assessment frameworks, assessment workflows, user experience and commercial positioning.",
        completed: true,
      },
      {
        title: "Plant-Based Chicken Alternative",
        category: "Food & Beverage | Advisory | India",
        description:
          "A proposed plant-based chicken alternative using breadfruit as its primary ingredient.",
        mandate:
          "Advisory on the commercial potential of breadfruit as a plant-based meat alternative, covering product feasibility, consumer positioning and potential market opportunities.",
        completed: true,
      },
      {
        title: "Private Retreat to Hospitality Asset",
        category: "Real Estate | Advisory | India",
        description:
          "A privately maintained retreat in Kerala with the potential to generate revenue as a hospitality property.",
        mandate:
          "Assessment of the property's commercial potential and advisory on its conversion into a revenue-generating hospitality asset, including hospitality positioning, guest experience concepts and potential revenue models.",
        completed: true,
      },
      {
        title: "Probiotic Beverage",
        category: "Food & Beverage | Advisory | India",
        description:
          "A fermented beverage concept inspired by tepache, intended for the emerging functional beverage market.",
        mandate:
          "Advisory on the development and commercialisation of the fermented beverage concept, encompassing product identity, consumer positioning and potential routes to market.",
        completed: true,
      },
      {
        title: "Qatha",
        category: "Sports, Media & Entertainment | Create | India",
        description:
          "An interactive storytelling platform combining written narratives with conversations, images, audio, video, games, quizzes and real-world challenges.",
        mandate:
          "Creation of a multimedia storytelling platform that extends conventional narratives into interactive experiences, encompassing content formats, creator and audience interfaces, brand identity and software development.",
        logo: "/assets/logos/qatha.png",
        logoTheme: "dark",
        website: "https://www.qatha.com",
        completed: true,
      },
      {
        title: "Restaurant Development",
        category: "Food & Beverage | Create | India",
        description:
          "A restaurant business developed for the Kerala hospitality market under the Ghats brand.",
        mandate:
          "End-to-end establishment of the restaurant business, from commercial feasibility and concept development to brand creation, business modelling and launch.",
        logo: "/assets/logos/ghats.jpg",
        logoTheme: "dark",
        logoBg: "#000000",
        website: "https://www.theghatsrestaurant.com",
        completed: true,
      },
      {
        title: "Rowing Competition",
        category: "Sports, Media & Entertainment | Create | India",
        description:
          "A competitive water sports format designed to introduce structured team-based competition and greater spectator engagement to rowing.",
        mandate:
          "Creation of a sporting property built around a distinctive rowing competition format, including competition rules, tournament structure, participation models, brand identity and commercial framework.",
        completed: true,
      },
      {
        title: "School Basketball League",
        category: "Sports, Media & Entertainment | Revive | India",
        description:
          "A statewide school basketball league originally introduced in Kerala in 2011 in association with the Kerala Basketball Association. The original format was structured around 64 school teams, eight regional centres and 78 scheduled matches, supported by a proposed online player statistics system.",
        mandate:
          "Original creation and introduction of the league in 2011, followed by its current revival after a period of inactivity. The revival encompasses redevelopment of the competition structure, school participation model, digital infrastructure and commercial framework.",
        ongoing: true,
      },
      {
        title: "Spelling Bee",
        category: "Sports, Media & Entertainment | Create | India",
        description:
          "A structured spelling competition platform designed to enable educational institutions to organise and administer spelling championships.",
        mandate:
          "Development of a scalable institutional competition model, including competition rules, school onboarding, participant administration and programme delivery structures.",
        completed: true,
      },
      {
        title: "Track and Field Competition",
        category: "Sports, Media & Entertainment | Create | India",
        description:
          "A reimagined athletics competition designed to introduce alternative competitive formats and greater spectator engagement to traditional track and field events.",
        mandate:
          "Creation of an alternative athletics competition format, encompassing event structures, participation models, competition identity and commercial framework.",
        completed: true,
      },
      {
        title: "Water Purification & Commercialisation",
        category: "Real Estate | Advisory | India",
        description:
          "A low-lying property in Kerala with abundant water resources but limited suitability for conventional real estate development.",
        mandate:
          "Identification of alternative commercial uses for the property and advisory on the feasibility of establishing a water purification and distribution business, unlocking potential value from an otherwise underutilised physical asset.",
        completed: true,
      },
      {
        title: "Women's Safety Platform",
        category: "Software & AI | Create | India",
        description:
          "A personal safety application using scheduled check-ins and separate safety and distress PINs to help users communicate their safety status discreetly.",
        mandate:
          "Development of a personal safety system centred on timed check-ins, dual-PIN verification, discreet distress communication, escalation logic and mobile user experience.",
        completed: true,
      },
      {
        title: "Xortlist",
        category: "Software & AI | Create | India",
        description:
          "A digital platform for creating, organising, discovering and sharing structured lists of information.",
        mandate:
          "Creation of a structured information platform, encompassing its information organisation model, list creation and discovery workflows, brand identity and software development.",
        logo: "/assets/logos/xortlist.png",
        logoTheme: "dark",
        logoBg: "#3a1b41",
        website: "https://www.xortlist.com",
        completed: true,
      },
      {
        title: "Zamachar",
        category: "Sports, Media & Entertainment | Create | India",
        description:
          "A location-based news platform enabling readers to discover news geographically across countries, regions and languages.",
        mandate:
          "Development of an alternative approach to digital news discovery, centred on geographical navigation, location-based content organisation, brand identity and media platform development.",
        logo: "/assets/logos/zamachar.png",
        logoTheme: "dark",
        logoBg: "#800000",
        website: "https://www.zamachar.com",
        completed: true,
      },
      {
        title: "Zuppdate",
        category: "Software & AI | Create | India",
        description:
          "A digital platform for publishing, discovering and sharing updates, announcements and timely information.",
        mandate:
          "Creation of a structured information-sharing platform, including publishing and discovery workflows, information categorisation, brand identity and software development.",
        logo: "/assets/logos/zuppdate.png",
        logoTheme: "dark",
        logoBg: "#166534",
        website: "https://www.zuppdate.com",
        completed: true,
      },
      {
        title: "Zuppgate",
        category: "Real Estate | Create | India",
        description:
          "A digital visitor and access management platform designed for residential communities and commercial properties.",
        mandate:
          "Development of a property access management system, encompassing visitor registration, access approval workflows, digital record management, brand identity and software development.",
        logo: "/assets/logos/zuppgate.png",
        logoTheme: "dark",
        website: "https://www.zuppgate.com",
        completed: true,
      },
  ].sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" })) as WorkProject[],
};
