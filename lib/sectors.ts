/**
 * Content for the individual sector pages at /sectors/[slug].
 *
 * Each entry renders through the same template (app/sectors/[slug]/page.tsx).
 * To publish another sector, add its entry here with a slug that matches the
 * `slug` of the same sector in components/services/Sectors.tsx — the
 * "Explore …" button on /services switches to the new page automatically.
 *
 * Every page has the same core sections; `extraSections` adds card sections
 * for sectors whose content goes beyond that core.
 */

export interface SectorFocusArea {
  title: string;
  /** What the area covers. */
  scope: string;
  /** What ByRoice does there. */
  approach?: string;
}

export interface SectorCapability {
  title: string;
  /** Separate paragraphs with a blank line ("\n\n"). */
  description: string;
  /** Lead-in line shown above the bullets. */
  bulletsLabel?: string;
  bullets: string[];
  /** Separate paragraphs with a blank line ("\n\n"). */
  closing?: string;
  link?: { label: string; href: string };
}

export interface SectorStage {
  title: string;
  /** Separate paragraphs with a blank line ("\n\n"). */
  description: string;
}

export interface SectorEngagement {
  title: string;
  description: string;
}

export interface SectorFeatureItem {
  title: string;
  /** Short line under the title, shown in the accent colour. */
  tagline?: string;
  /** Makes the whole card a link. */
  href?: string;
  /** Lead-in line shown above the bullets. */
  bulletsLabel?: string;
  bullets?: string[];
  /** Separate paragraphs with a blank line ("\n\n"). */
  closing?: string;
  /** A labelled link at the foot of the card. */
  link?: { label: string; href: string };
  /** Separate paragraphs with a blank line ("\n\n"). */
  description: string;
}

/**
 * A free-form section of cards for content that only some sectors have,
 * such as "How we can help" or "AI for existing businesses".
 */
export interface SectorFeatureBlock {
  eyebrow?: string;
  heading: string;
  /** Lead-in paragraphs; the last one is highlighted as the bridge to the cards. */
  intro?: string[];
  /** A list shown above the cards, e.g. "Potential mandates include:". */
  bulletsLabel?: string;
  bullets?: string[];
  items: SectorFeatureItem[];
  /** Number the cards when they describe a progression. */
  numbered?: boolean;
  closing?: string;
  /** Label of a button after the cards; it opens the enquiry section. */
  ctaLabel?: string;
  /** A link shown after the cards. */
  link?: { label: string; href: string };
}

export interface SectorPage {
  slug: string;
  name: string;
  /** Hero photograph (Unsplash). */
  image: string;
  imageAlt: string;
  metaDescription: string;
  hero: {
    subtitle: string;
    paragraphs: string[];
  };
  /** Extra card sections, keyed by the core section they follow. */
  extraSections?: {
    afterHero?: SectorFeatureBlock[];
    /** After "Where we work". */
    afterFocus?: SectorFeatureBlock[];
    /** After "What we can do", before the lifecycle timeline. */
    afterCapabilities?: SectorFeatureBlock[];
    /** After the lifecycle timeline, before the engagement models. */
    afterStages?: SectorFeatureBlock[];
    /** After the engagement models. */
    afterEngagements?: SectorFeatureBlock[];
  };
  focus: {
    heading: string;
    areas: SectorFocusArea[];
  };
  capabilities?: {
    heading: string;
    items: SectorCapability[];
  };
  stages: {
    heading: string;
    intro?: string;
    items: SectorStage[];
    closing?: string;
  };
  engagements: {
    heading: string;
    intro?: string;
    items: SectorEngagement[];
    closing?: string;
  };
  startingPoints?: {
    heading: string;
    lead: string;
    items: string[];
    ctaLabel: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    /** Separate paragraphs with a blank line ("\n\n"). */
    description: string;
    tagline?: string;
    buttonLabel?: string;
    buttonHref?: string;
  };
}

