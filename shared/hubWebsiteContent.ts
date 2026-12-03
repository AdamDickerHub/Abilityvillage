import { ADDITIONAL_HUBS } from "./additionalHubContent";
import { getHubBadge } from "./hubBadges";
import { getHubPageTitles } from "./hubTitles";
import { FAITH_HUB } from "./faithHub";
import { FINANCE_HUB } from "./financeHub";

export const PUBLIC_HUB_WEBSITE_KEYS = [
  "parents",
  "caregivers",
  "self-advocates",
  "foster-care",
  "veterans",
  "education",
  "funding",
  "advocates",
  "dentistry",
  "womens-health",
  "mens-health",
  "medical-tourism",
  "housing",
  "technology",
  "volunteers",
  "history",
  "new-roots",
  "gardening",
  "childrens-education",
  "autism-neurodiversity",
  "fitness-movement",
  "health-nutrition",
  "mental-health-trauma",
  "santa-kindness",
  "travel-recreation",
  "wandering-safety",
  "communication-accessibility",
  "brain-health",
  "kinship-care",
  "emotional-sensory-support",
  "faith",
  "finance",
] as const;
export type HubWebsiteContentKey = (typeof PUBLIC_HUB_WEBSITE_KEYS)[number];
export type HubWebsiteNavigationItem = { label: string; href: string };
export type HubWebsiteContent = {
  key: HubWebsiteContentKey;
  name: string;
  /** Optional page H1; menu/brand identity remains name. */
  landingTitle?: string;
  seoTitle: string;
  rootPath: string;
  description: string;
  tagline: string;
  accentColor: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  crisisHref: string;
  navigation: readonly HubWebsiteNavigationItem[];
  actions: readonly HubWebsiteNavigationItem[];
};

