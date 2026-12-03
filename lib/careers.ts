const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export interface CareerPathway {
  number: string;
  title: string;
  paragraphs: string[];
  bulletsLabel?: string;
  bullets?: string[];
  closing?: string;
  link?: { label: string; href: string };
}

export const CAREERS_HERO = {
  title: "Careers",
  subtitle: "Independent thinkers. Relentless builders.",
  image: unsplash("photo-1521737604893-d14cc237f11d"),
  imageAlt: "Multidisciplinary builders collaborating in an architectural studio workspace",
  actions: [
    { label: "Explore Pathways", href: "#pathways", variant: "primary" as const },
    { label: "Introduce Yourself", href: "#expressions-of-interest", variant: "secondary" as const },
  ],
};

export const CAREERS_INTRO = {
  leadStatement:
    "We look for people who are curious beyond their disciplines, ambitious beyond their designations and willing to take responsibility beyond their assigned tasks.",
  subStatement: "At ByRoice, a career need not follow a predetermined path.",
  eyebrow: "Working at ByRoice",
  heading: "Beyond Industry Boundaries",
  paragraphs: [
    "Our work brings together commercial intelligence, investment opportunities, research, strategy, technology and operational execution.",
    "You could find yourself evaluating an acquisition, developing a new product, restructuring a business, reviving a heritage brand, repositioning a commercial property or exploring an unconventional application of artificial intelligence.",
    "We encourage our people to develop expertise within their disciplines while remaining curious about others.",
    "We value the ability to recognise connections, challenge assumptions and apply knowledge in environments where it may not have been applied before.",
  ],
};

export const CAREERS_PATHWAYS = {
  eyebrow: "Career Pathways",
  heading: "Choose How You Want to Contribute",
  items: [
    {
      number: "01",
      title: "Join ByRoice",
      paragraphs: [
        "Become part of our core multidisciplinary team, working across client mandates and independently originated opportunities.",
      ],
      bulletsLabel: "Areas of engagement include:",
      bullets: [
        "Investment research and commercial intelligence",
        "Mergers, acquisitions and deal origination",
        "Business strategy and transformation",
        "Real estate and asset management",
        "Software and artificial intelligence",
        "Global Capability Centres",
        "Product and brand development",
        "Research and analytical methodologies",
        "Business development and operational execution",
      ],
    },
    {
      number: "02",
      title: "Join a Business",
      paragraphs: [
        "Work within a business, venture or commercial asset that ByRoice is creating, transforming, reviving or managing.",
        "These opportunities may involve independently originated ventures, portfolio businesses or client organisations.",
        "Potential roles span operations, technology, sales, finance, marketing, product development and industry-specific functions.",
      ],
      link: { label: "Explore Our Businesses", href: "/business" },
    },
    {
      number: "03",
      title: "Lead a Business",
      paragraphs: [
        "Take responsibility for developing, transforming, managing or scaling a business.",
        "We welcome experienced executives, entrepreneurs and industry professionals capable of assuming commercial and operational leadership.",
      ],
      bulletsLabel: "Potential opportunities include:",
      bullets: [
        "Chief Executive Officer or Business Head",
        "Entrepreneur-in-Residence",
        "Operating Partner",
        "Turnaround and Transformation Lead",
        "Venture or Portfolio Company Leadership",
        "Country, Market or Business Vertical Lead",
      ],
      closing:
        "Depending on the opportunity, leadership arrangements may include remuneration, performance-linked incentives and equity participation.",
      link: { label: "View Leadership Roles", href: "/careers/lead" },
    },
    {
      number: "04",
      title: "Collaborate as a Specialist",
      paragraphs: [
        "Contribute your expertise to specific mandates without necessarily joining ByRoice in a full-time capacity.",
        "We welcome independent professionals, researchers, consultants, technical specialists, experienced industry practitioners and retired executives.",
        "Engagements may be project-based, fractional, advisory or mandate-specific.",
      ],
    },
    {
      number: "05",
      title: "Internships & Live Projects",
      paragraphs: [
        "Explore commercial challenges beyond the classroom.",
        "We welcome students and recent graduates from diverse academic disciplines who demonstrate intellectual curiosity, analytical ability and personal initiative.",
        "Opportunities may involve investment research, commercial assessments, strategy development, technology, original research and practical execution.",
        "We also welcome collaborations with universities, business schools, engineering institutions and research organisations.",
      ],
    },
  ] satisfies CareerPathway[],
};

export const CAREERS_VALUES = {
  eyebrow: "What We Value",
  heading: "Character. Intellect. Ownership.",
  intro:
    "We look beyond academic credentials, previous employers and conventional professional designations.",
  listLabel: "We value:",
  items: [
    "Intellectual curiosity",
    "Independent judgement",
    "Analytical reasoning",
    "Cross-industry thinking",
    "Integrity and discretion",
    "Resourcefulness and adaptability",
    "Commercial awareness",
    "Personal accountability",
    "Relentless determination",
  ],
  closing:
    "We appreciate people who can challenge an idea without losing sight of its ambition, recognise when they are wrong and pursue solutions without waiting for every answer.",
};

export const CAREERS_CULTURE = {
  eyebrow: "Our Work Culture",
  heading: "Contribution Over Designation",
  paragraphs: [
    "We operate through focused teams, specialist expertise and collaborative working relationships.",
    "We value meaningful contribution over hierarchy, initiative over bureaucracy and outcomes over appearances.",
    "Our people are encouraged to think independently, communicate openly, respect confidentiality and take ownership of their responsibilities.",
    "Not every contribution requires public recognition. We value individuals who are equally comfortable leading from the front or working behind the scenes.",
  ],
};

export const CAREERS_INTEREST = {
  eyebrow: "Expressions of Interest",
  heading: "Your Next Role May Not Have a Title Yet.",
  paragraphs: [
    "We welcome conversations with exceptional individuals, even when a specific position is not advertised.",
    "Tell us what you know, what you have accomplished, what you are curious about and what you would like to build, transform or lead.",
  ],
  channels: [
    {
      label: "Professional Opportunities, Internships & Specialist Engagements",
      email: "careers@byroice.com",
    },
    {
      label: "Entrepreneurial & Business Leadership Opportunities",
      email: "contact@byroice.com",
    },
  ],
  ctaLabel: "Introduce Yourself",
  ctaHref: "mailto:careers@byroice.com",
  location: ["ByRoice", "Bengaluru, Karnataka, India"],
};