export const SECTOR_PAGES: SectorPage[] = [
  {
    slug: "real-estate-hospitality",
    name: "Real Estate & Hospitality",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
    imageAlt: "Villa with a pool in a tropical setting representing real estate and hospitality",
    metaDescription:
      "From development and commercialisation to transformation and management. ByRoice works with property owners, developers, investors and hospitality businesses.",
    hero: {
      subtitle:
        "From development and commercialisation to transformation and management.",
      paragraphs: [
        "ByRoice works with property owners, developers, investors and hospitality businesses to develop new commercial opportunities, improve underperforming assets and manage commercial operations.",
        "Our focus includes shopping malls, retail destinations, commercial properties, hotels, resorts and underutilised assets.",
      ],
    },
    focus: {
      heading: "Where we work",
      areas: [
        {
          title: "Commercial & Retail Properties",
          scope:
            "Shopping malls, retail centres, office buildings, mixed-use developments and other income-generating commercial properties.",
          approach:
            "We work on development opportunities, tenant mix, leasing, revenue generation, commercial repositioning and ongoing management.",
        },
        {
          title: "Hotels & Resorts",
          scope:
            "New hospitality developments, independent hotels, resorts and existing properties seeking better commercial performance.",
          approach:
            "Our involvement can range from concept development and feasibility to establishment, operator partnerships, expansion, transformation and management.",
        },
        {
          title: "Underutilised & Distressed Assets",
          scope:
            "Vacant commercial buildings, unfinished developments, underperforming properties and assets that no longer fulfil their original commercial purpose.",
          approach:
            "We assess alternative uses, repositioning opportunities, redevelopment potential and strategies to restore commercial value.",
        },
      ],
    },
    capabilities: {
      heading: "What we can do",
      items: [
        {
          title: "Opportunity Discovery & Asset Assessment",
          description:
            "Identify development opportunities, assess existing assets and determine their commercial potential.",
          bullets: [
            "Asset utilisation and opportunity assessment",
            "Market demand and location research",
            "Commercial and financial feasibility",
            "Alternative-use and development studies",
          ],
        },
        {
          title: "Conceptualisation & Development Strategy",
          description:
            "Develop commercially viable property and hospitality concepts, business models and development plans.",
          bullets: [
            "Commercial property and hospitality concepts",
            "Retail positioning and tenant-mix strategy",
            "Business models and financial planning",
            "Development strategy and implementation roadmaps",
          ],
        },
        {
          title: "Project Development & Establishment",
          description:
            "Coordinate the specialists, resources and activities required to develop and establish commercial properties and hospitality businesses.",
          bullets: [
            "Project planning and execution coordination",
            "Architectural, engineering and MEP coordination",
            "Contractor, vendor and operator selection",
            "Pre-opening preparation and launch",
          ],
        },
        {
          title: "Leasing, Tenanting & Commercialisation",
          description:
            "Develop occupancy, commercial partnerships and revenue opportunities for income-generating assets.",
          bullets: [
            "Anchor and tenant acquisition",
            "Leasing and occupancy development",
            "Commercial partnerships and licensing",
            "Advertising, activation and ancillary revenue",
          ],
        },
        {
          title: "Asset Transformation & Revival",
          description:
            "Reposition underperforming, unfinished or commercially stagnant assets to improve their viability and performance.",
          bullets: [
            "Commercial repositioning and redevelopment planning",
            "Tenant-mix and business-model restructuring",
            "Revenue recovery and cost optimisation",
            "Turnaround, repurposing and relaunch",
          ],
        },
        {
          title: "Hospitality Business Development",
          description:
            "Develop, establish and improve hotel and resort businesses, including their commercial and operational structures.",
          bullets: [
            "Hotel and resort conceptualisation",
            "Feasibility, positioning and business planning",
            "Operator partnerships and pre-opening coordination",
            "Revenue strategy, expansion and transformation",
          ],
        },
        {
          title: "Commercial Asset & Operations Management",
          description:
            "Undertake defined ongoing responsibilities for the commercial performance and operations of properties and hospitality businesses.",
          bullets: [
            "Commercial and asset management",
            "Leasing, revenue and occupancy management",
            "Vendor, procurement and facilities oversight",
            "Performance monitoring and operational improvement",
          ],
        },
        {
          title: "Expansion & Portfolio Development",
          description:
            "Help property owners and hospitality businesses identify and execute new commercial opportunities across existing or additional assets.",
          bullets: [
            "Property expansion and redevelopment",
            "New revenue streams and business opportunities",
            "Multi-property and portfolio development",
            "Strategic partnerships and growth planning",
          ],
        },
      ],
    },
    stages: {
      heading: "At any stage of the asset lifecycle.",
      intro:
        "You do not need to approach ByRoice at the beginning of a project.",
      items: [
        {
          title: "Before Development",
          description:
            "You have land, a property, an investment opportunity or a hospitality concept that requires research, feasibility and a commercial development strategy.",
        },
        {
          title: "During Development",
          description:
            "You have a project under construction or development that needs commercial planning, tenanting, partnerships, execution coordination or pre-opening support.",
        },
        {
          title: "During Operations",
          description:
            "You own or operate a commercial property, hotel or resort and want to improve revenue, occupancy, efficiency or overall commercial performance.",
        },
        {
          title: "During Transformation",
          description:
            "You have an underperforming, vacant, stalled or distressed asset that requires repositioning, redevelopment, revival or a different commercial approach.",
        },
        {
          title: "For Ongoing Management",
          description:
            "You want ByRoice to assume defined commercial, operational or asset-management responsibilities, either alongside your existing team or through an agreed management arrangement.",
        },
      ],
    },
    engagements: {
      heading: "Ways to engage ByRoice",
      items: [
        {
          title: "A Defined Assignment",
          description:
            "Engage us for feasibility, development strategy, tenanting, commercialisation, repositioning or a specific project requirement.",
        },
        {
          title: "An Embedded Team",
          description:
            "We work alongside your development, property or hospitality management teams to provide additional commercial, strategic or execution capabilities.",
        },
        {
          title: "A Development Partnership",
          description:
            "We work with owners, developers, investors and specialist partners to structure and develop commercial projects, joint ventures and strategic consortiums.",
        },
        {
          title: "A Management Mandate",
          description:
            "Entrust ByRoice with agreed responsibilities for commercial performance, asset management, business transformation or ongoing operations.",
        },
      ],
    },
    startingPoints: {
      heading: "You may already have the opportunity.",
      lead: "A ByRoice engagement can begin with:",
      items: [
        "A shopping mall with vacant retail space or an underperforming tenant mix",
        "A hotel or resort requiring repositioning, expansion or professional management",
        "An unfinished commercial development seeking a viable path to completion",
        "A commercial property with unused space or untapped revenue potential",
        "A landowner considering a new commercial or hospitality development",
        "An investor seeking to establish or develop a hospitality business",
        "An existing property portfolio requiring commercial improvement or management",
      ],
      ctaLabel: "Tell Us About Your Asset",
    },
    cta: {
      eyebrow: "Real Estate & Hospitality",
      title: "What could your asset achieve?",
      description:
        "Whether you’re developing a new property, improving an existing business or seeking ongoing commercial management, let’s discuss the opportunity and how ByRoice can contribute.",
    },
  },
  {
    slug: "food-beverage",
    name: "Food & Beverage Solutions",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    imageAlt: "Waterfront restaurant terrace representing food and beverage",
    metaDescription:
      "Creating, transforming and reviving food and beverage businesses, brands and commercial assets. ByRoice works with entrepreneurs, food and beverage companies, restaurant owners, investors and international brands.",
    hero: {
      subtitle:
        "Creating, transforming and reviving food and beverage businesses, brands and commercial assets.",
      paragraphs: [
        "ByRoice works with entrepreneurs, food and beverage companies, restaurant owners, investors, family offices and international brands to develop new businesses, transform existing operations and unlock commercial value.",
        "Our engagements span the food and beverage industry, from the development of individual products and restaurant concepts to brand commercialisation, market entry, business transformation and industry consolidation.",
        "We bring together commercial strategy, product development, brand development, real estate, technology, research and implementation capabilities through a coordinated, mandate-based approach.",
        "Whether developing a new beverage brand, establishing a restaurant, introducing an international product to India or reviving a dormant food brand, ByRoice supports the process from assessment to implementation and launch.",
      ],
    },
    focus: {
      heading: "Our Focus Areas",
      areas: [
        {
          title: "Food Products",
          scope:
            "Development and commercialisation of food products across packaged foods, speciality foods, alternative proteins, plant-based products, functional foods and emerging food categories.",
        },
        {
          title: "Beverages",
          scope:
            "Development, positioning and commercialisation of alcoholic and non-alcoholic beverages, including speciality beverages, botanical drinks, fermented beverages, coffee, tea and premium beverage brands.",
        },
        {
          title: "Restaurants & Foodservice",
          scope:
            "Creation, transformation and commercial development of restaurants, cafés, quick-service restaurants, cloud kitchens, food courts and other foodservice businesses.",
        },
        {
          title: "Consumer Brands",
          scope:
            "Creation, repositioning, expansion and revival of food and beverage brands across retail, institutional, hospitality and direct-to-consumer markets.",
        },
        {
          title: "Manufacturing & Processing",
          scope:
            "Commercial development and transformation of food processing, beverage production, packaging and manufacturing businesses, supported by specialist technical and production partners.",
        },
        {
          title: "Acquisitions & Consolidation",
          scope:
            "Identification, acquisition, transformation and consolidation of food and beverage businesses as part of investment, expansion and industry consolidation strategies.",
        },
      ],
    },
    capabilities: {
      heading: "Our Capabilities",
      items: [
        {
          title: "Market Intelligence & Commercial Feasibility",
          description:
            "Assessment of market demand, consumer behaviour, competitive positioning, pricing, product categories, geographic opportunities and commercial viability.",
          bulletsLabel: "Our assessments may include:",
          bullets: [
            "Market and category analysis",
            "Consumer and customer segmentation",
            "Competitive intelligence",
            "Pricing and margin assessment",
            "Investment and capital requirements",
            "Unit economics",
            "Location and catchment analysis",
            "Commercial feasibility",
          ],
          closing:
            "We evaluate whether a proposed product, brand or business has a commercially viable opportunity before significant resources are committed.",
        },
        {
          title: "Product Development & Innovation",
          description:
            "Development of new food and beverage propositions, from initial concept to commercially viable products.\n\nOur engagements may cover product conceptualisation, ingredient identification, formulation coordination, prototyping, sensory evaluation, packaging requirements, production feasibility and commercial positioning.\n\nWe also explore opportunities involving underutilised ingredients, alternative food sources, traditional products and emerging consumer preferences.",
          bullets: [],
          closing:
            "Technical formulation, nutritional assessment, food safety, shelf-life validation and laboratory testing are undertaken in coordination with qualified food technologists, laboratories and specialist partners.",
        },
        {
          title: "Brand Creation & Development",
          description:
            "Creation of new food and beverage brands and transformation of existing brands.\n\nOur capabilities encompass brand strategy, naming, identity, product positioning, packaging development, portfolio architecture, pricing strategy and customer communication.",
          bullets: [],
          closing:
            "Brand development is approached as part of the wider commercial proposition, ensuring alignment between the product, target customer, price, distribution model and business objectives.",
        },
        {
          title: "Restaurant & Foodservice Development",
          description:
            "Development of restaurant and foodservice businesses from initial concept to commercial launch.",
          bulletsLabel: "Our engagements may encompass:",
          bullets: [
            "Concept development",
            "Cuisine and format selection",
            "Commercial feasibility",
            "Location identification",
            "Menu development coordination",
            "Pricing and unit economics",
            "Brand identity",
            "Kitchen and service infrastructure planning",
            "Supplier identification",
            "Recruitment coordination",
            "Technology and management systems",
            "Pre-launch preparation",
            "Commercial launch",
          ],
          closing:
            "We work with entrepreneurs, property owners, hospitality businesses and investors seeking to establish new foodservice concepts or develop existing assets into commercially viable food and beverage destinations.\n\nPhysical construction, kitchen engineering and specialist installations are coordinated through appropriate professional partners.",
        },
        {
          title: "Manufacturing & Production Establishment",
          description:
            "Assessment and establishment of production capabilities required to commercialise food and beverage products.\n\nWe evaluate alternative production models, including dedicated manufacturing facilities, contract manufacturing, co-packing, private-label production and strategic manufacturing partnerships.\n\nOur capabilities include production partner identification, commercial evaluation, supplier development, infrastructure assessment, packaging coordination and production readiness.",
          bullets: [],
          closing:
            "The appropriate manufacturing model is determined by product requirements, investment capacity, production volumes, quality standards and scalability.",
        },
        {
          title: "Sourcing & Supply Chain Development",
          description:
            "Identification and development of commercially viable sourcing and supply arrangements across ingredients, packaging, manufacturing, storage and distribution.\n\nOur engagements may include supplier identification, commercial evaluation, procurement structures, supply continuity assessment, inventory systems and traceability requirements.",
          bullets: [],
          closing:
            "We assess opportunities to improve cost efficiency, reduce dependency, strengthen supply reliability and support business expansion.",
        },
        {
          title: "Commercialisation & Go-to-Market",
          description:
            "Development and implementation of commercial strategies that connect products and businesses with their intended customers.",
          bulletsLabel: "Our capabilities include:",
          bullets: [
            "Commercial positioning",
            "Pricing and revenue models",
            "Product portfolio development",
            "Sales channel identification",
            "Distribution strategy",
            "Retail and institutional partnerships",
            "E-commerce and direct-to-consumer strategies",
            "Customer acquisition planning",
            "Product and brand launches",
          ],
          closing:
            "We evaluate commercialisation strategies based on the nature of the product, target customer, investment capacity, distribution economics and long-term business objectives.",
        },
        {
          title: "Sales & Distribution Development",
          description:
            "Development and restructuring of sales and distribution capabilities for food and beverage businesses.\n\nOur engagements may involve identification and assessment of distributors, dealers, wholesalers, retail partners, hospitality customers, institutional buyers and other commercial channels.",
          bullets: [],
          closing:
            "We support the establishment of sales structures, commercial partnerships, channel onboarding, sales processes, customer management systems and performance monitoring frameworks.",
        },
        {
          title: "International Market Entry & Expansion",
          description:
            "Assistance to international food and beverage brands seeking to enter India, and Indian businesses evaluating opportunities in international markets.\n\nOur engagements may cover market assessment, commercial feasibility, product and brand localisation, import and distribution partner identification, local commercial establishment and market launch.\n\nFor international brands entering India, we evaluate appropriate entry models, including direct entry, distribution, licensing, franchising, joint ventures and acquisitions.",
          bullets: [],
          closing:
            "Regulatory, import, taxation, product registration and licensing requirements are addressed through qualified professional partners.",
          link: { label: "Explore Market Entry & GCC Solutions", href: "/solutions/gcc" },
        },
        {
          title: "Business Transformation",
          description:
            "Assessment and transformation of existing food and beverage businesses facing commercial, operational or strategic challenges.",
          bulletsLabel: "Our capabilities include:",
          bullets: [
            "Business and operational audits",
            "Commercial repositioning",
            "Product and menu rationalisation",
            "Pricing and margin improvement",
            "Procurement and cost optimisation",
            "Brand transformation",
            "Sales and distribution restructuring",
            "Technology modernisation",
            "Organisational restructuring",
            "Expansion strategy",
          ],
          closing:
            "We work with businesses seeking to improve commercial performance, address structural inefficiencies, enter new markets or develop additional revenue opportunities.",
        },
        {
          title: "Brand & Business Revival",
          description:
            "Identification and recovery of commercial value from dormant, discontinued or underperforming food and beverage brands and businesses.\n\nOur engagements may involve assessment of brand heritage, intellectual property, customer recognition, existing assets, commercial relevance and revival feasibility.\n\nRevival strategies may include product redevelopment, premium repositioning, brand modernisation, new manufacturing arrangements, licensing and commercial relaunch.",
          bullets: [],
          closing:
            "We seek to distinguish between historical recognition and commercially recoverable value before undertaking a revival mandate.",
        },
        {
          title: "Franchising & Business Expansion",
          description:
            "Development of commercially scalable models for food and beverage businesses seeking to expand beyond their existing locations or markets.\n\nOur capabilities include franchise feasibility, business model standardisation, unit economics, operating frameworks, franchise structures, territory planning, technology systems and franchise partner identification.\n\nWe evaluate alternative expansion models, including company-owned outlets, franchising, licensing, joint ventures and strategic partnerships.",
          bullets: [],
          closing:
            "Expansion is approached as a commercial and operational decision rather than simply an increase in the number of locations.",
        },
        {
          title: "Acquisitions & Industry Consolidation",
          description:
            "Identification and development of acquisition and consolidation opportunities across fragmented food and beverage markets.\n\nThrough our Private Capital Solutions, ByRoice works with investors, family offices, private equity firms and business owners on mandates involving:",
          bullets: [
            "Investment origination",
            "Acquisition target identification",
            "Commercial due diligence",
            "Platform acquisitions",
            "Restaurant and foodservice consolidation",
            "Food and beverage brand acquisitions",
            "Post-acquisition transformation",
            "Shared capability development",
            "Franchise and operating model restructuring",
          ],
          closing:
            "Our approach evaluates opportunities to create value through scale, procurement, brand development, technology, distribution, standardisation and improved commercial performance.\n\nByRoice undertakes both client-mandated engagements and independently originated investment opportunities.",
          link: { label: "Explore Private Capital Solutions", href: "/solutions/capital" },
        },
        {
          title: "Real Estate & Commercial Asset Activation",
          description:
            "Development of food and beverage opportunities within existing and emerging commercial assets.\n\nWe work with property owners, developers, hospitality businesses and investors to identify appropriate food and beverage concepts for their assets.",
          bulletsLabel: "Potential engagements include:",
          bullets: [
            "Restaurant and café tenant identification",
            "Food court development",
            "Hospitality dining concepts",
            "Commercial property activation",
            "Destination dining",
            "Adaptive reuse of existing properties",
            "Food and beverage-led destination development",
            "Tenant mix and commercial positioning",
          ],
          closing:
            "Our approach considers the relationship between the property, customer catchment, food and beverage proposition, operating model and commercial viability.",
          link: { label: "Explore Real Estate Solutions", href: "/solutions/real-estate" },
        },
        {
          title: "Software, AI & Digital Transformation",
          description:
            "Development and implementation of technology capabilities for food and beverage businesses.",
          bulletsLabel: "Our engagements may cover:",
          bullets: [
            "Websites and e-commerce platforms",
            "Ordering and delivery systems",
            "Customer relationship management",
            "Inventory and procurement systems",
            "Restaurant management platforms",
            "Multi-location management systems",
            "Sales and distribution monitoring",
            "Franchise management systems",
            "Customer analytics",
            "AI and workflow automation",
          ],
          closing:
            "We evaluate technology based on its ability to improve commercial performance, operational visibility, customer experience and organisational efficiency.",
          link: { label: "Explore Software & AI Solutions", href: "/solutions/software-ai" },
        },
      ],
    },
    stages: {
      heading: "Create. Transform. Revive.",
      intro: "ByRoice undertakes food and beverage mandates across three core areas.",
      items: [
        {
          title: "Create",
          description:
            "Development of new food products, beverage brands, restaurants, manufacturing propositions and commercial ventures.\n\nFrom identifying an opportunity and developing the concept to establishing the capabilities required for commercial launch.",
        },
        {
          title: "Transform",
          description:
            "Transformation of existing food and beverage businesses, brands, products and commercial assets.\n\nFrom addressing structural inefficiencies and improving commercial performance to repositioning businesses, developing new markets and establishing scalable operating models.",
        },
        {
          title: "Revive",
          description:
            "Recovery and redevelopment of commercially recoverable value from dormant brands, discontinued products and underperforming businesses.\n\nFrom evaluating historical assets and intellectual property to developing renewed commercial propositions and coordinating relaunch.",
        },
      ],
      closing:
        "Every mandate begins with an audit to establish the opportunity, identify the challenges and determine the appropriate course of action.",
    },
    extraSections: {
      afterStages: [
        {
          eyebrow: "Who We Work With",
          heading: "Who We Work With",
          items: [
            {
              title: "Entrepreneurs & Founders",
              description:
                "Individuals and teams seeking to develop new food products, beverage brands, restaurants and foodservice businesses.",
            },
            {
              title: "Food & Beverage Companies",
              description:
                "Established businesses seeking product development, commercial expansion, brand transformation, technology integration or operational improvement.",
            },
            {
              title: "Restaurant & Hospitality Businesses",
              description:
                "Independent restaurants, restaurant groups, hotels, resorts and foodservice operators seeking establishment, repositioning, expansion or transformation.",
            },
            {
              title: "International Brands",
              description:
                "International food and beverage businesses seeking market entry, distribution partnerships and commercial establishment in India.",
            },
            {
              title: "Property Owners & Developers",
              description:
                "Owners of commercial properties and hospitality assets seeking food and beverage concepts, tenants and commercial activation opportunities.",
            },
            {
              title: "Investors & Family Offices",
              description:
                "Investors seeking acquisition opportunities, new food and beverage ventures, business transformation and industry consolidation.",
            },
          ],
        },
      ],
      afterEngagements: [
        {
          eyebrow: "Process",
          heading: "Our Approach",
          numbered: true,
          items: [
            {
              title: "Audit",
              description:
                "Assess the business, product, brand, market or commercial asset.\n\nIdentify the opportunity, commercial challenges, customer requirements, regulatory considerations, financial viability and potential risks.",
            },
            {
              title: "Architect",
              description:
                "Develop the commercial proposition, business model, product strategy, brand positioning, operating framework, technology requirements and implementation roadmap.",
            },
            {
              title: "Build",
              description:
                "Coordinate the establishment of the required capabilities, including product development, production arrangements, branding, infrastructure, sourcing, recruitment, technology and commercial partnerships.",
            },
            {
              title: "Launch",
              description:
                "Coordinate product introduction, commercial activation, customer acquisition, distribution onboarding and operational readiness.\n\nConclude the mandate through structured handover, agreed transitional support or subsequent transformation and expansion engagements.",
            },
          ],
          closing:
            "ByRoice’s role is to create, establish or transform the business capabilities defined within the mandate, rather than assume indefinite responsibility for routine business operations.",
        },
        {
          eyebrow: "Our Work",
          heading: "Selected Mandates",
          items: [
            {
              title: "Restaurant Development",
              tagline: "India | Foodservice",
              description:
                "Development of a new restaurant business from initial concept towards commercial establishment, encompassing business conceptualisation, positioning and launch-related development.",
            },
            {
              title: "Plant-Based Chicken Alternative",
              tagline: "India | Alternative Proteins",
              description:
                "Development of a plant-based chicken alternative using breadfruit, exploring its potential as a commercially viable food product.",
            },
            {
              title: "Infused Botanicals",
              tagline: "India | Non-Alcoholic Beverages",
              description:
                "Development of a botanical beverage proposition focused on the commercial potential of infused, non-alcoholic drinks.",
            },
            {
              title: "Probiotic Beverage",
              tagline: "India | Fermented Beverages",
              description:
                "Development of a fermented beverage proposition inspired by traditional fermentation methods and emerging consumer interest in functional beverages.",
            },
            {
              title: "Packaged Herbal Tea",
              tagline: "India | Packaged Beverages",
              description:
                "Development of a packaged herbal tea proposition, encompassing product conceptualisation, brand positioning and commercial development.",
            },
            {
              title: "Heritage Coffee Brand",
              tagline: "India | Coffee & Premium Consumer Brands",
              description:
                "Revival mandate involving a dormant heritage coffee brand, exploring its redevelopment and repositioning within the premium coffee market.",
            },
            {
              title: "Scotch Whisky — India Market Entry",
              tagline: "Scotland & India | Alcoholic Beverages",
              description:
                "Supporting a new Scotch whisky brand in establishing its commercial presence in India through market entry planning, website development and the establishment of an India sales office.",
            },
          ],
          link: { label: "Explore Our Work", href: "/our-work" },
        },
        {
          eyebrow: "Across ByRoice",
          heading: "Integrated Solutions",
          intro: [
            "Food & Beverage Solutions draws upon the wider commercial, technological, research and execution capabilities of ByRoice.",
          ],
          items: [
            {
              title: "Private Capital Solutions",
              description:
                "Acquisition origination, industry consolidation, investment opportunities and post-acquisition business transformation.",
              href: "/solutions/capital",
            },
            {
              title: "Real Estate Solutions",
              description:
                "Location assessment, commercial property identification, restaurant establishment, tenanting and food and beverage-led asset activation.",
              href: "/solutions/real-estate",
            },
            {
              title: "Market Entry & GCC Solutions",
              description:
                "International market entry, local commercial establishment, sales infrastructure and development of India-based business capabilities.",
              href: "/solutions/gcc",
            },
            {
              title: "Software & AI Solutions",
              description:
                "Digital platforms, restaurant management systems, enterprise technology, artificial intelligence and automation.",
              href: "/solutions/software-ai",
            },
            {
              title: "Tourism & Hospitality Solutions",
              description:
                "Hospitality business development, destination dining, experiential tourism and food and beverage integration within tourism and hospitality assets.",
            },
            {
              title: "Sports, Media & Entertainment Solutions",
              description:
                "Food and beverage integration within sporting properties, entertainment venues, events and commercial experiences.",
            },
            {
              title: "ByRoice Research",
              description:
                "Market intelligence, consumer research, commercial assessments, proprietary frameworks and decision-support tools.",
              href: "/research/publications",
            },
          ],
        },
      ],
    },
    engagements: {
      heading: "Engagement Models",
      intro:
        "ByRoice undertakes standalone assignments, defined-scope engagements and comprehensive mandates.",
      items: [
        {
          title: "Advisory & Feasibility",
          description:
            "Independent assessments covering market opportunities, commercial viability, product propositions, restaurant concepts, expansion strategies and investment opportunities.",
        },
        {
          title: "Product & Brand Development",
          description:
            "Development of individual products, product portfolios, brands and commercial propositions, including coordination of specialist development and production capabilities.",
        },
        {
          title: "Concept-to-Launch",
          description:
            "Comprehensive establishment of new food and beverage businesses, brands and foodservice concepts, from initial assessment to commercial launch.",
        },
        {
          title: "Market Entry & Commercial Development",
          description:
            "Establishment and development of new commercial markets, sales channels, distribution networks and international market entry strategies.",
        },
        {
          title: "Transformation & Expansion",
          description:
            "Defined mandates covering commercial restructuring, business modernisation, franchise development, operational improvement and geographic expansion.",
        },
        {
          title: "Revival & Relaunch",
          description:
            "Assessment, redevelopment and commercial relaunch of dormant brands, discontinued products and underperforming businesses.",
        },
        {
          title: "Acquisition & Consolidation",
          description:
            "Client-mandated and independently originated acquisition, consolidation and post-acquisition transformation opportunities.",
        },
      ],
      closing:
        "Commercial arrangements, responsibilities, deliverables and timelines are determined according to the requirements of each engagement.",
    },
    cta: {
      eyebrow: "Food & Beverage Solutions",
      title: "Develop Your Next Food & Beverage Opportunity",
      description:
        "Whether creating a new food product, establishing a restaurant, introducing an international beverage brand, transforming an existing business or consolidating opportunities across the food and beverage industry, ByRoice can assist at any stage of the mandate.\n\nFrom assessment and commercial strategy to implementation and launch.",
      tagline: "Independent thinking. Relentless execution.",
      buttonLabel: "Contact Food & Beverage Solutions",
      buttonHref: "/contact",
    },
  },
  {
    slug: "software-ai",
    name: "Software & AI",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    imageAlt: "Close view of a circuit board representing software and AI",
    metaDescription:
      "Build new technology businesses. Transform existing operations. Prepare for an AI-driven future. ByRoice develops software products, implements AI and automates business operations.",
    hero: {
      subtitle:
        "Build new technology businesses. Transform existing operations. Prepare for an AI-driven future.",
      paragraphs: [
        "ByRoice works with entrepreneurs, businesses, investors and institutions to develop software products, implement artificial intelligence, automate business operations and identify opportunities and risks arising from technological change.",
        "From creating new digital products to redesigning existing business models around AI, we combine business strategy, technology development, execution and ongoing management.",
      ],
    },
    focus: {
      heading: "Where we work",
      areas: [
        {
          title: "Software Products & Digital Platforms",
          scope:
            "Web applications, mobile applications, enterprise software, SaaS products, digital marketplaces and specialised software platforms.",
          approach:
            "From concept and product architecture to development, launch, commercialisation and expansion.",
        },
        {
          title: "Artificial Intelligence & Intelligent Systems",
          scope:
            "AI-powered applications, intelligent assistants, AI agents, decision-support systems, machine learning applications and specialised automation solutions.",
          approach:
            "We develop and integrate AI capabilities around defined business requirements, with appropriate evaluation, oversight and controls.",
        },
        {
          title: "Business Automation & AI Transformation",
          scope:
            "Existing businesses seeking to improve productivity, reduce repetitive work, strengthen decision-making or redesign operating models using AI and automation.",
          approach:
            "Our work includes opportunity assessment, process redesign, systems integration, implementation and performance improvement.",
        },
        {
          title: "Technology Strategy & AI Disruption",
          scope:
            "Businesses seeking to understand the implications of AI and emerging technologies for their industries, products, operations and long-term competitiveness.",
          approach:
            "We assess technological exposure, competitive threats, new business models and opportunities for strategic transformation.",
        },
      ],
    },
    capabilities: {
      heading: "What we can do",
      items: [
        {
          title: "Opportunity Discovery & Technology Feasibility",
          description:
            "Identify commercially viable software and AI opportunities, assess technical possibilities and establish whether a proposed solution can create meaningful value.",
          bullets: [
            "Technology opportunity identification",
            "Market research and competitive assessment",
            "Technical and commercial feasibility",
            "Product validation and business modelling",
          ],
        },
        {
          title: "Software Product & Platform Development",
          description:
            "Develop software products and digital platforms from initial concept to deployment and commercial launch.",
          bullets: [
            "Product strategy and requirements definition",
            "Software architecture and UX/UI design",
            "Web, mobile and platform development",
            "MVP development, testing and launch",
          ],
        },
        {
          title: "AI Application & Agent Development",
          description:
            "Design and develop AI-powered applications, intelligent workflows and task-oriented systems for defined commercial and operational requirements.",
          bullets: [
            "AI-powered products and applications",
            "AI assistants and task-specific agents",
            "Knowledge retrieval and decision-support systems",
            "Model integration, evaluation and deployment",
          ],
        },
        {
          title: "AI Augmentation of Existing Businesses",
          description:
            "Identify where AI can strengthen existing teams, workflows, customer interactions and business functions without requiring a complete operational redesign.",
          bullets: [
            "AI opportunity and workflow assessment",
            "Employee productivity and decision-support tools",
            "Customer service and sales augmentation",
            "Integration with existing business systems",
          ],
        },
        {
          title: "AI-Native Operations & Business Redesign",
          description:
            "Redesign business processes and operating structures around AI, automation and human oversight.",
          bullets: [
            "AI-first workflow and process architecture",
            "Intelligent automation and system orchestration",
            "Human-in-the-loop operating models",
            "AI implementation, monitoring and optimisation",
          ],
        },
        {
          title: "AI Disruption & Business Model Risk Assessment",
          description:
            "Evaluate how AI could weaken, replace or fundamentally alter existing products, services, revenue models and competitive advantages.",
          bullets: [
            "AI exposure and business model vulnerability assessment",
            "Emerging technology and competitor analysis",
            "Product and service substitution risk",
            "Strategic adaptation and transformation planning",
          ],
        },
        {
          title: "Data, Integration & Technology Infrastructure",
          description:
            "Develop the technical foundations required for reliable software products, automation and AI implementation.",
          bullets: [
            "Data architecture and integration planning",
            "APIs and enterprise systems integration",
            "Cloud and deployment architecture",
            "Data governance, security and access controls",
          ],
        },
        {
          title: "Technology Commercialisation & Market Entry",
          description:
            "Develop go-to-market strategies and commercial structures for software and AI products.",
          bullets: [
            "Product positioning and pricing strategy",
            "Subscription, licensing and revenue models",
            "Market entry and distribution development",
            "Strategic partnerships and customer acquisition",
          ],
        },
        {
          title: "Software & AI Business Transformation",
          description:
            "Help existing technology businesses improve performance, modernise products, introduce new capabilities or respond to changing market conditions.",
          bullets: [
            "Legacy product and platform modernisation",
            "AI feature integration and product transformation",
            "Business model restructuring and repositioning",
            "Revenue expansion, turnaround and revival",
          ],
        },
        {
          title: "Technology Operations & Product Management",
          description:
            "Undertake defined responsibilities for the ongoing development, operation and commercial performance of software products and technology businesses.",
          bullets: [
            "Product and development management",
            "Technology vendor and delivery oversight",
            "Software maintenance and improvement coordination",
            "Performance monitoring and ongoing optimisation",
          ],
        },
      ],
    },
    extraSections: {
      afterHero: [
        {
          heading: "How we can help",
          items: [
            {
              title: "Build Something New",
              description:
                "Develop new software products, AI-powered applications, digital platforms and technology businesses.\n\nWe help identify opportunities, validate concepts, architect products, coordinate development, establish business models and bring solutions to market.",
            },
            {
              title: "Make Your Existing Business AI-Enabled",
              description:
                "Introduce artificial intelligence into existing workflows, products, services and business functions to improve productivity, decision-making, customer experience and operational performance.\n\nWe assess where AI can deliver measurable value and implement solutions that work with your existing people, systems and processes.",
            },
            {
              title: "Build an AI-Native Business",
              description:
                "Go beyond adding AI features to existing operations.\n\nWe help businesses rethink how work is performed, decisions are made and services are delivered—designing operating models in which AI performs substantial parts of the workflow, supported by appropriate human supervision, controls and accountability.",
            },
            {
              title: "Prepare for AI Disruption",
              description:
                "Understand how artificial intelligence and emerging technologies could affect your products, customers, competitive position, revenue streams and business model.\n\nWe identify vulnerabilities, assess emerging alternatives and develop strategies to adapt, transform or create new opportunities before existing advantages lose their value.",
            },
          ],
        },
      ],
      afterCapabilities: [
        {
          eyebrow: "AI for Existing Businesses",
          heading: "AI should change what your business can do.",
          intro: [
            "Introducing AI is not simply a matter of installing a chatbot or automating a few repetitive tasks.",
            "The larger opportunity is to determine which business activities should remain human-led, which can be augmented by AI and which can be redesigned around intelligent systems.",
            "ByRoice approaches AI transformation at three levels.",
          ],
          numbered: true,
          items: [
            {
              title: "Augment",
              tagline: "Make existing people, processes and systems more capable.",
              description:
                "Introduce AI tools that assist employees, accelerate workflows, improve analysis and enhance customer experiences while retaining the underlying business structure.",
            },
            {
              title: "Automate & Redesign",
              tagline: "Change how the business operates.",
              description:
                "Identify processes that can be partially or substantially automated, integrate intelligent systems and redesign workflows, responsibilities and operating costs around the new capabilities.",
            },
            {
              title: "Reinvent",
              tagline: "Rethink the business model itself.",
              description:
                "Explore whether AI enables different products, services, delivery models, pricing structures or entirely new businesses.",
            },
          ],
          closing:
            "We help determine when incremental improvements are sufficient and when more fundamental transformation may be commercially justified.",
          ctaLabel: "Discuss AI Transformation",
        },
        {
          eyebrow: "Preparing for Technological Change",
          heading: "What happens when AI changes your industry?",
          intro: [
            "Artificial intelligence may create new opportunities for your business. It may also undermine the assumptions on which your current business model depends.",
            "Products that previously required specialist expertise may become easier to replicate. Services built around labour-intensive processes may face new competitors. Existing pricing models, customer relationships and distribution advantages may change.",
            "ByRoice helps businesses examine these risks before committing to a response.",
          ],
          items: [
            {
              title: "Where Could AI Replace Existing Value?",
              description:
                "Assess which products, services and business activities could become cheaper, easier to replicate or less relevant as AI capabilities improve.",
            },
            {
              title: "Where Could Competitors Gain an Advantage?",
              description:
                "Identify how existing competitors, new entrants or AI-native businesses could deliver similar or better outcomes through different operating models.",
            },
            {
              title: "Which Revenue Models Are Exposed?",
              description:
                "Examine whether current pricing, margins, customer relationships or distribution structures remain defensible as technology changes.",
            },
            {
              title: "What Should the Business Do Next?",
              description:
                "Develop practical responses ranging from AI augmentation and product modernisation to operational restructuring, new revenue models and the creation of alternative businesses.",
            },
          ],
          closing:
            "The objective is not to adopt AI everywhere. It is to understand where technology changes the economics of your business—and respond accordingly.",
          ctaLabel: "Assess Your AI Exposure",
        },
      ],
    },
    stages: {
      heading: "At any stage of your technology journey.",
      items: [
        {
          title: "Before a Product Exists",
          description:
            "You have a software or AI product idea, an identified market opportunity or a business problem that may be addressed through technology.\n\nWe can assess feasibility, develop the product concept and establish the business and technical architecture.",
        },
        {
          title: "During Product Development",
          description:
            "You have an approved concept, an early prototype or an unfinished product requiring development, technical coordination, testing or commercial preparation.",
        },
        {
          title: "Within an Existing Business",
          description:
            "You operate an established business and want to introduce AI, automate processes, improve existing systems or redesign operations.",
        },
        {
          title: "During Growth & Expansion",
          description:
            "You have an operating software or AI business seeking new products, markets, revenue streams, partnerships or commercial expansion.",
        },
        {
          title: "During Technological Disruption",
          description:
            "Your industry, competitive environment or business model is being affected by AI or other emerging technologies, and you need to assess the implications and determine a response.",
        },
        {
          title: "For Ongoing Management",
          description:
            "You require an external team to undertake defined product, technology development, operational or commercial management responsibilities.",
        },
      ],
    },
    engagements: {
      heading: "Ways to engage ByRoice",
      items: [
        {
          title: "A Defined Assignment",
          description:
            "Engage ByRoice for product feasibility, software development, AI opportunity assessment, technology strategy, business process automation or AI disruption analysis.",
        },
        {
          title: "An Embedded Team",
          description:
            "We work alongside your leadership, technology, product and operations teams, providing additional strategic, development, AI or execution capabilities.",
        },
        {
          title: "A Development Partnership",
          description:
            "We collaborate with entrepreneurs, businesses, investors and technology partners to develop software products, establish AI ventures or create new technology-enabled businesses.",
        },
        {
          title: "A Management Mandate",
          description:
            "Entrust ByRoice with agreed responsibilities for software product development, technology operations, AI implementation, business transformation or ongoing product management.",
        },
      ],
    },
    startingPoints: {
      heading: "You do not need to know what technology you need.",
      lead: "A ByRoice engagement can begin with:",
      items: [
        "An idea for a software product, AI application or digital platform",
        "A business process that is expensive, repetitive or difficult to scale",
        "An existing software product that could benefit from AI capabilities",
        "A company exploring how to become AI-enabled or AI-native",
        "A management team concerned about how AI could affect its industry",
        "A legacy software platform requiring modernisation or transformation",
        "A technology business seeking expansion, commercialisation or professional management",
        "An opportunity to develop an entirely new business model using AI",
      ],
      ctaLabel: "Tell Us What You Have",
    },
    cta: {
      eyebrow: "Software & AI",
      title: "What could technology make possible for your business?",
      description:
        "Whether you’re developing a new software product, introducing AI into existing operations, redesigning your business around intelligent systems or preparing for technological disruption, ByRoice can help assess the opportunity and develop a practical way forward.",
    },
  },
  {
    slug: "sports-events",
    name: "Sports, Media & Entertainment Solutions",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e",
    imageAlt: "Floodlit cricket stadium representing sports, media and entertainment",
    metaDescription:
      "Creating, transforming and commercialising sports, media, entertainment and experiential properties. ByRoice works with sports organisations, media companies, rights holders, brands, entrepreneurs and investors.",
    hero: {
      subtitle:
        "Creating, transforming and commercialising sports, media, entertainment and experiential properties.",
      paragraphs: [
        "ByRoice works with sports organisations, media companies, broadcasters, production houses, event organisers, rights holders, brands, entrepreneurs and investors to develop new properties, transform existing businesses and unlock commercial value.",
        "Our engagements span sports, media, entertainment, events, experiences, talent, intellectual property and commercial rights.",
        "We bring together research, creative development, commercial strategy, technology, intellectual property development and implementation capabilities through a coordinated, mandate-based approach.",
        "From developing an entirely new sporting competition or television format to transforming an existing league, commercialising a media property or reviving a dormant event, ByRoice supports the process from assessment to development, establishment and launch.",
      ],
    },
    focus: {
      heading: "Our Focus Areas",
      areas: [
        {
          title: "Sports",
          scope:
            "Development, transformation and commercialisation of sporting competitions, leagues, championships, tournaments, sporting formats and sports-related businesses.",
        },
        {
          title: "Media & Productions",
          scope:
            "Development of television and streaming properties, documentaries, factual programming, digital media platforms, publishing propositions and original content formats.",
        },
        {
          title: "Events & Experiences",
          scope:
            "Creation and commercial development of corporate events, exhibitions, conferences, festivals, public events, competitive experiences and destination-based experiences.",
        },
        {
          title: "Entertainment",
          scope:
            "Development of original entertainment properties, reality formats, game shows, interactive experiences and research-led support for film, television and digital productions.",
        },
        {
          title: "Talent & Representation",
          scope:
            "Development of commercial opportunities involving athletes, creators, entertainers, presenters, experts and other individuals associated with sports, media and entertainment properties.",
        },
        {
          title: "Intellectual Property & Licensing",
          scope:
            "Creation, development, commercialisation and licensing of original formats, concepts, brands, competition structures and other intellectual properties.",
        },
        {
          title: "Commercial Partnerships & Rights",
          scope:
            "Development and commercialisation of sponsorship, advertising, naming rights, broadcasting rights, licensing, merchandising and other commercial opportunities associated with sports, media and entertainment properties.",
        },
      ],
    },
    stages: {
      heading: "Create. Transform. Revive.",
      items: [
        {
          title: "Create",
          description:
            "Development of new sporting competitions, leagues, television formats, media platforms, entertainment properties, events, experiences and intellectual properties.",
        },
        {
          title: "Transform",
          description:
            "Transformation of existing properties through format redesign, commercial restructuring, audience development, technology integration, operational improvement and expansion.",
        },
        {
          title: "Revive",
          description:
            "Assessment and recovery of commercially recoverable value from dormant sporting properties, discontinued events, heritage media brands and entertainment formats.",
        },
      ],
      closing:
        "Every mandate begins with an audit to determine the opportunity, commercial viability, existing capabilities and appropriate course of action.",
    },
    extraSections: {
      afterFocus: [
        {
          eyebrow: "Sports",
          heading: "Sports",
          numbered: true,
          intro: [
            "ByRoice assists organisations in creating new sporting properties, transforming existing competitions and developing commercially sustainable sports businesses.",
            "Our approach considers the sport itself, its participants, audiences, competition structure, commercial model, infrastructure requirements and long-term development potential.",
          ],
          items: [
            {
              title: "Sports Property Development",
              description:
                "Creation and development of original sporting properties, including competitions, championships, tournaments, leagues and participation-based sporting programmes.",
              bulletsLabel: "Our engagements may encompass:",
              bullets: [
                "Sporting concept development",
                "Competition architecture",
                "Participant eligibility and classification",
                "Competition formats and structures",
                "Qualification and progression systems",
                "Geographic expansion models",
                "Institutional and franchise participation",
                "Commercial feasibility",
                "Audience development",
                "Implementation and launch",
              ],
              closing:
                "We work with organisations seeking to establish sporting properties at institutional, local, regional, national or international levels.",
            },
            {
              title: "Competition & Format Design",
              description:
                "Development and transformation of sporting rules, competition structures, scoring systems, tournament formats and participant progression mechanisms.\n\nWe evaluate how changes to competition design influence competitive balance, participant engagement, audience interest, scheduling, commercial viability and the integrity of the sport.\n\nOur approach is supported by research, structured evaluation and scenario analysis.",
            },
            {
              title: "League & Franchise Development",
              description:
                "Development of league-based and franchise-based sporting properties.\n\nOur capabilities include league architecture, franchise structures, team ownership models, participation requirements, geographic territories, competition calendars, commercial arrangements and revenue-sharing frameworks.\n\nWe assess the commercial interests of organisers, franchise owners, participants, sponsors, broadcasters and other stakeholders.",
            },
            {
              title: "Sports Commercialisation",
              description:
                "Development of commercially sustainable revenue models for sporting properties and organisations.",
              bulletsLabel: "Potential commercial opportunities include:",
              bullets: [
                "Sponsorship",
                "Advertising",
                "Naming rights",
                "Franchise rights",
                "Broadcasting and streaming rights",
                "Ticketing",
                "Participation fees",
                "Merchandising",
                "Licensing",
                "Hospitality",
                "Concessions",
                "Digital experiences",
                "Ancillary commercial activities",
              ],
              closing:
                "We evaluate revenue opportunities in relation to the nature, scale, audience and development stage of each sporting property.",
            },
            {
              title: "Sports Development & Participation",
              description:
                "Development of sporting programmes and competitive structures designed to expand participation and create progression opportunities.\n\nOur engagements may involve school and institutional competitions, grassroots sporting programmes, community participation, regional championships and structured pathways into higher levels of competition.",
            },
            {
              title: "Sports Property Transformation",
              description:
                "Assessment and transformation of existing sporting properties facing declining participation, audience disengagement, commercial underperformance, competitive imbalance or structural inefficiencies.\n\nOur capabilities include competition redesign, commercial restructuring, brand repositioning, technology integration, audience development and franchise model transformation.",
            },
            {
              title: "Sports Research & Innovation",
              description:
                "Research-led development of sporting frameworks, competition models and proposed improvements to existing sports.\n\nByRoice Research explores the relationship between competition design, participant behaviour, tactical decision-making, audience engagement and commercial outcomes.\n\nOur research includes the Bidirectional Scoring Framework, a proposed tactical scoring framework designed to restore competitive balance in limited-overs cricket through Attack Overs and negative scoring.",
              closing:
                "Research-led proposals may be developed into simulations, pilot programmes, experimental competitions or implementation mandates in collaboration with relevant sporting organisations.",
              link: { label: "Explore ByRoice Research", href: "/research/publications" },
            },
          ],
        },
        {
          eyebrow: "Media & Productions",
          heading: "Media & Productions",
          numbered: true,
          intro: [
            "ByRoice assists organisations in developing media businesses, original content properties, production concepts and commercially viable media formats.",
            "Our engagements range from the development of individual programmes and content properties to the establishment and transformation of media platforms and production businesses.",
          ],
          items: [
            {
              title: "Original Format Development",
              description:
                "Creation and development of original television, streaming and digital content formats.",
              bulletsLabel: "Our capabilities include:",
              bullets: [
                "Format conceptualisation",
                "Programme structure",
                "Episode architecture",
                "Season development",
                "Participant and audience mechanics",
                "Competition and elimination systems",
                "Format documentation",
                "Production feasibility",
                "Commercial positioning",
                "Adaptation and licensing strategies",
              ],
              closing:
                "We develop formats with consideration for production requirements, audience engagement, repeatability, regional adaptation and commercial potential.",
            },
            {
              title: "Television & Streaming Properties",
              description:
                "Development of original properties designed specifically for television, OTT and streaming platforms.",
              bulletsLabel: "Potential formats include:",
              bullets: [
                "Reality shows",
                "Game shows",
                "Talent competitions",
                "Business and workplace competitions",
                "Culinary competitions",
                "Fashion competitions",
                "Factual entertainment",
                "Interview programmes",
                "Documentary series",
                "Educational entertainment",
              ],
              closing:
                "Our engagements may involve concept development, format architecture, production planning, broadcaster and platform proposals, commercial development and launch coordination.",
            },
            {
              title: "Documentary & Non-Fiction Development",
              description:
                "Research, conceptualisation and development of documentary and factual programming across business, technology, industry, history, society, culture and other areas.\n\nOur capabilities include subject identification, research, narrative development, interview architecture, factual verification, production research and commercial positioning.\n\nWe also work with businesses and institutions seeking to communicate their history, capabilities, processes or contributions through research-led documentary content.",
            },
            {
              title: "Media Business & Platform Development",
              description:
                "Creation and development of media businesses and digital content platforms.\n\nOur engagements may encompass news platforms, digital publications, specialist media properties, storytelling platforms, educational media and audience-focused content businesses.\n\nWe assess editorial positioning, audience requirements, content architecture, technology infrastructure, commercial models, distribution channels and organisational requirements.",
            },
            {
              title: "Production Development & Coordination",
              description:
                "Development of production requirements and coordination of the specialist capabilities necessary to bring media and entertainment properties to completion.",
              bulletsLabel: "Our engagements may include:",
              bullets: [
                "Production planning",
                "Budget development",
                "Research and pre-production",
                "Specialist partner identification",
                "Production infrastructure coordination",
                "Talent requirements",
                "Commercial arrangements",
                "Production scheduling",
                "Delivery and launch coordination",
              ],
              closing:
                "Production responsibilities are defined according to the requirements of each mandate and may involve specialist production partners.",
            },
            {
              title: "Media Commercialisation",
              description:
                "Development of commercial models for media businesses, content properties and original productions.\n\nPotential revenue models include broadcaster commissioning, production fees, sponsorship, advertising, branded content, subscriptions, format licensing, syndication and digital distribution.\n\nWe evaluate the appropriate commercial structure based on ownership, audience, distribution, production requirements and long-term intellectual property value.",
            },
            {
              title: "Media Transformation",
              description:
                "Transformation of existing media businesses, publications and content properties through commercial repositioning, audience development, digital transformation, format redevelopment and new revenue models.\n\nOur engagements may include the transition of traditional media businesses into digital environments and the revival of dormant media brands or content properties.",
            },
          ],
        },
        {
          eyebrow: "Events & Experiences",
          heading: "Events & Experiences",
          numbered: true,
          intro: [
            "ByRoice works with organisations to create, develop, transform and commercialise events and experiential properties.",
            "Our approach extends beyond individual event execution to the development of repeatable, commercially viable event properties capable of building audiences, attracting partners and creating long-term value.",
          ],
          items: [
            {
              title: "Event Property Development",
              description:
                "Creation of original event concepts and recurring event properties across business, sports, entertainment, education, culture, lifestyle and tourism.\n\nOur capabilities include event conceptualisation, format development, audience identification, participant structures, commercial feasibility, brand development and implementation planning.",
            },
            {
              title: "Corporate Events & MICE",
              description:
                "Development and coordinated execution of corporate events, conferences, exhibitions, conventions, meetings, incentive programmes and institutional gatherings.\n\nEngagements may include concept development, event architecture, programme design, venue identification, partner coordination, technology integration, commercial planning and production coordination.",
            },
            {
              title: "Festivals & Public Events",
              description:
                "Development of cultural, culinary, lifestyle, entertainment, community and destination-based festivals and public events.\n\nWe evaluate opportunities to create distinctive experiences, develop recurring audiences, attract commercial partners and establish sustainable event properties.",
            },
            {
              title: "Competitive & Educational Experiences",
              description:
                "Development of structured competitive experiences across education, knowledge, skills, creativity and professional development.",
              bulletsLabel: "Potential properties include:",
              bullets: [
                "Quizzes",
                "Spelling bees",
                "Debates",
                "Innovation challenges",
                "Business competitions",
                "Skill-based competitions",
                "Institutional championships",
                "Educational entertainment formats",
              ],
              closing:
                "Our capabilities encompass competition design, participant progression, institutional engagement, commercial development and implementation.",
            },
            {
              title: "Venue & Destination Activation",
              description:
                "Development of sporting, entertainment and experiential programmes for stadiums, arenas, malls, hotels, resorts, public spaces, recreational facilities and other commercial assets.",
              bulletsLabel: "Our engagements may involve:",
              bullets: [
                "Venue programming",
                "Event calendars",
                "Recurring competitions",
                "Destination experiences",
                "Commercial partnerships",
                "Audience development",
                "Hospitality and concessions",
                "Ancillary revenue opportunities",
                "Year-round commercial utilisation",
              ],
              closing:
                "These engagements may draw upon ByRoice’s Real Estate and Tourism & Hospitality Solutions.",
            },
            {
              title: "Event Commercialisation",
              description:
                "Development of revenue models for events and experiential properties through sponsorship, ticketing, participation fees, exhibition space, hospitality, merchandising, concessions, licensing and media partnerships.",
            },
            {
              title: "Event Transformation & Revival",
              description:
                "Assessment and redevelopment of existing or dormant events, festivals, competitions and experiential properties.\n\nOur capabilities include concept redevelopment, commercial restructuring, audience repositioning, operational redesign, brand modernisation and coordinated relaunch.",
            },
          ],
        },
        {
          eyebrow: "Entertainment",
          heading: "Entertainment",
          numbered: true,
          intro: [
            "ByRoice assists organisations in developing original entertainment properties and strengthening the commercial, creative and factual foundations of entertainment productions.",
          ],
          items: [
            {
              title: "Entertainment Property Development",
              description:
                "Creation and development of original entertainment concepts across television, streaming, digital media, live experiences and interactive formats.\n\nOur engagements may involve format development, audience mechanics, participant engagement, narrative structures, commercial models and implementation planning.",
            },
            {
              title: "Reality & Game Show Development",
              description:
                "Development of structured entertainment formats built around competition, participation, challenges, performance and audience engagement.\n\nOur capabilities include programme architecture, contestant structures, scoring mechanisms, elimination systems, episode progression, season formats and commercial integration.\n\nFormats may be designed for regional, national or international adaptation.",
            },
            {
              title: "Script & Story Intelligence",
              description:
                "Research-led assessment of film, television and digital entertainment scripts to improve factual accuracy, historical consistency, technical authenticity and narrative credibility.\n\nByRoice works with writers, directors, producers and production houses to identify factual, contextual and logical inconsistencies before or during production.",
              bulletsLabel: "Our assessments may cover:",
              bullets: [
                "Factual accuracy",
                "Historical accuracy",
                "Scientific and technological accuracy",
                "Professional and occupational authenticity",
                "Business and financial accuracy",
                "Geographic and cultural accuracy",
                "Institutional and procedural accuracy",
                "Chronology and continuity",
                "Period-specific details",
                "Contemporary social and technological context",
                "Internal story logic",
              ],
              closing:
                "Where specialist expertise is required, assessments may involve relevant subject-matter professionals.",
            },
            {
              title: "Script Assessment & Accuracy Reports",
              description:
                "Our script and story assessment engagements may include a structured, scene-by-scene review identifying inaccuracies, inconsistencies, contextual issues and areas requiring further research.",
              bulletsLabel: "Deliverables may include:",
              bullets: [
                "Annotated script assessments",
                "Factual and historical verification reports",
                "Technical authenticity assessments",
                "Chronology and continuity observations",
                "Alternative factual references",
                "Recommendations for correction or adaptation",
                "Supporting research and source material",
              ],
              closing:
                "The objective is to strengthen the credibility of the production without unnecessarily restricting creative expression.\n\nCreative decisions remain with the writers, directors and production teams.",
            },
            {
              title: "Production Research & Authenticity Support",
              description:
                "Research and advisory support for productions involving specialised industries, historical periods, professional environments, institutions, technologies or unfamiliar cultural contexts.\n\nEngagements may involve background research, expert identification, contextual documentation and coordination of specialist inputs during development and production.",
            },
            {
              title: "Entertainment Commercialisation",
              description:
                "Development of commercial opportunities around entertainment properties, including sponsorship, branded integration, format licensing, distribution partnerships, merchandising, live adaptations and ancillary experiences.",
            },
          ],
        },
        {
          eyebrow: "Talent",
          heading: "Talent & Representation",
          intro: [
            "Individuals associated with sports, media and entertainment properties may possess commercial value beyond their primary professional activities.",
            "ByRoice assists organisations and individuals in identifying, developing and structuring appropriate commercial opportunities.",
          ],
          items: [
            {
              title: "Talent Commercial Development",
              description:
                "Assessment of an individual’s commercial positioning, audience, professional capabilities and potential brand or business opportunities.",
            },
            {
              title: "Representation & Partnerships",
              description:
                "Identification and development of appropriate relationships involving athletes, creators, entertainers, presenters, experts, brands, event organisers and media properties.",
            },
            {
              title: "Sponsorship & Endorsements",
              description:
                "Development and coordination of sponsorship, endorsement, ambassador and promotional opportunities aligned with the individual’s professional identity and commercial objectives.",
            },
            {
              title: "Talent-Led Properties",
              description:
                "Development of original content, events, experiences, programmes and business concepts built around an individual’s expertise, audience or public identity.",
            },
          ],
          closing:
            "Representation arrangements, exclusivity, rights, commercial terms and responsibilities are determined according to the requirements of each engagement.",
        },
        {
          eyebrow: "Intellectual Property",
          heading: "Intellectual Property & Licensing",
          intro: [
            "Intellectual property is central to the long-term commercial value of sports, media and entertainment businesses.",
            "A sporting competition, television format, recurring event or entertainment property may create value beyond its initial execution through replication, adaptation, licensing and commercial expansion.",
            "ByRoice assists organisations in identifying, developing, structuring and commercialising these opportunities.",
          ],
          items: [
            {
              title: "IP Creation & Development",
              description:
                "Development of original sporting formats, competition structures, entertainment concepts, programme formats, event properties and associated commercial systems.",
            },
            {
              title: "Format Architecture & Documentation",
              description:
                "Development of structured format documentation covering the defining characteristics, rules, processes, creative elements, production requirements and commercial structures of a property.",
            },
            {
              title: "Ownership & Rights Structuring",
              description:
                "Identification and structuring of ownership, usage, production, distribution, adaptation, licensing and commercial rights.\n\nLegal protection, registration and contractual documentation are coordinated through qualified intellectual property and legal professionals.",
            },
            {
              title: "Licensing & Replication",
              description:
                "Development of licensing and replication models enabling properties to be introduced across different territories, languages, institutions, platforms or operating partners.",
            },
            {
              title: "Regional & International Adaptation",
              description:
                "Assessment and development of appropriate adaptations for different cultural, geographic, commercial and audience environments while preserving the defining identity of the original property.",
            },
            {
              title: "IP Revival",
              description:
                "Assessment and redevelopment of dormant sporting properties, event brands, television formats, media brands and other entertainment-related intellectual assets.",
            },
          ],
        },
        {
          eyebrow: "Dosa Batter Strategy",
          heading: "Replication & Expansion",
          intro: [
            "Through the Dosa Batter Strategy, ByRoice evaluates how the underlying capabilities of a successful property can be used to create additional commercial opportunities.",
            "A sporting competition may be replicated across multiple cities. A television format may be adapted across different languages. A successful event may become a recurring international property. A production system may support multiple original content formats.",
            "We identify the transferable elements of each property and develop appropriate structures for replication, licensing, franchising, diversification and expansion.",
          ],
          items: [],
          link: { label: "Explore the Dosa Batter Strategy", href: "/research/frameworks" },
        },
        {
          eyebrow: "Commercial",
          heading: "Commercial Partnerships & Rights",
          intro: [
            "ByRoice assists rights holders, property owners, organisers and brands in developing commercial opportunities across sports, media, entertainment and events.",
            "Our engagements may involve the assessment, structuring, packaging and commercialisation of individual rights or comprehensive commercial inventories.",
          ],
          items: [
            {
              title: "Property & Rights Evaluation",
              description:
                "Assessment of a property’s audience, participation, visibility, commercial inventory, brand relevance, distribution potential and revenue opportunities.",
            },
            {
              title: "Sponsorship Development",
              description:
                "Development of sponsorship structures, commercial packages, partnership propositions, sponsor identification and negotiation support.",
            },
            {
              title: "Advertising & Brand Integration",
              description:
                "Development of advertising opportunities and appropriate brand integration across sporting properties, media productions, entertainment formats, events and digital platforms.",
            },
            {
              title: "Naming & Association Rights",
              description:
                "Development and commercialisation of naming rights, presenting partnerships, category partnerships, official supplier arrangements and other forms of commercial association.",
            },
            {
              title: "Broadcasting & Distribution Rights",
              description:
                "Development and structuring of commercial opportunities involving television, streaming, digital distribution, syndication and content licensing.",
            },
            {
              title: "Merchandising & Consumer Products",
              description:
                "Development of commercial opportunities involving branded merchandise, licensed products, memorabilia and associated consumer propositions.",
            },
            {
              title: "Ticketing, Hospitality & Experiences",
              description:
                "Development of ticketing structures, premium experiences, hospitality packages, participation models and other audience-related revenue opportunities.",
            },
            {
              title: "Commercial Representation",
              description:
                "Identification and engagement of potential sponsors, advertisers, broadcasters, licensees, distributors, production partners and strategic commercial collaborators.",
            },
          ],
          closing:
            "The ownership, exclusivity, valuation, usage and transfer of commercial rights are determined according to the relevant property and contractual arrangements.",
        },
        {
          eyebrow: "Private Capital",
          heading: "Private Capital & Investment Opportunities",
          intro: [
            "Sports, media and entertainment properties may represent investment opportunities beyond their immediate operating revenues.",
            "Through our Private Capital Solutions, ByRoice evaluates opportunities involving the creation, acquisition, transformation and consolidation of businesses and intellectual properties across these industries.",
          ],
          bulletsLabel: "Potential mandates include:",
          bullets: [
            "Investment origination",
            "Acquisition of existing sports and entertainment properties",
            "Acquisition and revival of dormant media brands",
            "Investment in sporting leagues and franchise structures",
            "Media and production business acquisitions",
            "Consolidation of fragmented event or entertainment businesses",
            "Commercial due diligence",
            "Post-acquisition transformation",
            "Intellectual property-led value creation",
          ],
          items: [],
          closing:
            "ByRoice undertakes client-mandated engagements and independently originated investment opportunities.",
          link: { label: "Explore Private Capital Solutions", href: "/solutions/capital" },
        },
        {
          eyebrow: "Technology",
          heading: "Technology & Digital Transformation",
          intro: [
            "Technology plays an increasingly important role in the development, management and commercialisation of sports, media and entertainment properties.",
            "Through our Software & AI Solutions, ByRoice develops technology capabilities supporting:",
          ],
          bullets: [
            "Competition and tournament management",
            "Participant registration",
            "Scoring and results systems",
            "League and franchise management",
            "Event management",
            "Ticketing and access control",
            "Audience engagement",
            "Content management",
            "Digital publishing",
            "Media platforms",
            "Sponsorship and commercial inventory management",
            "Customer and participant analytics",
            "AI-enabled research and workflow automation",
          ],
          items: [],
          closing:
            "Technology is developed around the requirements of the property, its participants, commercial partners and audiences.",
          link: { label: "Explore Software & AI Solutions", href: "/solutions/software-ai" },
        },
      ],
      afterStages: [
        {
          eyebrow: "Who We Work With",
          heading: "Who We Work With",
          items: [
            {
              title: "Sports Organisations",
              description:
                "Sports associations, governing bodies, clubs, leagues, franchise owners, institutions and competition organisers.",
            },
            {
              title: "Broadcasters & Streaming Platforms",
              description:
                "Television networks, OTT platforms, digital publishers and content commissioning organisations.",
            },
            {
              title: "Production Houses & Creative Professionals",
              description:
                "Film and television production houses, producers, directors, writers, researchers and content creators.",
            },
            {
              title: "Event & Experience Owners",
              description:
                "Event organisers, festival owners, institutions, corporate organisations and owners of recurring experiential properties.",
            },
            {
              title: "Brands & Commercial Partners",
              description:
                "Businesses seeking sponsorship, advertising, brand integration, experiential marketing and commercial partnerships.",
            },
            {
              title: "Talent & Rights Holders",
              description:
                "Athletes, creators, entertainers, intellectual property owners and organisations holding commercial or distribution rights.",
            },
            {
              title: "Property Owners & Destination Operators",
              description:
                "Owners and operators of stadiums, arenas, commercial properties, hospitality assets, tourism destinations and recreational facilities.",
            },
            {
              title: "Investors & Entrepreneurs",
              description:
                "Private equity firms, family offices, entrepreneurs and investors seeking to create, acquire, transform or commercialise sports, media and entertainment businesses.",
            },
          ],
        },
      ],
      afterEngagements: [
        {
          eyebrow: "Process",
          heading: "Our Approach",
          numbered: true,
          items: [
            {
              title: "Audit",
              description:
                "Assess the property, business, concept or opportunity.\n\nEvaluate its audience, commercial potential, intellectual property, existing capabilities, competition, production requirements and implementation feasibility.",
            },
            {
              title: "Architect",
              description:
                "Develop the property structure, creative or competition format, commercial model, rights framework, technology requirements, production plan and implementation roadmap.",
            },
            {
              title: "Build",
              description:
                "Coordinate the development of the required capabilities, including format documentation, brand development, technology, production infrastructure, commercial partnerships and implementation systems.",
            },
            {
              title: "Launch",
              description:
                "Coordinate property introduction, production, event execution, commercial activation, audience engagement and operational readiness.\n\nConclude the mandate through structured handover, agreed execution responsibilities, licensing arrangements or subsequent development and transformation engagements.",
            },
          ],
        },
        {
          eyebrow: "Our Work",
          heading: "Selected Work & Original Properties",
          intro: [
            "Our work spans original sporting properties, competition formats, educational experiences, media platforms and research-led sporting innovation.",
          ],
          items: [
            {
              title: "OarWar",
              tagline: "Sports | Original Sporting Property",
              description:
                "Development of an original competitive rowing property, with structured institutional participation, regional competitions and franchise-led expansion opportunities.",
            },
            {
              title: "Atheleto",
              tagline: "Sports | Competition Development",
              description:
                "Development of an alternative track and field competition approach, exploring new structures for participation, competition and audience engagement.",
            },
            {
              title: "Keekkoo",
              tagline: "Education & Entertainment | Competitive Experiences",
              description:
                "Development of educational competition properties involving knowledge, language, skills and structured participant engagement.",
            },
            {
              title: "Qatha",
              tagline: "Media & Entertainment | Digital Property",
              description: "Development of an original media and storytelling proposition.",
            },
            {
              title: "Zamachar",
              tagline: "Media | Digital Publishing",
              description: "Development of a digital news and media proposition.",
            },
            {
              title: "Bidirectional Scoring Framework",
              tagline: "Sports | Research & Innovation",
              description:
                "A proposed tactical scoring framework for limited-overs cricket, exploring the introduction of Attack Overs and negative scoring to restore the contest between bat and ball.",
            },
          ],
          link: { label: "Explore Our Work", href: "/our-work" },
        },
        {
          eyebrow: "Concepts",
          heading: "Original Formats & Development Concepts",
          intro: [
            "ByRoice’s original format development work includes concepts across workplace competition, culinary entertainment, fashion, documentaries and factual programming.",
          ],
          items: [
            {
              title: "The WorkPlace",
              description:
                "A competitive workplace reality format built around professional challenges, domain-specific assignments, team performance and longer-term project execution.",
            },
            {
              title: "Kerala Cookery",
              description:
                "A culinary competition format incorporating structured assessment and blind tasting.",
            },
            {
              title: "Fashion Reality",
              description:
                "A fashion competition concept focused on Indian wear, team-based challenges and creative development.",
            },
          ],
          closing:
            "These properties illustrate our approach to original format creation and are at different stages of conceptualisation and development.",
        },
        {
          eyebrow: "Across ByRoice",
          heading: "Integrated Solutions",
          items: [
            {
              title: "Private Capital Solutions",
              description:
                "Investment origination, acquisitions, consolidation and commercial transformation of sports, media and entertainment businesses.",
              href: "/solutions/capital",
            },
            {
              title: "Real Estate Solutions",
              description:
                "Venue activation, stadium programming, commercial asset development and experiential utilisation of physical infrastructure.",
              href: "/solutions/real-estate",
            },
            {
              title: "Software & AI Solutions",
              description:
                "Digital platforms, competition management systems, media technology, audience engagement and AI-enabled capabilities.",
              href: "/solutions/software-ai",
            },
            {
              title: "Market Entry & GCC Solutions",
              description:
                "India market entry, international property adaptation, licensing partnerships and establishment of production or technology capabilities.",
              href: "/solutions/gcc",
            },
            {
              title: "Food & Beverage Solutions",
              description:
                "Commercial development of hospitality, concessions, destination dining and food and beverage experiences associated with events and entertainment properties.",
            },
            {
              title: "Tourism & Hospitality Solutions",
              description:
                "Destination experiences, sporting tourism, festivals, hospitality partnerships and destination-based entertainment.",
            },
            {
              title: "ByRoice Research",
              description:
                "Original frameworks, sporting research, competition design, cultural assessments and research-led commercial innovation.",
              href: "/research/publications",
            },
          ],
        },
      ],
    },
    engagements: {
      heading: "Engagement Models",
      items: [
        {
          title: "Advisory & Assessment",
          description:
            "Independent assessments covering property feasibility, commercial potential, competition structures, audience opportunities, intellectual property and revenue models.",
        },
        {
          title: "Concept & Format Development",
          description:
            "Development of original sporting, media, entertainment and experiential concepts, including format documentation and implementation frameworks.",
        },
        {
          title: "Development & Launch",
          description:
            "Comprehensive or defined-scope mandates covering property development, commercial establishment, production coordination and launch.",
        },
        {
          title: "Production & Event Execution",
          description:
            "Defined-duration engagements involving the coordinated production or execution of media properties, events, competitions and entertainment experiences.",
        },
        {
          title: "Commercialisation & Representation",
          description:
            "Engagements covering sponsorship, licensing, commercial rights, partner identification, negotiation support and revenue development.",
        },
        {
          title: "Transformation & Revival",
          description:
            "Redevelopment, restructuring, repositioning and relaunch of existing or dormant properties and businesses.",
        },
        {
          title: "Research & Specialist Assignments",
          description:
            "Standalone research, script assessment, factual verification, technical authenticity, competition design and other specialist development mandates.",
        },
        {
          title: "Licensing & IP Partnerships",
          description:
            "Engagements involving licensed intellectual property, jointly developed properties, format adaptation and agreed commercial partnerships.",
        },
      ],
      closing:
        "Commercial arrangements may include project fees, development fees, production fees, retainers, licensing fees, royalties, performance-linked compensation, revenue participation or equity-based arrangements, where appropriate.\n\nOwnership, rights, responsibilities, commercial terms and deliverables are defined for each mandate.",
    },
    cta: {
      eyebrow: "Sports, Media & Entertainment Solutions",
      title: "Develop Your Next Property",
      description:
        "Whether creating a new sporting league, developing an original television format, commercialising an existing event, researching a film production or reviving a dormant media property, ByRoice can assist at any stage of the mandate.\n\nFrom independent assessment and original concept development to commercial establishment, production coordination and launch.",
      tagline: "Independent thinking. Relentless execution.",
      buttonLabel: "Contact Sports, Media & Entertainment Solutions",
      buttonHref: "/contact",
    },
  },
  {
    slug: "luxury-goods",
    name: "Luxury Goods",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    imageAlt: "Chronograph wristwatch representing luxury goods",
    metaDescription:
      "From original product concepts to distinctive brands and commercially viable businesses. ByRoice conceptualises, develops, launches and expands businesses in selected premium and luxury categories.",
    hero: {
      subtitle:
        "From original product concepts to distinctive brands and commercially viable businesses.",
      paragraphs: [
        "ByRoice works with entrepreneurs, established brands, designers, manufacturers and investors to conceptualise, develop, launch and expand businesses in selected premium and luxury product categories.",
        "We combine product strategy, design, research and development, manufacturing partnerships, brand development and commercial execution to create new products, strengthen existing brands and develop long-term business opportunities.",
      ],
    },
    focus: {
      heading: "Where we work",
      areas: [
        {
          title: "Watches & Timepieces",
          scope:
            "Mechanical, automatic, quartz and electronically powered timepieces, including unconventional displays, complications and collectible watch concepts.",
          approach:
            "We work on product conceptualisation, design, movement and component selection, engineering partnerships, prototyping, manufacturing coordination, brand positioning and commercialisation.",
        },
        {
          title: "Footwear & Leather Goods",
          scope:
            "Premium and luxury footwear, including formal shoes, casual footwear, specialist designs and selected leather accessories.",
          approach:
            "Our involvement includes product design, material and construction research, supplier development, manufacturing partnerships, brand establishment and market entry.",
        },
        {
          title: "Clothing & Apparel",
          scope:
            "Premium clothing, designer-led collections, limited-edition apparel and distinctive fashion brands.",
          approach:
            "From brand and collection conceptualisation to material sourcing, product development, manufacturing coordination, launch and expansion.",
        },
        {
          title: "Premium Appliances",
          scope:
            "Design-led domestic and personal appliances that combine engineering, functionality, distinctive aesthetics and premium positioning.",
          approach:
            "We work on product concepts, industrial design, technical feasibility, prototyping, manufacturing partnerships and commercial development.",
        },
        {
          title: "Mechanical Art & Collectible Objects",
          scope:
            "Kinetic sculptures, mechanical art, functional art objects, limited-edition collectibles and distinctive design-led products.",
          approach:
            "We develop concepts that combine artistic expression, engineering, craftsmanship and commercial viability, coordinating specialist designers, engineers, fabricators and manufacturing partners.",
        },
      ],
    },
    capabilities: {
      heading: "What we can do",
      items: [
        {
          title: "Opportunity Discovery & Market Assessment",
          description:
            "Identify opportunities within selected luxury product categories and evaluate their commercial potential.",
          bullets: [
            "Market research and category assessment",
            "Customer segments and competitive positioning",
            "Product opportunity identification",
            "Commercial feasibility and business modelling",
          ],
        },
        {
          title: "Product Conceptualisation & Design",
          description:
            "Develop original products that combine distinctive design, functional value, technical feasibility and brand identity.",
          bullets: [
            "Product concepts and design direction",
            "Industrial, mechanical and aesthetic design coordination",
            "Materials, finishes and construction methods",
            "Product differentiation and design specifications",
          ],
        },
        {
          title: "Research, Engineering & Prototyping",
          description:
            "Coordinate the technical development required to convert product concepts into working prototypes and production-ready designs.",
          bullets: [
            "Technical feasibility and engineering assessment",
            "Component, material and movement research",
            "Prototype development and testing",
            "Specialist engineering and fabrication partnerships",
          ],
        },
        {
          title: "Manufacturing & Supplier Development",
          description:
            "Establish production arrangements appropriate to the product’s quality, complexity, commercial positioning and intended volumes.",
          bullets: [
            "Manufacturer and supplier identification",
            "Component sourcing and production partnerships",
            "Manufacturing feasibility and cost assessment",
            "Quality specifications and production coordination",
          ],
        },
        {
          title: "Brand Strategy & Identity",
          description:
            "Develop the positioning, identity and commercial architecture of new or existing premium and luxury brands.",
          bullets: [
            "Brand positioning and architecture",
            "Naming, identity and visual direction",
            "Product portfolio and collection strategy",
            "Packaging and customer experience development",
          ],
        },
        {
          title: "Commercialisation & Market Entry",
          description:
            "Develop routes to market, pricing structures and commercial partnerships for luxury products and brands.",
          bullets: [
            "Pricing and business model development",
            "Direct-to-consumer and retail channel strategy",
            "Distribution and commercial partnerships",
            "Product launch and market entry planning",
          ],
        },
        {
          title: "Limited Editions & Collectible Development",
          description:
            "Develop distinctive products and collections intended for specialised audiences, collectors and premium markets.",
          bullets: [
            "Limited-edition product concepts",
            "Special materials, finishes and configurations",
            "Numbered editions and collection architecture",
            "Collector positioning and release strategy",
          ],
        },
        {
          title: "Brand Expansion & Transformation",
          description:
            "Help established luxury businesses develop new products, strengthen their market position or respond to changing commercial conditions.",
          bullets: [
            "Product and category expansion",
            "Brand repositioning and portfolio development",
            "Manufacturing and distribution restructuring",
            "Heritage brand revival and relaunch",
          ],
        },
        {
          title: "Business Establishment & Operations",
          description:
            "Coordinate the establishment of new luxury product businesses and undertake defined commercial or operational management responsibilities.",
          bullets: [
            "Business establishment and launch",
            "Product development and production management",
            "Vendor, supply chain and commercial oversight",
            "Performance improvement and ongoing management",
          ],
        },
      ],
    },
    extraSections: {
      afterFocus: [
        {
          heading: "How we can help",
          items: [
            {
              title: "Create a New Luxury Brand",
              description:
                "Develop a new premium or luxury product business, from opportunity identification and brand positioning to product development, manufacturing arrangements and market launch.\n\nWe help determine what the brand should offer, whom it should serve, how its products should be developed and how the business can operate commercially.",
            },
            {
              title: "Develop a Distinctive Product",
              description:
                "Turn an original product concept into a technically feasible, manufacturable and commercially positioned offering.\n\nOur involvement can include research, design, prototyping, specialist partnerships, production planning and launch preparation.",
            },
            {
              title: "Expand an Existing Brand",
              description:
                "Help an established brand introduce new products, enter additional markets, develop distribution channels or strengthen its commercial operations.\n\nWe can work alongside existing design, product and management teams or lead defined development assignments.",
            },
            {
              title: "Reposition or Revive a Brand",
              description:
                "Assess the potential of an underperforming, dormant or heritage brand and develop a strategy for renewed commercial relevance.\n\nThis may involve product redesign, portfolio restructuring, updated positioning, manufacturing partnerships, relaunch or ongoing management.",
            },
          ],
        },
      ],
      afterCapabilities: [
        {
          eyebrow: "From Concept to Product",
          heading: "A distinctive idea is only the beginning.",
          intro: [
            "Creating a luxury product requires more than an attractive design.",
            "Its materials, construction, engineering, finish, production quality, customer experience and commercial positioning must support the intended proposition.",
            "ByRoice can coordinate the development of a product through the activities required to establish its technical and commercial viability.",
          ],
          numbered: true,
          items: [
            {
              title: "Concept & Positioning",
              description:
                "Define the product’s purpose, intended customer, distinctive characteristics, commercial category and target price positioning.",
            },
            {
              title: "Design & Technical Development",
              description:
                "Translate the concept into detailed designs, technical specifications, component requirements and feasible construction methods.",
            },
            {
              title: "Prototyping & Validation",
              description:
                "Develop and evaluate prototypes, assess manufacturing constraints, refine specifications and determine production readiness.",
            },
            {
              title: "Manufacturing & Commercial Launch",
              description:
                "Establish suitable manufacturing arrangements, coordinate production preparation, develop brand and distribution systems, and prepare the product for market entry.",
            },
          ],
          ctaLabel: "Discuss Product Development",
        },
        {
          eyebrow: "Beyond the First Product",
          heading: "Develop the business behind the brand.",
          intro: [
            "A luxury business must be capable of delivering its intended product quality, customer experience and commercial proposition consistently.",
            "ByRoice works on the commercial and operational structures required to establish, operate, expand or transform selected luxury goods businesses.",
          ],
          items: [
            {
              title: "New Brand Establishment",
              description:
                "Develop the business model, product portfolio, manufacturing arrangements, brand identity and commercial infrastructure required for launch.",
            },
            {
              title: "Product & Collection Expansion",
              description:
                "Introduce additional models, collections, limited editions or adjacent product categories while maintaining a coherent brand proposition.",
            },
            {
              title: "Commercial & Distribution Development",
              description:
                "Establish suitable sales channels, retail partnerships, direct-to-consumer operations and customer relationship systems.",
            },
            {
              title: "Heritage Brand Revival",
              description:
                "Evaluate dormant or underperforming brands, identify commercially valuable intellectual property and develop appropriate product, positioning and relaunch strategies.",
            },
            {
              title: "Ongoing Business Management",
              description:
                "Undertake agreed responsibilities for product development, supplier coordination, commercial operations, brand expansion or broader business management.",
            },
          ],
        },
      ],
    },
    stages: {
      heading: "At any stage of product or business development.",
      items: [
        {
          title: "Before a Product Exists",
          description:
            "You have an idea for a watch, footwear collection, premium appliance, mechanical object or luxury brand that requires conceptualisation, feasibility and development.",
        },
        {
          title: "During Product Development",
          description:
            "You have designs, prototypes or an unfinished product requiring technical development, specialist partnerships, manufacturing coordination or commercial preparation.",
        },
        {
          title: "Before Market Launch",
          description:
            "You have a developed product or collection but require brand establishment, pricing, distribution, marketing or operational readiness.",
        },
        {
          title: "During Expansion",
          description:
            "You operate an existing premium or luxury brand and want to introduce new products, establish additional sales channels or enter new markets.",
        },
        {
          title: "During Transformation",
          description:
            "You have a brand, product portfolio or manufacturing capability that requires repositioning, restructuring, commercial improvement or revival.",
        },
        {
          title: "For Ongoing Management",
          description:
            "You want ByRoice to assume defined product development, commercial or operational management responsibilities.",
        },
      ],
    },
    engagements: {
      heading: "Ways to engage ByRoice",
      items: [
        {
          title: "A Defined Assignment",
          description:
            "Engage ByRoice for product conceptualisation, design coordination, technical feasibility, prototyping, manufacturing partnerships, brand development or commercialisation.",
        },
        {
          title: "An Embedded Team",
          description:
            "We work alongside your existing design, engineering, manufacturing, brand or management teams to provide additional capabilities for defined assignments.",
        },
        {
          title: "A Development Partnership",
          description:
            "We collaborate with entrepreneurs, designers, manufacturers, investors and brand owners to establish new luxury product businesses, develop collections or pursue joint commercial opportunities.",
        },
        {
          title: "A Management Mandate",
          description:
            "Entrust ByRoice with agreed responsibilities for product development, manufacturing coordination, commercial operations, brand expansion or ongoing business management.",
        },
      ],
    },
    startingPoints: {
      heading: "You may already have the starting point.",
      lead: "A ByRoice engagement can begin with:",
      items: [
        "An original watch or timepiece concept",
        "A distinctive footwear or clothing design with commercial potential",
        "An idea for a premium appliance or engineered luxury product",
        "A mechanical art concept or collectible object requiring development",
        "A designer seeking to establish a commercially viable brand",
        "A manufacturer with specialist capabilities but no independent consumer brand",
        "An existing luxury business seeking new products, distribution or expansion",
        "A dormant heritage brand or product with potential for revival",
      ],
      ctaLabel: "Tell Us What You Have",
    },
    cta: {
      eyebrow: "Luxury Goods",
      title: "What could we create together?",
      description:
        "Whether you’re developing an original product, establishing a new luxury brand, expanding an existing business or reviving a distinctive product or heritage brand, let’s explore how ByRoice can contribute.",
    },
  },
  {
    slug: "tourism",
    name: "Tourism",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    imageAlt: "Beach at sunrise representing tourism and destinations",
    metaDescription:
      "Develop destinations. Create experiences. Unlock tourism potential. ByRoice develops, activates, transforms and commercialises tourism destinations, attractions, experiences and businesses.",
    hero: {
      subtitle:
        "Develop destinations. Create experiences. Unlock tourism potential.",
      paragraphs: [
        "ByRoice works with tourism authorities, destination managers, investors, institutions and businesses to develop, activate, transform and commercialise tourism destinations, attractions, experiences and related businesses.",
        "We combine tourism research, destination strategy, business development, execution and management to identify opportunities, improve visitor experiences and develop commercially viable tourism projects.",
      ],
    },
    focus: {
      heading: "Where we work",
      areas: [
        {
          title: "Destination Development & Activation",
          scope:
            "Emerging and established tourism destinations, heritage locations, waterfronts, cultural destinations, tourism districts and underutilised visitor attractions.",
          approach:
            "We identify development opportunities, create visitor experiences, plan destination activation programmes and establish commercial partnerships to strengthen destination appeal and economic activity.",
        },
        {
          title: "Tourism Research & Advisory",
          scope:
            "Tourism authorities, destination managers, investors and visitor-facing organisations seeking research, feasibility studies, strategic assessments and practical recommendations.",
          approach:
            "Our work supports destination planning, tourism investment decisions, service improvement and the identification of commercial opportunities.",
        },
        {
          title: "Tourism Businesses & Attractions",
          scope:
            "Visitor attractions, tourism experiences, guided activities, cultural programmes, recreational facilities and other tourism-related businesses.",
          approach:
            "We develop new concepts, establish commercial models, coordinate execution, build operating systems and support expansion and management.",
        },
        {
          title: "Tourism Commercialisation & Management",
          scope:
            "Existing destinations, attractions and tourism businesses seeking improved visitor engagement, new revenue opportunities, stronger partnerships or professional management.",
          approach:
            "Our work includes commercial activation, revenue development, business transformation and ongoing operational responsibilities.",
        },
      ],
    },
    capabilities: {
      heading: "What we can do",
      items: [
        {
          title: "Destination Research & Opportunity Discovery",
          description:
            "Identify tourism opportunities and assess the development potential of destinations, attractions and tourism assets.",
          bullets: [
            "Tourism market and destination research",
            "Visitor demand and market assessment",
            "Tourism asset and infrastructure evaluation",
            "Opportunity identification and feasibility",
          ],
        },
        {
          title: "Destination Strategy & Development Planning",
          description:
            "Develop practical strategies for creating, expanding, repositioning and improving tourism destinations.",
          bullets: [
            "Destination positioning and development strategy",
            "Attraction and visitor experience planning",
            "Commercial and infrastructure development priorities",
            "Development roadmaps and implementation planning",
          ],
        },
        {
          title: "Destination Activation & Programming",
          description:
            "Create programmes and experiences that encourage visitation, improve engagement and generate commercial activity.",
          bullets: [
            "Destination activation concepts and strategies",
            "Cultural, recreational and experiential programming",
            "Seasonal and recurring event development",
            "Local business and institutional partnerships",
          ],
        },
        {
          title: "Tourism Research & Assessments",
          description:
            "Provide structured research and advisory services for tourism authorities, destination managers, investors and operators.",
          bullets: [
            "Destination and tourism potential assessments",
            "Visitor experience and service readiness reviews",
            "Tourism risk and operational assessments",
            "Multilingual communication and service audits",
          ],
        },
        {
          title: "Tourism Experience & Attraction Development",
          description:
            "Conceptualise and establish attractions, activities and experiences suited to destination characteristics and visitor demand.",
          bullets: [
            "Tourism attraction and experience conceptualisation",
            "Cultural, educational and recreational experiences",
            "Tourism circuits and itinerary development",
            "Experience pricing and operating models",
          ],
        },
        {
          title: "Tourism Business Establishment",
          description:
            "Develop new visitor-facing businesses and commercial projects from concept to launch.",
          bullets: [
            "Tourism business conceptualisation",
            "Business models and financial planning",
            "Operator, supplier and partner development",
            "Establishment and launch coordination",
          ],
        },
        {
          title: "Commercialisation & Revenue Development",
          description:
            "Identify and develop revenue opportunities for tourism destinations, attractions and businesses.",
          bullets: [
            "Commercial partnerships and concession opportunities",
            "Visitor spending and ancillary revenue development",
            "Sponsorship and commercial activation",
            "Distribution, sales and market access development",
          ],
        },
        {
          title: "Destination Marketing & Visitor Development",
          description:
            "Develop strategies to improve destination awareness, attract relevant visitors and strengthen engagement.",
          bullets: [
            "Destination and attraction positioning",
            "Tourism marketing and promotional strategy",
            "Visitor acquisition and engagement",
            "Campaigns and promotional partnerships",
          ],
        },
        {
          title: "Tourism Transformation & Revival",
          description:
            "Improve the relevance, utilisation and commercial performance of existing tourism destinations, attractions and businesses.",
          bullets: [
            "Destination repositioning and transformation",
            "Underperforming attraction improvement",
            "Tourism business restructuring and turnaround",
            "Dormant tourism asset and business revival",
          ],
        },
        {
          title: "Tourism Operations & Management",
          description:
            "Undertake defined commercial and operational responsibilities for tourism businesses, attractions and destination programmes.",
          bullets: [
            "Tourism business and attraction management",
            "Commercial and operational performance oversight",
            "Vendor, operator and partnership management",
            "Programme execution, reporting and improvement",
          ],
        },
      ],
    },
    extraSections: {
      afterFocus: [
        {
          heading: "How we can help",
          items: [
            {
              title: "Develop a New Destination",
              description:
                "Assess the potential of an emerging tourism location and develop the concepts, visitor experiences, commercial models and partnerships required to establish it as a viable destination.\n\nWe can work from initial research and feasibility through development planning, execution coordination and commercial activation.",
            },
            {
              title: "Activate an Existing Destination",
              description:
                "Help destinations develop new reasons for visitors to arrive, engage, spend and return.\n\nWe create attractions, activities, recurring programmes, events and commercial partnerships that improve the utilisation of existing tourism assets and infrastructure.",
            },
            {
              title: "Assess Tourism Opportunities & Readiness",
              description:
                "Conduct research and structured assessments to help tourism authorities, investors and operators understand destination capabilities, visitor requirements, operational limitations and opportunities for improvement.\n\nOur assessments support better-informed planning, investment and management decisions.",
            },
            {
              title: "Create & Expand Tourism Businesses",
              description:
                "Develop new attractions, experiences, tourism products and visitor-facing businesses, or help existing operators expand, introduce new services and improve commercial performance.",
            },
            {
              title: "Transform & Revive Tourism Assets",
              description:
                "Identify alternative uses and new commercial opportunities for underperforming attractions, dormant tourism businesses, neglected infrastructure and destinations requiring repositioning.\n\nWe develop strategies for restoration, transformation, relaunch and renewed commercial use.",
            },
          ],
        },
        {
          eyebrow: "Research, Intelligence & Advisory",
          heading: "Better tourism decisions begin with better assessments.",
          intro: [
            "Effective tourism development requires an understanding of visitor demand, destination capabilities, commercial opportunities and operational challenges.",
            "ByRoice undertakes tourism research and structured assessments to support planning, investment, development and service improvement.",
          ],
          items: [
            {
              title: "Destination & Tourism Potential Assessment",
              description:
                "Evaluate the commercial and tourism potential of destinations, attractions, properties and emerging tourism locations.\n\nOur work identifies existing strengths, development constraints, market opportunities and areas requiring improvement.",
            },
            {
              title: "Visitor Experience & Service Readiness",
              description:
                "Assess how effectively destinations, attractions and tourism organisations serve visitors, including accessibility, information availability, communication, service delivery and operational preparedness.",
            },
            {
              title: "Tourism Risk & Operational Assessment",
              description:
                "Examine risks and operational considerations associated with tourism destinations, attractions, activities and visitor experiences.\n\nAssessments can support visitor awareness, operational planning and the identification of appropriate improvement measures.",
            },
            {
              title: "Multilingual Service Readiness",
              description:
                "Evaluate how effectively airports, hotels, attractions and other visitor-facing organisations communicate with visitors across different languages.\n\nOur work considers routine service interactions, important visitor information and communication during critical situations.",
            },
            {
              title: "Tourism Market & Commercial Research",
              description:
                "Study visitor demand, market conditions, competing destinations, commercial opportunities and tourism business models to inform development and investment decisions.",
            },
          ],
          ctaLabel: "Discuss a Tourism Assessment",
        },
      ],
      afterCapabilities: [
        {
          eyebrow: "From Potential to Commercial Activity",
          heading: "A destination needs more than visitors.",
          intro: [
            "A destination’s long-term success depends on the experiences it offers, the quality of its services and the opportunities it creates for visitors, businesses and local communities.",
            "ByRoice helps destinations develop their existing strengths into meaningful visitor experiences and sustainable commercial opportunities.",
          ],
          numbered: true,
          items: [
            {
              title: "Identify the Opportunity",
              description:
                "Understand the destination’s existing assets, visitor demand, infrastructure, market position and development possibilities.",
            },
            {
              title: "Develop the Experiences",
              description:
                "Create attractions, activities, tourism circuits, cultural programmes and other visitor experiences appropriate to the destination.",
            },
            {
              title: "Activate the Destination",
              description:
                "Develop recurring events, seasonal programmes, visitor activities and partnerships that encourage visitation and engagement.",
            },
            {
              title: "Build the Commercial Ecosystem",
              description:
                "Create opportunities for tourism operators, local enterprises, hospitality businesses, retailers, activity providers and other commercial participants.",
            },
            {
              title: "Improve & Expand",
              description:
                "Evaluate performance, identify further opportunities and develop programmes that support continued improvement and commercial growth.",
            },
          ],
          ctaLabel: "Discuss Destination Development",
        },
      ],
    },
    stages: {
      heading: "At any stage of destination or tourism business development.",
      items: [
        {
          title: "Before Development",
          description:
            "You have a location, attraction, property, cultural asset or tourism opportunity that requires research, feasibility and development planning.",
        },
        {
          title: "During Development",
          description:
            "You have a tourism project or destination initiative that needs experience development, commercial partnerships, execution coordination or operational preparation.",
        },
        {
          title: "During Operations",
          description:
            "You manage an existing destination, attraction or tourism business and want to improve visitor engagement, service quality, revenue or commercial performance.",
        },
        {
          title: "During Expansion",
          description:
            "You want to introduce new attractions, expand visitor experiences, develop additional revenue streams or replicate a tourism business across locations.",
        },
        {
          title: "During Transformation",
          description:
            "You have an underperforming destination, neglected attraction, dormant tourism asset or existing business requiring repositioning, activation or revival.",
        },
        {
          title: "For Research & Assessment",
          description:
            "You need an external assessment of tourism opportunities, destination readiness, visitor experiences, operational risks or multilingual service capabilities.",
        },
      ],
    },
    engagements: {
      heading: "Ways to engage ByRoice",
      items: [
        {
          title: "A Defined Assignment",
          description:
            "Engage ByRoice for tourism research, feasibility, destination strategy, experience development, tourism assessments, commercial planning or a specific project requirement.",
        },
        {
          title: "An Embedded Team",
          description:
            "We work alongside tourism authorities, destination managers, operators and existing project teams, providing additional research, strategy, commercial or execution capabilities.",
        },
        {
          title: "A Development Partnership",
          description:
            "We collaborate with institutions, investors, tourism businesses and specialist partners to develop attractions, tourism ventures, commercial projects and destination programmes.",
        },
        {
          title: "A Management Mandate",
          description:
            "Entrust ByRoice with agreed responsibilities for tourism businesses, attractions, commercial operations, destination activation programmes or ongoing project management.",
        },
      ],
    },
    startingPoints: {
      heading: "You may already have the destination. Or the opportunity.",
      lead: "A ByRoice engagement can begin with:",
      items: [
        "A tourism destination seeking new attractions and visitor experiences",
        "A district or local authority exploring tourism development opportunities",
        "An underutilised waterfront, heritage location or cultural asset",
        "An existing destination seeking stronger visitor engagement and commercial activity",
        "A tourism business or attraction requiring expansion, transformation or management",
        "An airport, hotel or attraction seeking a multilingual service readiness audit",
        "A tourism operator requiring research, feasibility or operational assessment",
        "An investor interested in establishing a tourism attraction or experience business",
        "A dormant tourism property, attraction or commercial opportunity worth reviving",
      ],
      ctaLabel: "Tell Us What You Have",
    },
    cta: {
      eyebrow: "Tourism",
      title: "What could your destination become?",
      description:
        "Whether you’re developing a destination, creating a tourism experience, activating an existing attraction, assessing tourism opportunities or establishing a tourism business, let’s discuss how ByRoice can contribute.",
    },
  },
];

export function getSectorPage(slug: string): SectorPage | undefined {
  return SECTOR_PAGES.find((sector) => sector.slug === slug);
}