/** Reviewed public hub identities; this registry does not connect domains or collect information. */
export const hubWebsiteContent: Record<string, HubWebsiteContent> = {
  finance: {
    key: "finance", name: FINANCE_HUB.name, rootPath: FINANCE_HUB.rootPath,
    seoTitle: FINANCE_HUB.seoTitle, description: FINANCE_HUB.description,
    tagline: FINANCE_HUB.tagline, accentColor: FINANCE_HUB.accentColor,
    image: FINANCE_HUB.shareImage, imageAlt: "Ability Village community support", imageWidth: 1200, imageHeight: 630,
    crisisHref: "/crisis-support",
    navigation: [
      { label: "Start here", href: "/finance#start-here" },
      { label: "Monthly planner", href: "/finance#monthly-planner" },
      { label: "Education sessions", href: "/finance#education-sessions" },
      { label: "Resources", href: "/finance#resources" },
    ],
    actions: [
      { label: "Build a monthly plan", href: "/finance#monthly-planner" },
      { label: "Find disability benefits", href: "/funding" },
    ],
  },
  faith: {
    key: "faith",
    name: FAITH_HUB.name,
    rootPath: FAITH_HUB.rootPath,
    seoTitle: FAITH_HUB.seoTitle,
    description: FAITH_HUB.description,
    tagline: FAITH_HUB.tagline,
    accentColor: FAITH_HUB.accentColor,
    image: FAITH_HUB.shareImage,
    imageAlt: "Ability Village community support",
    imageWidth: 1200,
    imageHeight: 630,
    crisisHref: "/crisis-support",
    navigation: [
      { label: "Start here", href: "/faith#start-here" },
      { label: "Christian Division", href: "/faith#christian-division" },
      { label: "Video", href: "/faith#featured-video" },
      { label: "Before You Visit", href: "/faith/before-you-visit" },
      { label: "Resources", href: "/faith#resources" },
    ],
    actions: [
      { label: "Plan an accessible visit", href: "/faith#plan-a-visit" },
      { label: "Welcome everyone", href: "/faith#welcome-everyone" },
    ],
  },
  parents: {
    key: "parents",
    name: "Parents & Families",
    rootPath: "/parents",
    description:
      "Practical guidance for parents and families navigating new concerns, school support, care planning, benefits questions, and everyday connection.",
    tagline: "You do not have to figure out the next step alone.",
    accentColor: "#14532D",
    image: "/manus-storage/parents-web_608e57ba.jpg",
    imageAlt:
      "Illustration of a diverse family gathered around a sunlit kitchen table, listening and planning together with notebooks and school papers.",
    crisisHref: "/parents/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/parents/newly-diagnosed",
      },
      {
        label: "School support",
        href: "/parents/school-rights",
      },
      {
        label: "Family wellbeing",
        href: "/parents/emotional",
      },
      {
        label: "Benefits & planning",
        href: "/parents/financial",
      },
    ],
    actions: [
      {
        label: "Open the family starting guide",
        href: "/parents/newly-diagnosed",
      },
      {
        label: "Prepare for school support",
        href: "/parents/school-rights",
      },
    ],
    seoTitle: "Disability Resources for Parents & Families",
  },
  caregivers: {
    key: "caregivers",
    name: "Caregiver Support",
    rootPath: "/caregivers",
    description:
      "Practical guidance for caring for someone else—and making room for your own needs.",
    tagline: "Care for them. Support for you.",
    accentColor: "#0d5558",
    image: "/manus-storage/caregivers-connection-header-web_68a416fd.jpg",
    imageAlt:
      "Illustration of a caregiver and an older adult sharing a calm conversation at home",
    crisisHref: "/caregivers/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/caregivers/family",
      },
      {
        label: "Respite",
        href: "/caregivers/respite",
      },
      {
        label: "Caregiver pay",
        href: "/caregivers/paid-programs",
      },
      {
        label: "Wellbeing",
        href: "/caregivers/burnout",
      },
    ],
    actions: [
      {
        label: "Find my starting point",
        href: "/caregivers/family",
      },
      {
        label: "Explore respite",
        href: "/caregivers/respite",
      },
    ],
    seoTitle: "Caregiver Support, Respite Care & Resources",
  },
  "self-advocates": {
    key: "self-advocates",
    name: "Neurodivergent Adults & Self-Advocacy",
    landingTitle: "Self-Advocacy for Autistic Adults",
    rootPath: "/self-advocates",
    description:
      "You get a say in what happens to you. This page can help you ask for what you need, say no, and decide what you want to share. It’s for autistic adults, including people who are exploring whether they’re autistic. Other neurodivergent adults are welcome here, too.",
    tagline: "Your voice, your choices, your next step.",
    accentColor: "#0F766E",
    image: "/manus-storage/self-advocates-web_325ab9e1.jpg",
    imageAlt:
      "Illustration of diverse adults with disabilities and a peer supporter discussing everyday choices around a table with notes and a communication tablet in warm daylight.",
    crisisHref: "/self-advocates/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/self-advocates/learning",
      },
      {
        label: "Work & access",
        href: "/self-advocates/employment",
      },
      {
        label: "Plan adult life",
        href: "/tools/my-life-plan",
      },
      {
        label: "Crisis support",
        href: "/self-advocates/crisis-support#crisis-guide",
      },
    ],
    actions: [
      {
        label: "Find my starting topic",
        href: "/self-advocates/learning",
      },
      {
        label: "Make a life plan",
        href: "/tools/my-life-plan",
      },
    ],
    seoTitle: "Self-Advocacy for Autistic Adults",
  },
  "foster-care": {
    key: "foster-care",
    name: "Foster & Adoptive Families",
    rootPath: "/foster-care",
    description:
      "Practical starting points for prospective, current, and next-chapter foster and adoptive families supporting children with disabilities.",
    tagline: "Start with the next step that fits your family.",
    accentColor: "#7C2D12",
    image: "/manus-storage/foster-care-web_eb423078.jpg",
    imageAlt:
      "Illustration of two diverse adult caregivers and a child talking together over a notebook at home in warm daylight.",
    crisisHref: "/foster-care/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/foster-care/parents",
      },
      {
        label: "Support a child",
        href: "/foster-care/children-disabilities",
      },
      {
        label: "Plan transition",
        href: "/foster-care/transition",
      },
      {
        label: "Crisis support",
        href: "/foster-care/crisis-support#crisis-guide",
      },
    ],
    actions: [
      {
        label: "Prepare to foster",
        href: "/foster-care/parents",
      },
      {
        label: "Get urgent support",
        href: "/foster-care/crisis-support#crisis-guide",
      },
    ],
    seoTitle:
      "Support for Foster & Adoptive Families of Children With Disabilities",
  },
  veterans: {
    key: "veterans",
    name: "Veterans & Military Families",
    rootPath: "/veterans",
    description:
      "Practical starting points for life after service, benefits, work, and family wellbeing.",
    tagline: "Your service. Your next chapter.",
    accentColor: "#1a2b4a",
    image: "/manus-storage/veterans-community-header-web_0e333865.jpg",
    imageAlt:
      "Illustration of three adults, including a wheelchair user, sharing a supportive conversation around a laptop in a community space",
    crisisHref: "/veterans/crisis-situations#emergency-hotlines",
    navigation: [
      {
        label: "Start here",
        href: "/veterans/before-discharge",
      },
      {
        label: "AI & careers",
        href: "/veterans/ai-transition",
      },
      {
        label: "Benefits",
        href: "/veterans/benefits",
      },
      {
        label: "Family",
        href: "/veterans/family-reintegration",
      },
    ],
    actions: [
      {
        label: "Find my next step",
        href: "/veterans/before-discharge",
      },
      {
        label: "Explore AI & careers",
        href: "/veterans/ai-transition",
      },
    ],
    seoTitle: "Disability Support for Veterans & Military Families",
  },
  education: {
    key: "education",
    name: "Special Education & School Support",
    rootPath: "/education",
    description:
      "School evaluation, IEP and support-meeting preparation, school options, and adult-transition resources.",
    tagline: "Start with the school question in front of you.",
    accentColor: "#123B5D",
    image: "/manus-storage/education-web_4a475305.jpg",
    imageAlt:
      "Illustration of a diverse family and school-support professional calmly reviewing an education planning checklist at a sunlit library table while children choose books nearby.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/education#start-here",
      },
      {
        label: "School support",
        href: "/education#school-support-start",
      },
      {
        label: "IEP guide",
        href: "/education/iep",
      },
      {
        label: "School options",
        href: "/education/school-options-guide",
      },
    ],
    actions: [
      {
        label: "Prepare for an evaluation",
        href: "/education/evaluations-assessments",
      },
      {
        label: "Prepare for a meeting",
        href: "/iep-prep",
      },
    ],
    seoTitle: "Special Education, IEPs & School Accommodations",
  },
  funding: {
    key: "funding",
    name: "Disability Funding & Benefits",
    rootPath: "/funding",
    description:
      "Country-aware starting points for benefits, applications and appeals, grants, savings, and future planning.",
    tagline: "A clear next step for the funding question in front of you.",
    accentColor: "#14532D",
    image: "/manus-storage/funding-web_14da8eb9.jpg",
    imageAlt:
      "Illustration of diverse adults and a family member calmly organizing blank papers and a notebook around a sunlit kitchen table while planning next steps.",
    crisisHref: "/funding/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/tools/funding-pathway-finder",
      },
      {
        label: "Benefits",
        href: "/funding/federal",
      },
      {
        label: "Grants",
        href: "/funding/grants",
      },
      {
        label: "Savings & trusts",
        href: "/funding/able-trusts",
      },
    ],
    actions: [
      {
        label: "Find my funding path",
        href: "/tools/funding-pathway-finder",
      },
      {
        label: "Prepare for a meeting",
        href: "/tools/funding-meeting-checklist",
      },
    ],
    seoTitle: "Disability Benefits, Grants & Financial Assistance",
  },
  advocates: {
    key: "advocates",
    name: "Disability Rights & Advocacy",
    rootPath: "/advocates",
    description:
      "Plain-language support for understanding rights, organizing records, preparing requests, and finding advocacy or qualified legal-help pathways.",
    tagline: "Understand your rights. Choose your next step.",
    accentColor: "#17324D",
    image: "/manus-storage/advocates-web_4c1be5a1.jpg",
    imageAlt:
      "Illustration of diverse adults and a parent calmly reviewing a blank advocacy checklist at a sunlit community-library table.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/advocates/legal-navigator",
      },
      {
        label: "IEP advocacy",
        href: "/advocates/iep",
      },
      {
        label: "Rights & laws",
        href: "/advocates/ada",
      },
      {
        label: "Legal aid",
        href: "/advocates/legal-aid",
      },
    ],
    actions: [
      {
        label: "Explore legal rights & resources",
        href: "/advocates/legal-rights-resources",
      },
      {
        label: "Find legal-aid options",
        href: "/advocates/legal-aid",
      },
    ],
    seoTitle: "Disability Rights, Accommodations & Advocacy",
  },
  dentistry: {
    key: "dentistry",
    name: "Accessible Dental Care",
    rootPath: "/dentistry",
    description:
      "Practical dental-visit preparation, communication and sensory-access questions, published dentist discovery, and country-aware coverage guidance.",
    tagline:
      "Take the next dental step at your pace, with questions that help the visit fit you.",
    accentColor: "#075E63",
    image: "/manus-storage/dentistry-web_2ccd300b.jpg",
    imageAlt:
      "Illustration of diverse people calmly reviewing dental-visit questions and communication choices around a sunlit table before an appointment.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/dentistry#sensory-dentist-start-heading",
      },
      {
        label: "Visit prep",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Find NY dentists",
        href: "/dentistry/new-york",
      },
      {
        label: "Costs & coverage",
        href: "/dentistry/insurance",
      },
    ],
    actions: [
      {
        label: "Plan a dental visit",
        href: "/dentistry/sensory-friendly",
      },
      {
        label: "Browse New York dentists",
        href: "/dentistry/new-york",
      },
    ],
    seoTitle: "Accessible Dental Care for People With Disabilities",
  },
  "womens-health": {
    key: "womens-health",
    name: "Women’s Health & Pregnancy",
    rootPath: "/womens-health",
    description:
      "Practical, accessible health-navigation support for reproductive and life-stage questions, postpartum needs, mental wellbeing, and personal safety.",
    tagline: "Care that respects your choices.",
    accentColor: "#4A1734",
    image: "/manus-storage/womens-health-web_ce7c7432.jpg",
    imageAlt:
      "Illustration of diverse adults sharing calm, accessible health-planning support in a sunlit community room, with a parent and baby nearby.",
    crisisHref: "/womens-health/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Postpartum",
        href: "/womens-health/postpartum",
      },
      {
        label: "Care visit",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Crisis support",
        href: "/womens-health/crisis-support#crisis-guide",
      },
    ],
    actions: [
      {
        label: "Prepare for accessible care",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Open postpartum support",
        href: "/womens-health/postpartum",
      },
    ],
    seoTitle:
      "Women’s Health & Pregnancy Resources for People With Disabilities",
  },
  "mens-health": {
    key: "mens-health",
    name: "Men’s Health",
    rootPath: "/mens-health",
    description:
      "Accessible care, mental wellbeing, connection, and realistic life-stage health questions.",
    tagline: "Start with the question that matters today.",
    accentColor: "#123B5D",
    image: "/manus-storage/mens-health-web_e6c90efd.jpg",
    imageAlt:
      "Illustration of diverse adult men and a supportive companion reviewing health-visit questions together in a warmly lit community room.",
    crisisHref: "/mens-health/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Accessible care",
        href: "/directory?type=healthcare",
      },
      {
        label: "Wellbeing & connection",
        href: "/find-help",
      },
      {
        label: "Crisis support",
        href: "/mens-health/crisis-support#crisis-guide",
      },
    ],
    actions: [
      {
        label: "Prepare for a health visit",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Find local support",
        href: "/find-help",
      },
    ],
    seoTitle: "Health Resources for Men With Disabilities",
  },
  "medical-tourism": {
    key: "medical-tourism",
    name: "Accessible Travel & Medical Travel",
    rootPath: "/medical-tourism",
    description:
      "Plan specialist care travel by clarifying the need, verifying care and costs, arranging access, and preparing continuity after returning home.",
    tagline:
      "Take the next step with a clear plan for care, access, and homeward continuity.",
    accentColor: "#155E75",
    image: "/manus-storage/medical-tourism-web_ce34bb80.jpg",
    imageAlt:
      "Illustration of a diverse adult traveler and companion reviewing care-travel notes beside a window with a small travel bag in warm daylight.",
    crisisHref: "/medical-tourism/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/medical-tourism#care-travel-need",
      },
      {
        label: "Verify care",
        href: "/medical-tourism#care-travel-planning",
      },
      {
        label: "Plan aftercare",
        href: "/medical-tourism#care-travel-checklist",
      },
      {
        label: "Crisis support",
        href: "/medical-tourism/crisis-support#crisis-guide",
      },
    ],
    actions: [
      {
        label: "Prepare for a care visit",
        href: "/tools/appointment-preparation",
      },
      {
        label: "Open the travel checklist",
        href: "/medical-tourism#care-travel-checklist",
      },
    ],
    seoTitle: "Accessible Travel & Travel for Medical Care",
  },
  housing: {
    key: "housing",
    name: "Housing & Independent Living",
    rootPath: "/housing",
    description:
      "Practical guidance for comparing living options, preparing funding and waitlist questions, understanding housing rights, and planning an accessible home.",
    tagline: "Find a housing path that fits your life.",
    accentColor: "#176B4D",
    image: "/manus-storage/housing-web_c49d0d05.jpg",
    imageAlt:
      "Illustration of diverse adults and a support person discussing housing options at a sunlit kitchen table in a welcoming home.",
    crisisHref: "/housing/crisis-support#crisis-guide",
    navigation: [
      {
        label: "Start here",
        href: "/housing#start-here",
      },
      {
        label: "Living options",
        href: "/housing#housing-options",
      },
      {
        label: "Funding",
        href: "/housing#housing-funding",
      },
      {
        label: "Housing rights",
        href: "/housing#housing-rights",
      },
    ],
    actions: [
      {
        label: "Compare housing options",
        href: "/tools/housing-comparison-planner",
      },
      {
        label: "Plan home modifications",
        href: "/housing/modifications",
      },
    ],
    seoTitle: "Accessible Housing & Independent Living Resources",
  },
  technology: {
    key: "technology",
    name: "Assistive Technology & Communication",
    rootPath: "/technology",
    description:
      "Functional-needs guidance, AAC and communication tools, access technology, school supports, funding questions, and specialist discovery for everyday participation.",
    tagline: "Start with the task you want to make easier.",
    accentColor: "#075E70",
    image: "/manus-storage/technology-web_111f6f3e.jpg",
    imageAlt:
      "Illustration of diverse people comparing everyday communication and access tools around a table in a sunlit community room.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/technology#start-here",
      },
      {
        label: "AAC",
        href: "/technology/aac",
      },
      {
        label: "Funding",
        href: "/technology/funding",
      },
      {
        label: "Schools",
        href: "/technology/schools",
      },
    ],
    actions: [
      {
        label: "Use the needs guide",
        href: "/tools/assistive-technology-needs-guide",
      },
      {
        label: "Get the resource pack",
        href: "/technology/resource-pack",
      },
    ],
    seoTitle: "Assistive Technology, AAC & Communication Supports",
  },
  volunteers: {
    key: "volunteers",
    name: "Volunteer & Contribute",
    rootPath: "/volunteers",
    description:
      "Inclusive role fit, published opportunities, safe application preparation, and community contribution.",
    tagline: "Bring what you can, in a way that fits.",
    accentColor: "#14532D",
    image: "/manus-storage/volunteers-web_8802ff18.jpg",
    imageAlt:
      "Illustration: A diverse group of volunteers planning a community activity together around a table in a sunlit room, with notebooks and supplies nearby.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/volunteers#volunteer-roles",
      },
      {
        label: "Roles",
        href: "/volunteers#volunteer-roles",
      },
      {
        label: "Opportunities",
        href: "/directory",
      },
      {
        label: "Apply",
        href: "/volunteers#volunteer-application",
      },
    ],
    actions: [
      {
        label: "Explore roles",
        href: "/volunteers#volunteer-roles",
      },
      {
        label: "Find opportunities",
        href: "/directory",
      },
    ],
    seoTitle: "Volunteer & Contribute to Ability Village",
  },
  history: {
    key: "history",
    name: "Disability History & Stories",
    rootPath: "/history",
    description:
      "Child-friendly, accessible learning guides, stories, activities, and books that are actually published.",
    tagline: "Learn together, one thoughtful story at a time.",
    accentColor: "#174A5B",
    image: "/manus-storage/history-web_3ed2f0be.jpg",
    imageAlt:
      "Illustration of two children and two adults learning together around an open history book and paper map in a sunlit community library.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/history/what-was-9-11",
      },
      {
        label: "Learn together",
        href: "/history/what-was-9-11#grown-ups",
      },
      {
        label: "Books & activities",
        href: "/history#history-books",
      },
      {
        label: "Crisis support",
        href: "/crisis-support",
      },
    ],
    actions: [
      {
        label: "Read the first guide",
        href: "/history/what-was-9-11",
      },
      {
        label: "Guidance for grown-ups",
        href: "/history/what-was-9-11#grown-ups",
      },
    ],
    seoTitle: "Disability History & Personal Stories",
  },
  "new-roots": {
    key: "new-roots",
    name: "New Roots — Newcomer Support",
    rootPath: "/new-roots",
    description:
      "Country-separated starting points for newcomers building work, business, financing, credentials, family access, and community connections in Canada or the United States.",
    tagline: "Choose your country, then take the next step at your pace.",
    accentColor: "#0F766E",
    image: "/manus-storage/new-roots-web_51807df4.jpg",
    imageAlt:
      "Illustration of diverse newcomers and peers comparing a notebook and map while planning work and community next steps in a sunlit community room.",
    crisisHref: "/crisis-support",
    navigation: [
      {
        label: "Start here",
        href: "/new-roots#new-roots-country",
      },
      {
        label: "Work readiness",
        href: "/employment/readiness",
      },
      {
        label: "Local support",
        href: "/find-help",
      },
      {
        label: "Use this safely",
        href: "/new-roots#new-roots-safety",
      },
    ],
    actions: [
      {
        label: "Choose Canada or the U.S.",
        href: "/new-roots#new-roots-country",
      },
      {
        label: "Prepare for work",
        href: "/employment/readiness",
      },
    ],
    seoTitle: "Newcomer Support in Canada & the United States",
  },
  gardening: {
    key: "gardening",
    name: "Gardening",
    seoTitle: "Gardening & Gardens4Us Community",
    rootPath: "/gardening",
    description:
      "Start a small, accessible garden with practical adaptations, a private on-device checklist, and community-created demonstrations, then continue with the Gardens4Us creator collaborative.",
    tagline: "Grow at your pace, then grow with community.",
    accentColor: "#173B2A",
    image: "/manus-storage/patrice_b89ac5c3.jpg",
    imageAlt:
      "Patrice, The Gardening Grandma and a Gardens4Us contributor, sitting in a garden",
    crisisHref: "/crisis-support",
    navigation: [
      { label: "Start here", href: "/gardening#gardening-start" },
      { label: "Checklist", href: "/gardening#pop-up-garden-checklist" },
      { label: "Garden tools", href: "/gardening#watch-and-learn" },
      { label: "Community", href: "/gardening#gardening-community" },
    ],
    actions: [
      { label: "Start a small garden", href: "/gardening#pop-up-garden-checklist" },
      { label: "Explore Gardens4Us community", href: "/gardening#gardening-community" },
    ],
  },
};

