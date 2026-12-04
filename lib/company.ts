const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const CONTACT_DETAILS = {
  company: "ByRoice",
  addressLines: [
    "ByRoice",
    "AWHO SV, Whitefield",
    "Bengaluru, Karnataka",
    "India – 560067",
  ],
  email: "contact@byroice.com",
  phones: ["+91 8921600800", "+91 9633738938"],
  heroImage: unsplash("photo-1519389950473-47ba0277781c"),
  heroImageAlt: "Contemporary architectural workspace representing ByRoice client engagement",
};

export const ABOUT_PAGE = {
  metaTitle: "About Us — ByRoice",
  metaDescription:
    "ByRoice is an independent multidisciplinary firm defined by intellectual curiosity, cross-industry thinking, uncompromising integrity and a relentless drive to explore and realise commercial potential.",
  hero: {
    title: "About Us",
    subtitle:
      "ByRoice is an independent multidisciplinary firm defined by intellectual curiosity, cross-industry thinking, uncompromising integrity and a relentless drive to explore and realise commercial potential.",
    image: unsplash("photo-1497215728101-856f4ea42174"),
    imageAlt: "Modern architectural workspace reflecting multidisciplinary commercial curiosity",
    actions: [
      { label: "Discover Our Approach", href: "/company/approach", variant: "primary" as const },
      { label: "Contact Us", href: "/contact", variant: "secondary" as const },
    ],
  },
  advantage: {
    eyebrow: "Our Intellectual Advantage",
    heading: "Knowledge Without Industry Boundaries",
    lead: "One of our fundamental strengths lies not simply in our understanding of multiple industries, but in our ability to transfer knowledge, technologies, methodologies and business models across them.",
    paragraphs: [
      "We continuously examine whether a solution developed for one industry could address a challenge in another, whether an established business model could succeed in an entirely different environment, or whether an existing technology could serve a purpose beyond that for which it was originally developed.",
      "We explore the obvious, the non-obvious and the seemingly improbable.",
      "We recognise that some of the most valuable commercial opportunities emerge at the intersection of industries, disciplines and ideas that are conventionally considered unrelated.",
    ],
  },
  character: {
    eyebrow: "Our Character",
    heading: "What Defines Us",
    items: [
      {
        number: "01",
        title: "Intellectual Independence",
        paragraphs: [
          "We question established assumptions, examine underlying principles and arrive at conclusions through evidence, reasoning and independent judgement.",
          "We respect established knowledge without allowing it to define the boundaries of our thinking.",
        ],
      },
      {
        number: "02",
        title: "Unconventional Thinking",
        paragraphs: [
          "We look beyond conventional applications, established business models and perceived limitations.",
          "We are willing to explore ideas that may initially appear improbable, while subjecting them to rigorous assessment and commercial scrutiny.",
          "Unconventional thinking is not an end in itself. Its value lies in discovering possibilities that conventional approaches may overlook.",
        ],
      },
      {
        number: "03",
        title: "Uncompromising Integrity",
        paragraphs: [
          "Integrity governs how we think, advise, engage and execute.",
          "We value intellectual honesty, objective assessment, transparency and the willingness to communicate uncomfortable conclusions, even when they may conflict with our immediate commercial interests.",
          "Our credibility must never be subordinate to a commercial opportunity.",
        ],
      },
      {
        number: "04",
        title: "Relentless Drive",
        paragraphs: [
          "We approach challenges with determination, resourcefulness and a refusal to accept unnecessary limitations.",
          "We are driven by the desire to understand what is possible, discover what has been overlooked and pursue opportunities that others may have dismissed or abandoned.",
          "Our persistence is balanced by the judgement to distinguish difficult opportunities from commercially unviable ones.",
        ],
      },
      {
        number: "05",
        title: "Accountability in Execution",
        paragraphs: [
          "We recognise that intellectual capability and original ideas must ultimately translate into meaningful outcomes.",
          "Where we undertake responsibility, we commit ourselves to disciplined execution, clearly defined objectives and accountability for agreed deliverables.",
        ],
      },
    ],
  },
  foundation: {
    eyebrow: "Our Intellectual Foundation",
    heading: "A Commitment to Original Thought",
    paragraphs: [
      "Our curiosity extends beyond the immediate requirements of our commercial engagements.",
      "Through ByRoice Research, we explore questions, develop original frameworks and construct alternative methodologies across commercial, cultural, economic, technological and institutional domains.",
      "We value knowledge not only for its immediate application, but also for the possibilities it may reveal elsewhere.",
    ],
    ctaLabel: "Explore ByRoice Research",
    ctaHref: "/research/publications",
  },
  conviction: {
    eyebrow: "Our Conviction",
    paragraphs: [
      "We do not believe that knowledge belongs exclusively to the industry in which it was acquired, that technology is confined to its original purpose, or that an asset's future must be determined by its past.",
      "We believe in intellectual freedom, imagination, integrity and the determination to turn possibilities into realities.",
    ],
    ctaLabel: "Discover Our Approach",
    ctaHref: "/company/approach",
  },
  /** Closing band; the enquiry form itself lives on the Contact page. */
  cta: {
    label: "Contact",
    heading: "Get in Touch",
    description:
      "Whether you are looking to build a new venture or transform an existing one, we are here to help.",
    buttonLabel: "Contact Us",
    buttonHref: "/contact",
  },
};

