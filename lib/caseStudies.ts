export interface CaseStudy {
  slug: string;
  title: string;
  /** Headline shown under the title and on the featured card. */
  tagline: string;
  /** Short blurb for the featured card on Our Work. */
  summary: string;
  /** "Solution | Mandate | Country" line for the card. */
  category: string;
  meta: { label: string; value: string }[];
  website: string;
  logo: string;
  logoBg: string;
  background: string[];
  initialMandate: string[];
  challenges: { title: string; body: string[] }[];
  approach: { lead: string; steps: string[]; closing: string };
  scope: string[];
  scopeNote: string;
  result: string[];
  status: string;
  confidentiality: string;
  seoDescription: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "keekkoo",
    title: "Keekkoo",
    tagline:
      "Transforming a mother's everyday requirement into a children's media and experiences business.",
    summary:
      "From a simple storytelling requirement to a business combining interactive media, age-specific content and real-world experiences for children aged 3–12. An end-to-end creation mandate spanning business strategy, brand development, product design and technology.",
    category: "Sports, Media & Entertainment | Create | India",
    meta: [
      { label: "Solution", value: "Sports, Media & Entertainment" },
      { label: "Mandate", value: "Create" },
      { label: "Country", value: "India" },
      { label: "Status", value: "Completed" },
    ],
    website: "https://www.keekkoo.com",
    logo: "/assets/logos/keekkoo.png",
    logoBg: "#FFFFFF",
    background: [
      "Keekkoo began with a simple, personal requirement. The founder, a mother of a five-year-old daughter, wanted to create engaging bedtime stories for her child while introducing her to unfamiliar and increasingly complex words in an age-appropriate manner.",
      "Although existing AI platforms could generate stories and explain words, she felt that the experience was not sufficiently suited to young children. She envisioned a dedicated platform where content, language and interactions were designed specifically around a child's age.",
      "She approached ByRoice to translate this idea into a business.",
    ],
    initialMandate: [
      "The original mandate was to develop an age-appropriate storytelling platform for children.",
      "During the conceptual development of the business, ByRoice identified an opportunity to extend the proposition beyond storytelling. While the founder's original requirement remained central to the mandate, we explored how the platform could address a wider range of childhood interests and experiences.",
      "The objective evolved from creating a standalone storytelling application to establishing a children's media and experiences brand capable of growing alongside its audience.",
    ],
    challenges: [
      {
        title: "Defining Age Appropriateness",
        body: [
          "One of the fundamental challenges was establishing what age appropriateness meant in practice.",
          "Children between the ages of three and twelve differ considerably in their vocabulary, comprehension, interests, emotional maturity and ability to interact with technology. Even children separated by a single year of age can have substantially different requirements.",
          "Conventional age-group classifications were considered insufficient for the intended experience. The platform needed to accommodate these differences without compromising the consistency of the brand or creating unnecessary complexity for its users.",
        ],
      },
      {
        title: "Balancing Digital and Physical Engagement",
        body: [
          "Developing another platform that encouraged children to spend more time in front of a screen would have limited the scope of the original vision.",
          "We identified an opportunity to use digital media as a means of encouraging curiosity, physical activity, exploration and real-world participation.",
          "This introduced additional considerations across product design, technology, parental involvement and child safety.",
        ],
      },
      {
        title: "Global Accessibility and Local Relevance",
        body: [
          "While stories and news could be made accessible across geographical boundaries, physical experiences and participation opportunities were inherently local.",
          "The platform needed to remain relevant to children living in different cities, countries and cultural environments without losing its underlying identity.",
          "This required an approach that accommodated both universal and geographically specific experiences.",
        ],
      },
      {
        title: "Regulatory and Safety Considerations",
        body: [
          "Developing a digital platform exclusively for children presented responsibilities beyond those associated with conventional consumer platforms.",
          "Privacy, parental involvement, content suitability, data protection and physical participation required particular attention. Furthermore, the regulatory requirements governing children's digital services vary across jurisdictions.",
          "These considerations informed the product's development from the outset, with particular attention to the requirements associated with future international expansion.",
        ],
      },
    ],
    approach: {
      lead: "ByRoice developed the founder's original concept into a broader commercial proposition built around age-appropriate media, interactive storytelling and real-world experiences.",
      steps: [
        "Rather than treating children as a single audience, the platform was designed to accommodate each individual age between three and twelve.",
        "Storytelling was reimagined as a participatory experience, allowing children to engage with narratives through both digital and physical interactions.",
        "A dedicated children's news offering was introduced, presenting information in a manner appropriate to the individual age of the reader.",
        "The proposition was further extended through city-based discovery, curated experiences, challenges and competitions, creating opportunities for children and their families to engage beyond the digital environment.",
      ],
      closing:
        "Throughout the development process, the founder's original intention remained the guiding principle: introducing children to new words, ideas and experiences in ways appropriate to their age.",
    },
    scope: [
      "Business concept development and commercial positioning.",
      "Brand development and identity.",
      "Product strategy and platform architecture.",
      "Age-specific content and experience design.",
      "Interactive storytelling development.",
      "Children's news and media architecture.",
      "Geographically relevant discovery and participation.",
      "Digital platform design and development.",
      "Child-safety and regulatory considerations.",
      "Commercial strategy and future expansion planning.",
    ],
    scopeNote:
      "The various components were developed as interconnected parts of a single business rather than as independent products.",
    result: [
      "What began as a requirement for better bedtime stories evolved into Keekkoo — a children's media and experiences platform combining interactive stories, age-specific news, curated experiences, challenges and competitions.",
      "The resulting business proposition extends beyond conventional children's digital media by connecting imagination, curiosity and discovery with real-world participation.",
      "ByRoice's creation mandate encompassed the development of the business concept, brand, product and digital platform, establishing a foundation for the founder to pursue the business's subsequent commercial development.",
    ],
    status: "Completed",
    confidentiality:
      "Certain commercial, technical and operational details have been withheld to protect client confidentiality.",
    seoDescription:
      "How ByRoice turned a mother's bedtime-story requirement into Keekkoo, a children's media and experiences platform for ages 3–12.",
  },
];

export const FEATURED_CASE_STUDY = CASE_STUDIES[0];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