const ADDITIONAL_HUB_IDENTITY: Record<string, { accentColor: string; tagline: string }> = {
  "childrens-education": { accentColor: "#173E66", tagline: "Make room for everyday learning, books, and play." },
  "autism-neurodiversity": { accentColor: "#49316B", tagline: "Start with the person’s strengths, preferences, and choices." },
  "fitness-movement": { accentColor: "#155346", tagline: "Movement and participation on your terms." },
  "health-nutrition": { accentColor: "#36551E", tagline: "Food routines that fit real life." },
  "mental-health-trauma": { accentColor: "#21485B", tagline: "Safety, choice, connection, and a next step at your pace." },
  "santa-kindness": { accentColor: "#6F2531", tagline: "Kindness and belonging, with room for every choice." },
  "travel-recreation": { accentColor: "#174D65", tagline: "Plan access before you go, then enjoy your own kind of outing." },
  "wandering-safety": { accentColor: "#65421D", tagline: "Person-centered prevention and a prepared response." },
  "communication-accessibility": { accentColor: "#155463", tagline: "More ways to understand, communicate, and participate." },
  "brain-health": { accentColor: "#423768", tagline: "Notice changes, prepare questions, and find practical support." },
  "kinship-care": { accentColor: "#713A26", tagline: "Keep connection at the center of a changing family routine." },
  "emotional-sensory-support": { accentColor: "#493A68", tagline: "Support shaped by the person’s voice, comfort, and consent." },
};

