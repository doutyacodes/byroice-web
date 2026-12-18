/**
 * Content for the ByRoice Home Page (/).
 */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const HOME_HERO = {
  eyebrow: "ByRoice",
  line1: "Audit. Strategy.",
  line2: "Execution.",
  subtitle:
    "An independent multidisciplinary firm focused on the creation, transformation and management of businesses and commercial assets.",
  video: "/assets/bg.mp4",
};

export const HOME_PHILOSOPHY = {
  eyebrow: "Our Philosophy",
  paragraphs: [
    "We believe that commercial potential is not confined to what exists today, how it is currently utilised or what it was originally intended to become.",
    "Value can be created where none previously existed, unlocked where it remains unrealised and recovered where it has been diminished or lost.",
    "Every opportunity deserves an independent assessment, free from predetermined solutions, conventional assumptions and unnecessary complexity.",
  ],
};

export const HOME_INDEPENDENCE = {
  eyebrow: "Principle 01",
  heading: "Independence of Thought",
  image: unsplash("photo-1706452585017-52b78a57b0a0"),
  imageAlt:
    "Minimalist monochrome glass architectural geometry reflecting independent strategic perspective",
  paragraphs: [
    "We believe that effective commercial decisions require the ability to question established practices, examine alternative possibilities and recognise opportunities beyond conventional industry boundaries.",
    "Our thinking is informed by established knowledge, original research, commercial intelligence and multidisciplinary perspectives.",
    "We are not committed to a particular methodology, technology or commercial model. Our commitment is to identifying the most appropriate course of action for each opportunity.",
  ],
};

export const HOME_ACCOUNTABILITY = {
  eyebrow: "Principle 02",
  heading: "Accountability in Execution",
  image: unsplash("photo-1631454965644-00510875561f"),
  imageAlt: "White and timber architectural model representing structured, accountable execution",
  lead: "We believe that strategy and execution should not exist in isolation.",
  pillars: [
    {
      label: "Mandate Clarity",
      text: "Our involvement is defined by the requirements of each mandate, with clear objectives, defined responsibilities and measurable outcomes.",
    },
    {
      label: "Focused Structure",
      text: "We operate through focused teams, specialist expertise and collaborative partnerships, bringing together the capabilities required for each engagement rather than imposing a predetermined organisational structure.",
    },
    {
      label: "Long-Term Discipline",
      text: "We value intellectual independence, commercial discipline, responsible execution and long-term value creation.",
    },
  ],
};

export const HOME_MANDATES = {
  eyebrow: "Services",
  heading: "Create. Transform. Revive.",
  intro:
    "Structured advisory and execution mandates across the full lifecycle of businesses and commercial assets.",
  items: [
    {
      title: "Audit",
      description:
        "Research-led commercial, organisational and institutional assessments establishing an evidence-led foundation before major commitments.",
      href: "/services/audit",
    },
    {
      title: "Advisory",
      description:
        "Independent strategic, commercial and organisational advisory translating research and intelligence into actionable roadmaps.",
      href: "/services/advisory",
    },
    {
      title: "Create",
      description:
        "Development and establishment of new ventures, products, platforms and commercial destinations from zero to launch.",
      href: "/services/create",
    },
    {
      title: "Transform",
      description:
        "Strategic restructuring, repositioning, diversification and turnaround of existing companies and assets.",
      href: "/services/transform",
    },
    {
      title: "Revive",
      description:
        "Recovery and contemporary reconstitution of dormant businesses, heritage brands, discontinued products and residual IP.",
      href: "/services/revive",
    },
    {
      title: "Manage",
      description:
        "Management of businesses, commercial assets, portfolios and operational functions through defined strategic and operational mandates.",
      href: "/services/manage",
    },
  ],
};

export const HOME_SOLUTIONS = {
  eyebrow: "Solutions",
  heading: "Dedicated Practice Areas",
  intro:
    "Specialist solutions practices applying ByRoice’s multidisciplinary engine across real estate, private capital, software & AI, market entry, food & beverage, sports, media & entertainment, and tourism & hospitality.",
  items: [
    {
      title: "Real Estate Solutions",
      description:
        "Commercial advisory, asset development, leasing, repositioning, activation and management of real estate assets.",
      href: "/solutions/real-estate",
    },
    {
      title: "Private Capital Solutions",
      description:
        "Investment research, transaction advisory, acquisitions, business transformation, portfolio management and independent sponsorship.",
      href: "/solutions/capital",
    },
    {
      title: "Software & AI Solutions",
      description:
        "Technology advisory, software development, artificial intelligence implementation and digital transformation.",
      href: "/solutions/software-ai",
    },
    {
      title: "Market Entry & GCC Solutions",
      description:
        "Market entry, commercial establishment and Global Capability Centre solutions for international businesses in India.",
      href: "/solutions/gcc",
    },
    {
      title: "Food & Beverage Solutions",
      description:
        "Creating, transforming and reviving food and beverage businesses, brands and commercial assets.",
      href: "/sectors/food-beverage",
    },
    {
      title: "Sports, Media & Entertainment Solutions",
      description:
        "Creating, transforming and commercialising sports, media, entertainment and experiential properties.",
      href: "/sectors/sports-events",
    },
    {
      title: "Tourism & Hospitality Solutions",
      description:
        "Developing destinations, creating experiences and unlocking tourism potential.",
      href: "/sectors/tourism",
    },
  ],
};

export const HOME_CONTACT = {
  label: "Contact",
  heading: "Begin a Mandate",
  description:
    "Whether you are exploring a new opportunity, transforming an operating business, assessing an underutilised asset or pursuing a strategic transaction, connect with ByRoice.",
  button: { label: "Contact ByRoice", href: "/contact" },
};
