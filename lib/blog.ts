/**
 * ByRoice blog: news, achievements, launches and insights.
 *
 * Posts are plain data, newest first. A post with `featured: true` also appears
 * in the hero carousel on /blog. NOTE: the copy below is starter content — replace
 * it with the real announcements and articles before publishing.
 */

export type BlogCategory = "Achievement" | "Announcement" | "Launch" | "Insight" | "Milestone";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Achievement",
  "Milestone",
  "Launch",
  "Announcement",
  "Insight",
];

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  /** One or two lines shown on cards and over the hero image. */
  excerpt: string;
  category: BlogCategory;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  /** Shown in the hero carousel. */
  featured?: boolean;
  tags: string[];
  body: BlogBlock[];
}

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "gcc-solutions-launch",
    title: "Introducing GCC Solutions for Global Capability Centres in India",
    excerpt:
      "A dedicated practice supporting Global Capability Centres from city selection and workspace establishment to cultural integration.",
    category: "Launch",
    date: "2026-11-24",
    readMinutes: 5,
    image: u("1486406146926-c627a92ad1ab"),
    imageAlt: "Glass office towers representing Global Capability Centres in India",
    featured: true,
    tags: ["GCC", "Solutions", "India"],
    body: [
      {
        type: "p",
        text: "India has become the natural home for Global Capability Centres. Choosing where to build, how to establish the workspace and how to integrate a new centre into the parent organisation are decisions that shape the next decade of a centre's performance.",
      },
      { type: "h2", text: "Why a dedicated practice" },
      {
        type: "p",
        text: "ByRoice GCC Solutions brings real estate, capital, technology and organisational capability into a single engagement, so that a centre is not assembled from disconnected advisers.",
      },
      {
        type: "list",
        items: [
          "Location strategy across Bengaluru, Coimbatore, Chennai, Kochi and Thiruvananthapuram",
          "Workspace identification, fit-out planning and commercial structuring",
          "Cultural integration and organisational alignment with the parent entity",
          "Technology and operating-model enablement from day one",
        ],
      },
      {
        type: "quote",
        text: "A capability centre succeeds when its location, workspace and culture are designed together, not in sequence.",
        cite: "ByRoice",
      },
      { type: "h2", text: "What comes next" },
      {
        type: "p",
        text: "The practice is open for engagements now. Organisations evaluating a first centre, or expanding an existing one, can begin with a confidential conversation.",
      },
    ],
  },
  {
    slug: "zamachar-map-based-news",
    title: "Zamachar: News, Told Through the Map",
    excerpt:
      "A map-based news platform that lets readers discover local and global stories by place, language and country.",
    category: "Launch",
    date: "2026-11-10",
    readMinutes: 4,
    image: u("1451187580459-43490279c0fa"),
    imageAlt: "Illuminated globe with connected network lines representing map-based news",
    featured: true,
    tags: ["Zamachar", "Media", "Independent Mandate"],
    body: [
      {
        type: "p",
        text: "Most news is organised by publisher or by topic. Zamachar organises it by place. Readers open a map, pick a country or zoom into a region, and see what is happening there.",
      },
      { type: "h2", text: "Built around geography" },
      {
        type: "list",
        items: [
          "Map and satellite views with country and world modes",
          "Filters, top stories and latest updates by location",
          "Multiple languages so local stories stay local",
        ],
      },
      {
        type: "p",
        text: "Zamachar is an independently originated ByRoice venture, developed from concept and brand identity through to the live platform.",
      },
    ],
  },
  {
    slug: "assetmap-and-opsmap",
    title: "AssetMap and OpsMap: Two Live Dashboards for Asset-Heavy Businesses",
    excerpt:
      "Map-based platforms that put physical assets and field operations on a single, always-current view.",
    category: "Launch",
    date: "2026-10-28",
    readMinutes: 4,
    image: u("1551288049-bebda4e38f71"),
    imageAlt: "Analytics dashboard on a screen representing live operational mapping",
    featured: true,
    tags: ["AssetMap", "OpsMap", "Software & AI"],
    body: [
      {
        type: "p",
        text: "Spreadsheets describe assets; maps show them. AssetMap tracks physical assets and their condition in real time, while OpsMap shows where staff and operational issues are at any given moment.",
      },
      { type: "h2", text: "One picture instead of many files" },
      {
        type: "p",
        text: "Both products are designed for real estate, logistics, manufacturing and field-service teams that currently reconcile location and status across separate tools.",
      },
      {
        type: "list",
        items: [
          "Live asset and issue locations on a single map",
          "Condition, status and ownership at a glance",
          "Built to sit alongside existing operating systems",
        ],
      },
    ],
  },
  {
    slug: "heritage-brands-completed",
    title: "Heritage Brand Mandates Completed Across Audio, Coffee and Engineering",
    excerpt:
      "Three client mandates to revive and reposition heritage brands have been completed this year.",
    category: "Achievement",
    date: "2026-10-12",
    readMinutes: 6,
    image: u("1497366216548-37526070297c"),
    imageAlt: "Refined modern interior representing heritage brand repositioning",
    featured: true,
    tags: ["Client Mandates", "Brand Revival"],
    body: [
      {
        type: "p",
        text: "Heritage brands carry trust that new brands spend years building. The work is to protect that trust while making the brand relevant to a new generation of customers and a new commercial model.",
      },
      { type: "h2", text: "What the mandates covered" },
      {
        type: "list",
        items: [
          "Brand architecture and positioning",
          "Commercial model and channel strategy",
          "Operating readiness for relaunch",
        ],
      },
      {
        type: "p",
        text: "Client identities remain confidential. The full list of completed engagements is available on the Client Mandates page.",
      },
    ],
  },
  {
    slug: "scaling-a-venture-studio",
    title: "What We Learned Originating Ventures Across Industries",
    excerpt:
      "Lessons from building independent ventures in software, media and education alongside client work.",
    category: "Insight",
    date: "2026-09-30",
    readMinutes: 7,
    image: u("1454165804606-c3d57bc86b40"),
    imageAlt: "Desk with planning documents representing venture origination",
    tags: ["Strategy", "Ventures"],
    body: [
      {
        type: "p",
        text: "Running both a client practice and an independent portfolio forces a useful discipline: every method we recommend has to survive contact with our own balance sheet.",
      },
      { type: "h2", text: "Three lessons" },
      {
        type: "list",
        items: [
          "Define the commercial model before the product.",
          "Brand identity is an operating decision, not a finishing touch.",
          "Distribution is designed in the first month, not the last.",
        ],
      },
      {
        type: "quote",
        text: "The quickest way to learn whether advice works is to follow it yourself.",
      },
    ],
  },
  {
    slug: "ai-energy-management-system",
    title: "Inside Our AI-Enabled Energy Management Engagement",
    excerpt:
      "An ongoing mandate applying monitoring and automation to reduce energy cost across a multi-site portfolio.",
    category: "Milestone",
    date: "2026-09-15",
    readMinutes: 5,
    image: u("1558494949-ef010cbdcc31"),
    imageAlt: "Data infrastructure representing an AI-enabled energy management system",
    tags: ["AI", "Energy", "Client Mandates"],
    body: [
      {
        type: "p",
        text: "Energy is one of the largest controllable costs in a real estate or industrial portfolio, and one of the least visible. Our ongoing mandate connects metering, analytics and automated control into a single system.",
      },
      { type: "h2", text: "Where the system is today" },
      {
        type: "list",
        items: [
          "Consumption monitored at asset level",
          "Anomaly detection flagging waste early",
          "Automated schedules replacing manual overrides",
        ],
      },
      {
        type: "p",
        text: "The engagement is ongoing; we will share results once the measurement period is complete.",
      },
    ],
  },
  {
    slug: "real-estate-solutions-asset-intelligence",
    title: "From Acquisition to Exit: A Lifecycle View of Real Estate",
    excerpt:
      "Why we treat acquisition, operation, monetisation and exit as a single connected plan.",
    category: "Insight",
    date: "2026-08-20",
    readMinutes: 6,
    image: u("1477959858617-67f85cf4f1df"),
    imageAlt: "City skyline representing the real estate asset lifecycle",
    tags: ["Real Estate", "Strategy"],
    body: [
      {
        type: "p",
        text: "Real estate decisions are often made in isolation: a purchase, then a lease, then a sale. Treating them as one lifecycle changes what you buy, how you operate it and when you exit.",
      },
      { type: "h2", text: "The four stages" },
      {
        type: "list",
        items: [
          "Acquire with the exit in mind",
          "Operate with data, not estimates",
          "Monetise underused space",
          "Exit on your timetable, not the market's",
        ],
      },
    ],
  },
  {
    slug: "new-office-whitefield",
    title: "ByRoice Announces Its Whitefield, Bengaluru Base",
    excerpt:
      "Our registered office in Whitefield is now the home of the ByRoice team and client conversations.",
    category: "Announcement",
    date: "2026-07-08",
    readMinutes: 3,
    image: u("1512917774080-9991f1c4c750"),
    imageAlt: "Residential community buildings in a modern Indian city",
    tags: ["Company", "Bengaluru"],
    body: [
      {
        type: "p",
        text: "ByRoice, the trading name of Doutya Private Limited, operates from Whitefield, Bengaluru. Clients and partners are welcome to arrange a visit through the Contact page.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getFeaturedPosts() {
  return BLOG_POSTS.filter((post) => post.featured);
}

/** Related posts: same category first, then the most recent others. */
export function getRelatedPosts(slug: string, limit = 3) {
  const current = getBlogPost(slug);
  const others = BLOG_POSTS.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current?.category);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, limit);
}

/** Fixed locale and zone so server and client render identical text. */
export function formatBlogDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