/** These 12 reviewed pages use supplied artwork for metadata, not cropped generic heroes. */
for (const hub of ADDITIONAL_HUBS) {
  const key = hub.id as HubWebsiteContentKey;
  const badge = getHubBadge(hub.id)!;
  const identity = ADDITIONAL_HUB_IDENTITY[hub.id];
  hubWebsiteContent[key] = {
    key,
    name: hub.name,
    seoTitle: getHubPageTitles(hub.rootPath)!.seoTitle,
    rootPath: hub.rootPath,
    description: hub.description,
    tagline: identity.tagline,
    accentColor: identity.accentColor,
    image: badge.src,
    imageAlt: badge.alt,
    imageWidth: badge.width,
    imageHeight: badge.height,
    crisisHref: "/crisis-support",
    navigation: [
      { label: "Start here", href: `${hub.rootPath}#start-here` },
      { label: "Resources", href: `${hub.rootPath}#resources` },
      { label: "Checklist", href: `${hub.rootPath}#checklist` },
      { label: "Why this hub", href: `${hub.rootPath}#why-this-hub` },
    ],
    actions: [
      { label: "Choose a starting point", href: `${hub.rootPath}#start-here` },
      { label: "Explore reviewed resources", href: `${hub.rootPath}#resources` },
    ],
  };
}

export function getHubWebsiteContentForRoot(rootPath: string) {
  return Object.values(hubWebsiteContent).find(
    website => website.rootPath === rootPath
  );
}

/** Exact roots and proper path descendants only; never match an unrelated prefix. */
export function getHubWebsiteContentForPath(path: string) {
  const pathname = path.split(/[?#]/)[0];
  return Object.values(hubWebsiteContent).find(
    website =>
      pathname === website.rootPath ||
      pathname.startsWith(`${website.rootPath}/`)
  );
}
