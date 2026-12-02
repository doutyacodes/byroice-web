import type { ExpandListItem } from "@/components/gcc/ExpandList";

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const SERVICES_HERO = {
  eyebrow: "ByRoice · Services",
  title: "We build what comes next.",
  subtitle: "From the first idea to the full management of a business, asset or project.",
  image: unsplash("photo-1572380614654-6c7e70e097c3"),
  imageAlt: "Panoramic urban architectural skyline representing commercial venture creation",
  actions: [
    { label: "Discuss a Project", href: "#cta", variant: "primary" as const },
    { label: "Explore Our Capabilities", href: "#what-we-do", variant: "secondary" as const },
  ],
};

export const SERVICES_OVERVIEW = [
  "ByRoice brings together strategy, development, execution and management to create new opportunities, transform existing businesses and unlock commercial value.",
  "Whether you have an established internal team, need additional capabilities or require an independent unit, ByRoice can work alongside your organisation or operate as your external strategy, innovation, R&D and business development team.",
  "We bring together capabilities normally divided among strategy firms, research teams, design studios, product laboratories, engineering partners and venture builders. Where required, we also develop strategic partnerships, joint ventures and consortiums to pursue larger commercial opportunities.",
  "The team changes with the mission. We can complement your existing teams, lead specific assignments or take responsibility for an entire mandate—from conceptualisation and feasibility to development, execution, launch and ongoing management.",
];

export const SERVICES_TRACKS = [
  {
    id: "create",
    title: "Create something that does not yet exist.",
    description:
      "Develop a new business, product, service, technology, brand, commercial asset or project from concept to launch.\n\nYou don’t need to arrive with a fully formed idea. We can begin with an opportunity, problem, capability, asset or ambition—and determine what should be developed and how to make it commercially viable.",
    href: "/services/create",
    ctaLabel: "Explore Create",
  },
  {
    id: "transform",
    title: "Take an existing business further.",
    description:
      "Help an established business or asset improve performance, enter new markets, develop new revenue streams, expand operations or adopt a different commercial model.\n\nWe can work alongside existing teams, lead specific transformation initiatives or undertake broader commercial and operational management responsibilities.",
    href: "/services/transform",
    ctaLabel: "Explore Transform",
  },
  {
    id: "revive",
    title: "Bring something valuable back.",
    description:
      "Investigate, reposition and revive dormant businesses, heritage brands, discontinued products, neglected assets, stalled projects or intellectual property.\n\nWe identify what remains commercially valuable and develop a viable path to restoration, relaunch or renewed commercial use—including execution and management where required.",
    href: "/services/revive",
    ctaLabel: "Explore Revive",
  },
  {
    id: "manage",
    title: "Manage businesses and commercial assets.",
    description:
      "Undertake defined strategic and operational management mandates for businesses, portfolio companies, commercial real estate, Global Capability Centres and designated organisational functions.\n\nWe combine commercial discipline, technology, research and specialist expertise to improve performance and support long-term value creation.",
    href: "/services/manage",
    ctaLabel: "Explore Manage",
  },
];

export const SERVICES_TICKER = [
  "Audit",
  "Advisory",
  "Create",
  "Transform",
  "Revive",
  "Manage",
  "Strategy",
  "R&D & Prototyping",
  "Venture Architecture",
];

export const SERVICES_PILLARS: ExpandListItem[] = [
  {
    title: "Opportunity Discovery & Feasibility",
    description:
      "We identify opportunities, assess commercial potential and determine what is worth developing, improving or transforming.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Opportunity identification and market research",
      "Asset, business and product assessment",
      "Technical, commercial and financial feasibility",
      "Concept validation and risk assessment",
    ],
  },
  {
    title: "Strategy & Business Architecture",
    description:
      "We develop the strategies, business models and operating structures needed to establish, expand or transform businesses.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Business models, strategy and financial planning",
      "Organisational and operational architecture",
      "Product, brand and market positioning",
      "Growth, expansion and transformation strategies",
    ],
  },
  {
    title: "Design, R&D & Development",
    description:
      "We turn ideas and opportunities into tangible products, services, systems and commercially viable solutions.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Product, service and experience design",
      "Research, engineering and prototyping",
      "Software, AI and technology development",
      "Brand identity, packaging and product development",
    ],
  },
  {
    title: "Business & Project Establishment",
    description:
      "We coordinate the resources, specialists and execution required to turn approved concepts into operating businesses and commercial projects.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Business establishment and launch",
      "Project development and execution coordination",
      "Partner, vendor and consortium development",
      "Team building and operational readiness",
    ],
  },
  {
    title: "Commercialisation & Transformation",
    description:
      "We develop new revenue opportunities, expand existing businesses and improve the commercial performance of businesses and assets.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Market entry, sales and distribution development",
      "Revenue generation and business expansion",
      "Asset commercialisation and repositioning",
      "Business restructuring, turnaround and revival",
    ],
  },
  {
    title: "Operations & Business Management",
    description:
      "We undertake defined management responsibilities, working alongside existing teams or managing agreed business functions and operations.",
    bulletsLabel: "Our capabilities include:",
    bullets: [
      "Full or partial business management",
      "Commercial and asset management",
      "Operational systems, procurement and vendor oversight",
      "Performance improvement and ongoing management",
    ],
  },
];