export const APPROACH_PAGE = {
  metaTitle: "Our Approach — ByRoice",
  metaDescription:
    "Independent assessment, informed strategy and disciplined execution, supported by enduring relationships, discretion and accountability.",
  hero: {
    title: "Our Approach",
    subtitle:
      "Independent assessment, informed strategy and disciplined execution, supported by enduring relationships, discretion and accountability.",
    image: unsplash("photo-1542621334-a254cf47733d"),
    imageAlt: "Architect’s plans and a pencil representing structured, disciplined planning",
    actions: [
      { label: "Discuss a Mandate", href: "/contact", variant: "primary" as const },
      { label: "About ByRoice", href: "/company", variant: "secondary" as const },
    ],
  },
  methodology: {
    eyebrow: "Our Methodology",
    heading: "Audit. Strategy. Execution.",
    intro: [
      "We approach every mandate without predetermined conclusions, standardised solutions or unnecessary organisational complexity.",
      "The nature of the challenge determines our methodology, the expertise required and the extent of our involvement.",
    ],
    stages: [
      {
        number: "01",
        title: "Audit",
        paragraphs: [
          "Every mandate begins with understanding.",
          "We examine the opportunity, its commercial environment, underlying challenges, available resources and potential limitations.",
          "Our assessments draw upon established methodologies, proprietary frameworks, industry intelligence and specialist expertise.",
          "An assessment may establish that an opportunity should be pursued, reconsidered or abandoned.",
        ],
      },
      {
        number: "02",
        title: "Strategy",
        paragraphs: [
          "We translate assessment findings into strategic direction.",
          "Drawing upon multidisciplinary expertise and cross-industry perspectives, we evaluate conventional, unconventional and previously unexplored approaches.",
          "Our strategies are grounded in commercial feasibility, practical implementation, resource requirements and measurable objectives.",
        ],
      },
      {
        number: "03",
        title: "Execution",
        paragraphs: [
          "Where commissioned, we translate strategy into action.",
          "We establish the capabilities, coordinate the resources and undertake the responsibilities required to achieve the agreed objectives.",
          "Execution may involve creating something new, transforming an existing business, reviving a dormant asset or managing designated commercial and operational functions.",
        ],
      },
    ],
  },
  operatingModel: {
    eyebrow: "Our Operating Model",
    heading: "Built Around the Mandate",
    intro: [
      "We believe that the structure of a team should be determined by the challenge it is assembled to address.",
      "ByRoice operates through focused core teams, supported by specialist professionals, industry partners and technology.",
      "We assemble capabilities according to the nature, scale and complexity of each mandate rather than imposing predetermined organisational structures.",
    ],
    listLabel: "Our operating model emphasises:",
    principles: [
      "Focused, multidisciplinary teams",
      "Cross-industry knowledge and expertise",
      "Access to specialist capabilities",
      "Clearly defined responsibilities",
      "Efficient allocation of resources",
      "Rapid and informed decision-making",
      "Technology-enabled execution",
      "Minimal unnecessary bureaucracy",
    ],
    closing:
      "ByRoice retains accountability for its agreed responsibilities while drawing upon specialist capabilities wherever required.",
  },
  relationships: {
    eyebrow: "Relationships",
    heading: "Beyond Individual Mandates",
    paragraphs: [
      "We value enduring professional relationships built on mutual trust, integrity, respect and shared commercial interests.",
      "We recognise that every engagement involves people, ambitions, histories and sensitivities that extend beyond its immediate commercial objectives.",
      "Our approach is collaborative rather than transactional. We seek to understand the perspectives of owners, investors, management teams and other stakeholders while respecting their identities, interests and organisational cultures.",
      "We value continuity in relationships without creating unnecessary dependency on our services.",
      "Individual mandates may conclude. The relationships built through them need not.",
    ],
  },
  discretion: {
    eyebrow: "Discretion & Confidentiality",
    heading: "Contribution Without Visibility",
    paragraphs: [
      "We recognise that meaningful contributions do not always require public recognition.",
      "Depending on the nature and sensitivities of a mandate, ByRoice may operate as a visible strategic and execution partner, as an extension of the client's organisation, or discreetly behind the scenes.",
      "We respect the confidentiality of our engagements, the ownership of our clients' initiatives and their preferences regarding public attribution.",
      "We are equally comfortable leading an initiative, working alongside existing leadership or contributing without public visibility.",
      "Our involvement, visibility and communication are determined by the requirements of each mandate, subject to applicable legal, disclosure and governance obligations.",
      "Our priority is the success of the mandate, not the visibility of our contribution.",
    ],
  },
  engagementModel: {
    eyebrow: "Our Engagement Model",
    heading: "Defined Responsibility. Flexible Involvement.",
    tracks: [
      {
        number: "01",
        title: "Client Mandates",
        paragraphs: [
          "We undertake commercial, strategic and operational mandates on behalf of businesses, entrepreneurs, investors and institutions.",
          "Our involvement may encompass an entire mandate or specific stages and functions within it, ranging from independent assessments and advisory to comprehensive execution and management.",
        ],
      },
      {
        number: "02",
        title: "Independently Originated Opportunities",
        paragraphs: [
          "We identify, develop and pursue commercial opportunities independently, including venture development, acquisitions, business consolidation, transformation and revival.",
          "Where appropriate, we collaborate with commercial partners and transaction-specific capital partners through independent sponsorship arrangements.",
        ],
      },
    ],
  },
  commercialAlignment: {
    eyebrow: "Commercial Alignment",
    heading: "Structured Around Outcomes",
    intro: "Each engagement is structured around defined objectives, scope, responsibilities, deliverables, timelines and commercial requirements.",
    listLabel: "Depending on the nature of the mandate, commercial arrangements may include:",
    arrangements: [
      "Professional and advisory fees",
      "Project-based compensation",
      "Management fees",
      "Performance-linked compensation",
      "Revenue participation",
      "Equity participation",
    ],
    closing:
      "We seek to establish engagement structures that align responsibilities, incentives, risks and commercial interests.",
  },
  continuity: {
    eyebrow: "Continuity & Accountability",
    heading: "Completion, Handover or Continued Management",
    paragraphs: [
      "Our involvement is determined by the requirements of the mandate rather than a predetermined engagement duration.",
      "Upon achieving the agreed objectives, we undertake a structured handover to the designated ownership or management team.",
      "Where continued involvement is required, ByRoice may undertake separately defined management, development or expansion responsibilities.",
      "We measure our contribution against agreed objectives and outcomes rather than the duration, visibility or complexity of our involvement.",
    ],
  },
  cta: {
    label: "Engagement",
    heading: "Discuss a Mandate",
    description:
      "Speak with ByRoice about commercial assessments, strategic direction or mandate execution across any stage or business lifecycle.",
    buttonLabel: "Discuss a Mandate",
    buttonHref: "/contact",
  },
};

