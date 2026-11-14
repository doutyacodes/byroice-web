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
  approach: string;
}

export interface SectorCapability {
  title: string;
  description: string;
  bullets: string[];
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
  items: SectorFeatureItem[];
  /** Number the cards when they describe a progression. */
  numbered?: boolean;
  closing?: string;
  /** Label of a button after the cards; it opens the enquiry section. */
  ctaLabel?: string;
}

export interface SectorPage {
  slug: string;
  name: string;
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
  };
  focus: {
    heading: string;
    areas: SectorFocusArea[];
  };
  capabilities: {
    heading: string;
    items: SectorCapability[];
  };
  stages: {
    heading: string;
    intro?: string;
    items: SectorStage[];
  };
  engagements: {
    heading: string;
    items: SectorEngagement[];
  };
  startingPoints: {
    heading: string;
    lead: string;
    items: string[];
    ctaLabel: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
  };
}

export const SECTOR_PAGES: SectorPage[] = [
  {
    slug: "real-estate-hospitality",
    name: "Real Estate & Hospitality",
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
    name: "Food & Beverage",
    metaDescription:
      "From concept and product development to scalable businesses and ongoing management. ByRoice works with entrepreneurs, restaurant owners, investors and F&B businesses.",
    hero: {
      subtitle:
        "From concept and product development to scalable businesses and ongoing management.",
      paragraphs: [
        "ByRoice works with entrepreneurs, restaurant owners, investors and food and beverage businesses to identify opportunities, develop new concepts, establish operations and build commercially viable businesses.",
        "Our focus includes restaurants, quick-service restaurants (QSRs), food chains, beverages and packaged food products.",
      ],
    },
    focus: {
      heading: "Where we work",
      areas: [
        {
          title: "Restaurants & Dining Businesses",
          scope:
            "Independent restaurants, cafés, casual dining establishments, specialty dining concepts and existing restaurant businesses.",
          approach:
            "We work on concept development, market positioning, feasibility, establishment, launch, operational improvement, expansion and management.",
        },
        {
          title: "QSRs & Scalable Food Chains",
          scope:
            "Quick-service restaurants, fast-casual concepts, takeaway formats, delivery-oriented businesses and multi-outlet food brands.",
          approach:
            "We develop repeatable business models, standardised operating systems, supply chains and franchise-ready formats designed for sustainable expansion.",
        },
        {
          title: "Beverages & Packaged Food",
          scope:
            "Non-alcoholic beverages, specialty drinks, packaged food products and emerging F&B brands.",
          approach:
            "We identify market opportunities and product niches, develop concepts, coordinate product development and manufacturing, and establish supply chains and distribution channels.",
        },
      ],
    },
    capabilities: {
      heading: "What we can do",
      items: [
        {
          title: "Opportunity Discovery & Feasibility",
          description:
            "Identify underserved markets, emerging consumption trends and commercially viable opportunities across food service and packaged products.",
          bullets: [
            "Market research and opportunity identification",
            "Customer, competitor and demand assessment",
            "Location studies and commercial feasibility",
            "Business models, financial projections and unit economics",
          ],
        },
        {
          title: "Conceptualisation & Business Architecture",
          description:
            "Develop differentiated F&B concepts and the commercial structures needed to establish and operate them.",
          bullets: [
            "Restaurant, QSR and beverage conceptualisation",
            "Business models and revenue strategies",
            "Customer positioning and brand architecture",
            "Organisational structures and operating models",
          ],
        },
        {
          title: "Food, Beverage & Menu Development",
          description:
            "Develop products and menus that balance customer appeal, differentiation, operational practicality and commercial viability.",
          bullets: [
            "Menu conceptualisation and product strategy",
            "Beverage concepts and product development",
            "Recipe standardisation and product specifications",
            "Packaging, pricing and product positioning",
          ],
        },
        {
          title: "Restaurant & QSR Establishment",
          description:
            "Coordinate the resources, specialists and activities required to establish and launch new food service businesses.",
          bullets: [
            "Location selection and establishment planning",
            "Kitchen layouts, interiors and equipment coordination",
            "Supplier development, recruitment and training",
            "Operational readiness, testing and launch",
          ],
        },
        {
          title: "Scalable & Franchise-Ready Systems",
          description:
            "Develop repeatable operating models that support expansion beyond a single successful outlet.",
          bullets: [
            "Standard operating procedures and workflows",
            "Recipe, quality and service standardisation",
            "Central kitchen and supply chain models",
            "Franchise architecture, training and operating systems",
          ],
        },
        {
          title: "Manufacturing & Supply Chain Development",
          description:
            "Establish sourcing, production and fulfilment arrangements for restaurants, food chains and packaged products.",
          bullets: [
            "Ingredient and supplier sourcing",
            "Contract manufacturing and production partnerships",
            "Packaging and procurement development",
            "Inventory, logistics and supply chain planning",
          ],
        },
        {
          title: "Distribution & Commercialisation",
          description:
            "Develop market entry strategies, sales channels and commercial partnerships for F&B products and businesses.",
          bullets: [
            "Retail and HoReCa distribution development",
            "Distributor and channel partner identification",
            "Pricing, sales and go-to-market strategy",
            "Institutional, online and direct-to-consumer channels",
          ],
        },
        {
          title: "Brand Development & Marketing",
          description:
            "Build distinctive F&B brands and develop strategies to attract, acquire and retain customers.",
          bullets: [
            "Brand identity and market positioning",
            "Packaging and customer experience development",
            "Launch campaigns and marketing strategy",
            "Customer acquisition and retention",
          ],
        },
        {
          title: "Expansion & Business Transformation",
          description:
            "Help existing F&B businesses improve performance, enter new markets, establish additional outlets or restructure operations.",
          bullets: [
            "Multi-outlet and geographic expansion",
            "Franchise development and rollout planning",
            "Revenue improvement and cost optimisation",
            "Restaurant repositioning, turnaround and revival",
          ],
        },
        {
          title: "Operations & Business Management",
          description:
            "Undertake defined commercial and operational responsibilities for restaurants, food chains and F&B businesses.",
          bullets: [
            "Full or partial business management",
            "Procurement, vendor and workforce oversight",
            "Sales, revenue and operational performance management",
            "Quality systems, reporting and continuous improvement",
          ],
        },
      ],
    },
    stages: {
      heading: "At any stage of the business lifecycle.",
      intro:
        "ByRoice can work with you before a concept exists, during development, after launch or when an established F&B business needs to improve or expand.",
      items: [
        {
          title: "Before the Business Exists",
          description:
            "You have an idea, investment opportunity, market insight or ambition to establish a restaurant, QSR, beverage brand or packaged food business.\n\nWe can help identify the opportunity, assess feasibility, develop the concept and design the business model.",
        },
        {
          title: "During Development",
          description:
            "You have an approved concept or a business under establishment that requires product development, supplier partnerships, operational systems, recruitment or launch coordination.",
        },
        {
          title: "During Operations",
          description:
            "You have an operating restaurant, food chain or beverage business seeking better revenue, stronger systems, improved supply chains or professional management.",
        },
        {
          title: "During Expansion",
          description:
            "You want to establish additional outlets, develop a franchise model, introduce new products or expand into new geographic markets and distribution channels.",
        },
        {
          title: "During Transformation",
          description:
            "You have an underperforming restaurant, struggling F&B brand or business requiring repositioning, operational restructuring, turnaround or revival.",
        },
      ],
    },
    engagements: {
      heading: "Ways to engage ByRoice",
      items: [
        {
          title: "A Defined Assignment",
          description:
            "Engage ByRoice for feasibility, concept development, menu or product development, restaurant establishment, supply chain design, franchising or a specific commercial requirement.",
        },
        {
          title: "An Embedded Team",
          description:
            "We work alongside your founders, management, culinary, product development or operations teams to provide additional strategic, creative, commercial or execution capabilities.",
        },
        {
          title: "A Development Partnership",
          description:
            "We collaborate with entrepreneurs, investors, businesses and specialist partners to establish new restaurants, develop food chains, launch beverage brands or create scalable F&B ventures.",
        },
        {
          title: "A Management Mandate",
          description:
            "Entrust ByRoice with defined business functions or broader operational responsibilities, including commercial management, performance improvement, expansion and ongoing business operations.",
        },
      ],
    },
    startingPoints: {
      heading: "You may already have the ingredients.",
      lead: "A ByRoice engagement can begin with:",
      items: [
        "An idea for a new restaurant, café or QSR",
        "A successful restaurant concept that could become a chain",
        "An existing restaurant requiring better systems or professional management",
        "A food concept that needs to be developed into a franchise-ready business",
        "An opportunity for a differentiated beverage or packaged food product",
        "A recipe, product formulation or manufacturing capability seeking commercial application",
        "An F&B brand requiring new supply chains, distribution channels or market access",
        "An underperforming restaurant or food business that needs repositioning or revival",
      ],
      ctaLabel: "Tell Us What You Have",
    },
    cta: {
      eyebrow: "Food & Beverage",
      title: "What could we create or grow together?",
      description:
        "Whether you’re developing a restaurant, building a scalable QSR chain, introducing a beverage brand or transforming an existing F&B business, let’s discuss how ByRoice can help.",
    },
  },
  {
    slug: "software-ai",
    name: "Software & AI",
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
    name: "Sports & Events",
    metaDescription:
      "From original concepts to competitions, events and commercially sustainable properties. ByRoice conceptualises, develops, organises and manages sports competitions and events.",
    hero: {
      subtitle:
        "From original concepts to competitions, events and commercially sustainable properties.",
      paragraphs: [
        "ByRoice works with businesses, institutions, sports organisations, sponsors and investors to conceptualise, develop, organise and manage sports competitions and events.",
        "Our capabilities extend from event planning and execution to original format development, sponsorship, commercial rights, league architecture and ongoing property management.",
      ],
    },
    focus: {
      heading: "Where we work",
      areas: [
        {
          title: "Sports Competitions & Leagues",
          scope:
            "School and college competitions, amateur and professional tournaments, city and regional championships, multi-location competitions and franchise-based sports leagues.",
          approach:
            "We develop competition concepts, formats, participation models, organisational structures, commercial strategies and execution plans.",
        },
        {
          title: "Corporate & Institutional Events",
          scope:
            "Corporate events, institutional programmes, competitions, conventions, exhibitions, award programmes and organised public events.",
          approach:
            "From conceptualisation and planning to production coordination, participant management, sponsorship and execution.",
        },
        {
          title: "Original Sports & Event Properties",
          scope:
            "Original competitions, proprietary event formats, recurring championships, participatory events and commercially exploitable sports properties.",
          approach:
            "We develop the underlying intellectual property, operating model, brand, commercial rights, partnerships and expansion strategy.",
        },
      ],
    },
    capabilities: {
      heading: "What we can do",
      items: [
        {
          title: "Opportunity Discovery & Conceptualisation",
          description:
            "Identify opportunities for new competitions, sporting properties, recurring events and commercially viable event businesses.",
          bullets: [
            "Sports and event opportunity identification",
            "Original competition and event concepts",
            "Audience, participant and market assessment",
            "Commercial feasibility and business modelling",
          ],
        },
        {
          title: "Competition & Event Architecture",
          description:
            "Develop the formats, structures and operating models required to establish and deliver organised events and competitions.",
          bullets: [
            "Competition formats, rules and participation models",
            "Tournament, championship and league structures",
            "Event programming and scheduling",
            "Operational planning and governance frameworks",
          ],
        },
        {
          title: "Sports Property & League Development",
          description:
            "Create and develop sports properties with the potential for recurring participation, audience development and commercial growth.",
          bullets: [
            "Sports property conceptualisation and establishment",
            "School, college, city and regional competition networks",
            "Franchise and team participation models",
            "League development and expansion planning",
          ],
        },
        {
          title: "Event Planning & Execution",
          description:
            "Coordinate the resources, suppliers, personnel and operational requirements necessary to deliver events and competitions.",
          bullets: [
            "Event planning, budgeting and scheduling",
            "Venue, infrastructure and production coordination",
            "Vendor, workforce and participant management",
            "Event-day operations and execution oversight",
          ],
        },
        {
          title: "Sponsorship & Commercial Partnerships",
          description:
            "Develop commercial partnerships that support event delivery, audience development and long-term property value.",
          bullets: [
            "Sponsorship strategy and package development",
            "Title, presenting and category sponsorships",
            "Brand partnerships and commercial activations",
            "Sponsor acquisition and relationship management",
          ],
        },
        {
          title: "Media, Broadcasting & Content Rights",
          description:
            "Develop and commercialise the media opportunities associated with sporting competitions and events.",
          bullets: [
            "Broadcast and streaming rights development",
            "Media production and distribution partnerships",
            "Digital content and audience engagement strategies",
            "Highlights, short-form content and rights packaging",
          ],
        },
        {
          title: "Ticketing, Participation & Revenue Development",
          description:
            "Develop commercial models and revenue opportunities across event participation, attendance and related activities.",
          bullets: [
            "Registration and participation models",
            "Ticketing and access strategies",
            "Merchandise, licensing and ancillary revenue",
            "Commercial pricing and revenue optimisation",
          ],
        },
        {
          title: "Brand, Marketing & Audience Development",
          description:
            "Build event identities, attract participants and audiences, and establish recognition for recurring properties.",
          bullets: [
            "Event and sports property branding",
            "Marketing and promotional campaigns",
            "Community, school and institutional outreach",
            "Audience development and engagement",
          ],
        },
        {
          title: "Expansion, Franchising & Licensing",
          description:
            "Develop successful event and competition concepts into repeatable formats capable of expanding across locations and markets.",
          bullets: [
            "Multi-city and multi-region expansion",
            "Standardised event operating systems",
            "Franchise, licensing and local delivery models",
            "Strategic partnerships and territory development",
          ],
        },
        {
          title: "Event & Sports Property Management",
          description:
            "Undertake ongoing commercial and operational responsibility for individual events, event portfolios, competitions and sports properties.",
          bullets: [
            "Full or partial event and property management",
            "Competition calendars and annual operations",
            "Sponsorship, revenue and rights management",
            "Performance monitoring and continuous improvement",
          ],
        },
      ],
    },
    stages: {
      heading: "At any stage of an event or sports property’s development.",
      items: [
        {
          title: "At Concept Stage",
          description:
            "You have an idea for a competition, sporting property, corporate event or recurring programme that needs feasibility, format development and commercial planning.",
        },
        {
          title: "Before an Event",
          description:
            "You have an approved event or competition that requires detailed planning, partners, sponsorship, production coordination and execution.",
        },
        {
          title: "For an Existing Event",
          description:
            "You organise an established event or tournament and want to improve participation, sponsorship, audience reach, operations or commercial performance.",
        },
        {
          title: "During Expansion",
          description:
            "You want to develop a successful competition into a regional, national or franchise-based property, or replicate an event format across multiple locations.",
        },
        {
          title: "For Ongoing Management",
          description:
            "You want ByRoice to assume defined responsibility for a recurring event, competition, league or event portfolio.",
        },
      ],
    },
    engagements: {
      heading: "Ways to engage ByRoice",
      items: [
        {
          title: "A Defined Assignment",
          description:
            "Engage ByRoice for event conceptualisation, competition design, feasibility, sponsorship development, event execution, commercial rights or a specific project requirement.",
        },
        {
          title: "An Embedded Team",
          description:
            "We work alongside your internal event, marketing, sports or operations teams to provide additional strategic, commercial, creative or execution capabilities.",
        },
        {
          title: "A Development Partnership",
          description:
            "We collaborate with sports organisations, institutions, investors, sponsors and other partners to establish competitions, develop original event properties or create new sports businesses.",
        },
        {
          title: "A Management Mandate",
          description:
            "Entrust ByRoice with defined commercial or operational responsibilities for events, competitions, leagues or recurring sports properties.",
        },
      ],
    },
    startingPoints: {
      heading: "You may already have the starting point.",
      lead: "A ByRoice engagement can begin with:",
      items: [
        "An idea for a new sport, competition or recurring event",
        "A school or college competition seeking professional organisation or expansion",
        "A corporate event requiring conceptualisation and execution",
        "An existing tournament seeking stronger sponsorship or commercial performance",
        "A sports property with the potential to develop into a regional or national league",
        "An original event format requiring standardisation, licensing or expansion",
        "An institution or organisation seeking an external event development and management team",
        "A sponsor or investor interested in developing a new sports or event property",
      ],
      ctaLabel: "Tell Us What You Have",
    },
    cta: {
      eyebrow: "Sports & Events",
      title: "What could we create or grow together?",
      description:
        "Whether you’re developing a new competition, organising an event, expanding a sports property or seeking ongoing management, let’s discuss how ByRoice can contribute.",
    },
  },
  {
    slug: "luxury-goods",
    name: "Luxury Goods",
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