export const SERVICES_SECTORS = [
  {
    title: "Real Estate & Hospitality",
    scope:
      "Commercial properties, shopping malls, hotels, resorts and underutilised assets.",
    approach:
      "From feasibility and project development to leasing, tenanting, commercial repositioning, asset transformation and ongoing management.",
    cta: "Explore Real Estate & Hospitality",
    slug: "real-estate-hospitality",
  },
  {
    title: "Food & Beverage",
    scope:
      "Restaurants, cafés, quick-service restaurants (QSRs), scalable food chains, beverages and packaged food businesses.",
    approach:
      "From opportunity discovery and restaurant establishment to franchise-ready operating systems, product development, supply chains, distribution and business management.",
    cta: "Explore Food & Beverage",
    slug: "food-beverage",
  },
  {
    title: "Software & AI",
    scope:
      "Software products, digital platforms, artificial intelligence applications and business automation.",
    approach:
      "From product conceptualisation and technical feasibility to software development, MVPs, market entry, commercialisation and expansion.",
    cta: "Explore Software & AI",
    slug: "software-ai",
  },
  {
    title: "Sports & Events",
    scope:
      "Sports properties, competitions, tournaments, corporate events and organised event businesses.",
    approach:
      "From concept development and event planning to execution, sponsorship development, commercial rights, licensing and property management.",
    cta: "Explore Sports & Events",
    slug: "sports-events",
  },
  {
    title: "Luxury Goods",
    scope:
      "Selected premium and luxury product categories, including watches, footwear, clothing, premium appliances, mechanical art and collectible objects.",
    approach:
      "From product conceptualisation and design to prototyping, manufacturing partnerships, brand development, launch and commercialisation.",
    cta: "Explore Luxury Goods",
    slug: "luxury-goods",
  },
  {
    title: "Tourism",
    scope:
      "Tourism destinations, attractions, visitor experiences and tourism businesses.",
    approach:
      "From destination research and development to activation, visitor experience design, tourism assessments, commercialisation, transformation and ongoing management.",
    cta: "Explore Tourism",
    slug: "tourism",
  },
];

export const SERVICES_WAYS = [
  {
    title: "A Defined Assignment",
    description:
      "Engage ByRoice for a specific requirement—from research, feasibility and strategy to product development, project execution, commercialisation or business transformation.",
  },
  {
    title: "An Embedded Team",
    description:
      "ByRoice works alongside your existing teams or operates as an external unit, providing strategic, technical, creative or operational capabilities for a defined period.",
  },
  {
    title: "A Development Partnership",
    description:
      "We work with entrepreneurs, businesses, investors and institutions to create ventures, develop commercial projects, establish joint ventures or assemble strategic consortiums.",
  },
  {
    title: "A Management Mandate",
    description:
      "Entrust ByRoice with defined business functions, commercial assets or entire operations, including performance improvement, transformation and ongoing management.",
  },
];

export const SERVICES_STARTING_POINTS = {
  eyebrow: "Starting Points",
  heading: "You do not need to begin with an idea.",
  intro:
    "ByRoice works with entrepreneurs, established businesses, corporations, family offices, institutions and asset owners. Whether you’re starting something new, developing an existing opportunity or seeking to improve a business, we can help determine the way forward.",
  lead: "A ByRoice engagement can begin with:",
  items: [
    "A problem worth solving or an opportunity worth exploring",
    "An ambition without a defined route",
    "An existing business seeking growth, transformation or professional management",
    "An underutilised property, commercial asset or infrastructure",
    "A technology, manufacturing capability or intellectual property with untapped potential",
    "Capital, expertise, distribution or market access that could support a new venture",
    "A dormant business, stalled project, heritage brand or product worth reviving",
  ],
};

export const SERVICES_CONTACT = {
  label: "From Concept to Commercial Success",
  heading: "What can we accomplish together?",
  description:
    "Whether you’re starting something new, developing an opportunity, transforming an existing business or seeking professional management, tell us what you’re working with. We’ll explore how ByRoice can help.",
  button: { label: "Discuss a Project", href: "/company#contact" },
};