export const LEADERSHIP_PAGE = {
  metaTitle: "Leadership — ByRoice",
  metaDescription:
    "Independent thinkers, multidisciplinary professionals and specialist practitioners brought together by a shared commitment to intellectual curiosity, integrity and commercial excellence.",
  hero: {
    title: "Leadership",
    subtitle:
      "Independent thinkers, multidisciplinary professionals and specialist practitioners brought together by a shared commitment to intellectual curiosity, integrity and commercial excellence.",
    image: unsplash("photo-1431540015161-0bf868a2d407"),
    imageAlt: "Sunlit boardroom table and chairs representing ByRoice leadership",
    actions: [
      { label: "Explore Careers", href: "/careers", variant: "primary" as const },
      { label: "About ByRoice", href: "/company", variant: "secondary" as const },
    ],
  },
  founder: {
    eyebrow: "Founder & Leadership",
    name: "Kiran Roice",
    role: "Founder & Chief Venture Architect",
    recognitions: [
      "UNCTAD Empretec (2016)",
      "The Times of India–Maruti Suzuki Think Big (2012)",
    ],
    paragraphs: [
      "Kiran Roice is an author, entrepreneur, researcher and venture architect with a multidisciplinary background spanning business development, technology, commercial strategy and venture creation.",
      "His approach centres on the cross-industry application of knowledge, technologies and business models, identifying commercial possibilities beyond conventional industry boundaries.",
      "With an academic background in mechanical engineering, his interests extend across entrepreneurship, business transformation, economics, technology, culture and institutional systems.",
      "He leads the strategic direction, intellectual development and commercial architecture of ByRoice, with a particular interest in creating new ventures, transforming existing businesses and recovering value from dormant commercial assets.",
      "His original research includes the Cultural Distance Spectrum and the Citizen Attachment Framework, alongside other commercial, cultural and institutional methodologies under development.",
      "His entrepreneurial recognitions include UNCTAD Empretec in 2016 and The Times of India–Maruti Suzuki Think Big initiative in 2012.",
    ],
    researchLink: { label: "Explore Research", href: "/research/publications" },
    linkedInLabel: "LinkedIn",
  },
  team: {
    eyebrow: "Our Team",
    heading: "Complementary Expertise. Shared Purpose.",
    paragraphs: [
      "ByRoice brings together professionals with complementary expertise, diverse industry perspectives and a shared commitment to solving complex commercial challenges.",
      "Our team combines analytical, strategic, creative, technical and execution capabilities, working collaboratively across industry and functional boundaries.",
      "We value intellectual independence, resourcefulness, integrity and the ability to translate ideas into practical outcomes.",
    ],
    profilesNote: "Individual team profiles",
  },
  extendedNetwork: {
    eyebrow: "Our Extended Network",
    heading: "Expertise Beyond Organisational Boundaries",
    paragraphs: [
      "Our core team is complemented by specialist professionals, industry practitioners and execution partners engaged according to the requirements of individual mandates.",
      "This structure enables us to draw upon relevant domain expertise without limiting our capabilities to a predetermined organisational structure.",
    ],
  },
  workWithUs: {
    label: "Careers",
    heading: "Work With Us",
    description:
      "We welcome individuals who share our intellectual curiosity, unconventional thinking and determination to pursue meaningful commercial opportunities.",
    buttonLabel: "Explore Careers",
    buttonHref: "/careers",
  },
};
