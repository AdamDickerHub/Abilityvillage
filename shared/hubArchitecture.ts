import { getHubPageTitles } from "./hubTitles";
import { ADDITIONAL_HUBS } from "./additionalHubContent";
import { FAITH_HUB } from "./faithHub";
import { FINANCE_HUB } from "./financeHub";

export type HubGroupId =
  | "family-everyday"
  | "learning-rights"
  | "health-wellbeing"
  | "access-independent"
  | "community-participation";

export type HubShortcut = {
  /** The exact public label used in grouped hub navigation. */
  label: string;
  /** A live guide when one is the best fit, otherwise a stable root-page task anchor. */
  href: string;
  /** Plain-language context for the task section and hub directory. */
  description: string;
  /** One practical next action that is already available on Ability Village. */
  actionLabel: string;
  actionHref: string;
};

export type HubArchitectureRecord = {
  id: string;
  rootPath: string;
  /** Card title in the new Support Hubs directory. */
  title: string;
  /** Existing public H1 retained at the canonical route. */
  currentTitle: string;
  description: string;
  groupId: HubGroupId;
  relatedHubIds: readonly string[];
  primaryContentHome: string;
  contentOwner: string | null;
  reviewStatus: "published content retained" | "editorial review needed";
  topics: readonly [HubShortcut, HubShortcut, HubShortcut];
};

export type HubGroup = {
  id: HubGroupId;
  title: string;
  description: string;
};

export const HUB_GROUPS: readonly HubGroup[] = [
  {
    id: "family-everyday",
    title: "Family & Everyday Support",
    description: "Practical starting points for family life, caregiving, adulthood, foster care, and military-family support.",
  },
  {
    id: "learning-rights",
    title: "Learning, Rights & Future Planning",
    description: "School support, benefits, advocacy, work transitions, and planning for changing needs.",
  },
  {
    id: "health-wellbeing",
    title: "Health & Wellbeing",
    description: "Accessible care, dental discovery, life-stage health support, and practical care-travel planning.",
  },
  {
    id: "access-independent",
    title: "Access & Independent Living",
    description: "Housing, assistive technology, communication, and access planning for everyday life.",
  },
  {
    id: "community-participation",
    title: "Community & Participation",
    description: "Ways to contribute, learn together, take part in community life, and enjoy accessible recreation.",
  },
] as const;

const HUB_ARCHITECTURE_RECORDS: readonly HubArchitectureRecord[] = [
  {
    id: "finance", rootPath: FINANCE_HUB.rootPath, title: FINANCE_HUB.name, currentTitle: FINANCE_HUB.name,
    description: FINANCE_HUB.description, groupId: "learning-rights", relatedHubIds: ["funding", "parents", "caregivers", "veterans"],
    primaryContentHome: FINANCE_HUB.rootPath, contentOwner: "Gabe Self", reviewStatus: "published content retained",
    topics: [
      { label: "Make a monthly plan", href: "/finance#monthly-planner", description: "Organize income, bills and care-related costs privately.", actionLabel: "Open the monthly planner", actionHref: "/finance#monthly-planner" },
      { label: "Explore financial education", href: "/finance#education-sessions", description: "Prepare questions and review clearly labeled external education sessions.", actionLabel: "Explore education sessions", actionHref: "/finance#education-sessions" },
      { label: "Disability funding and benefits", href: "/funding", description: "Find the separate benefits and funding pathways.", actionLabel: "Visit Funding & Benefits", actionHref: "/funding" },
    ],
  },
  {
    id: FAITH_HUB.id,
    rootPath: FAITH_HUB.rootPath,
    title: FAITH_HUB.name,
    currentTitle: FAITH_HUB.name,
    description: FAITH_HUB.description,
    groupId: "community-participation",
    relatedHubIds: ["communication-accessibility", "emotional-sensory-support", "parents", "caregivers"],
    primaryContentHome: FAITH_HUB.rootPath,
    contentOwner: "Gabe Self — Christian Division",
    reviewStatus: "published content retained",
    topics: [
      { label: "Before You Visit family guide", href: "/faith/before-you-visit", description: "Choose access questions, a first-contact script, and a visit on your terms.", actionLabel: "Read Before You Visit", actionHref: "/faith/before-you-visit" },
      { label: "Welcome everyone", href: "/faith#welcome-everyone", description: "Build meaningful participation with disabled people and families.", actionLabel: "Explore inclusion guidance", actionHref: "/faith#welcome-everyone" },
      { label: "Watch Gabe Self’s video", href: "/faith#featured-video", description: "A church-focused conversation about access and belonging.", actionLabel: "Open the featured video", actionHref: "/faith#featured-video" },
    ],
  },
  {
    id: "parents",
    rootPath: "/parents",
    title: "Parents & Families",
    currentTitle: "Parents Resource Hub",
    description: "Practical steps for school, care, benefits, and family support from first concerns through adulthood.",
    groupId: "family-everyday",
    relatedHubIds: ["education", "funding", "caregivers", "advocates"],
    primaryContentHome: "/parents",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "New diagnosis or changing needs", href: "/parents/newly-diagnosed", description: "Begin with calm, practical next steps after a new diagnosis or a meaningful change in support needs.", actionLabel: "Open the family starting guide", actionHref: "/parents/newly-diagnosed" },
      { label: "School support & family planning", href: "/education/iep", description: "Prepare questions for school support while connecting family planning choices to the Education & School Support hub.", actionLabel: "Prepare for school support", actionHref: "/education/iep" },
      { label: "Parent support near me", href: "/find-help", description: "Use the local-support gateway to look for parent and family resources near you.", actionLabel: "Find local support", actionHref: "/find-help" },
    ],
  },
  {
    id: "caregivers",
    rootPath: "/caregivers",
    title: "Caregivers",
    currentTitle: "Caregivers Resource Hub",
    description: "Support for family and professional caregivers, including respite, private planning tools, and paid-caregiver pathways.",
    groupId: "family-everyday",
    relatedHubIds: ["parents", "funding", "veterans", "housing"],
    primaryContentHome: "/caregivers",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "New to caregiving", href: "/caregivers#topic-1", description: "Find a starting point for care routines, care-team communication, and questions to take to appointments.", actionLabel: "Start a caregiver plan", actionHref: "/tools/care-information-sheet" },
      { label: "Respite & backup care", href: "/caregivers/respite", description: "Explore respite options and a practical path for building more reliable backup support.", actionLabel: "Explore respite options", actionHref: "/caregivers/respite" },
      { label: "Caregiver pay & benefits", href: "/caregivers/paid-programs", description: "Understand where paid-caregiver pathways and benefits questions belong, without assuming eligibility.", actionLabel: "Review paid-caregiver options", actionHref: "/caregivers/paid-programs" },
    ],
  },
  {
    id: "self-advocates",
    rootPath: "/self-advocates",
    title: "Self-Advocacy & Adult Neurodiversity",
    currentTitle: "Self-Advocates Resource Hub",
    description: "Adult-directed resources for identity, communication, accommodations, independent living, and peer connection.",
    groupId: "family-everyday",
    relatedHubIds: ["advocates", "housing", "technology"],
    primaryContentHome: "/self-advocates",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Understand myself & my needs", href: "/self-advocates/rights", description: "Start with self-defined needs, strengths, communication preferences, and questions—without treating self-exploration as diagnosis.", actionLabel: "Explore self-advocacy topics", actionHref: "/self-advocates/rights" },
      { label: "Ask for support & accommodations", href: "/self-advocates/rights", description: "Prepare a clear request and learn where rights, advocacy, and qualified legal support differ.", actionLabel: "Prepare an accommodation request", actionHref: "/self-advocates/rights" },
      { label: "Plan adult life & find peers", href: "/tools/my-life-plan", description: "Connect everyday goals with housing, work, community participation, and peer support choices.", actionLabel: "Plan an adult-life next step", actionHref: "/tools/my-life-plan" },
    ],
  },
  {
    id: "foster-care",
    rootPath: "/foster-care",
    title: "Foster & Adoptive Families",
    currentTitle: "Foster Care Resource Hub",
    description: "Prospective, current, and next-chapter resources for foster and adoptive families supporting children with disabilities.",
    groupId: "family-everyday",
    relatedHubIds: ["parents", "education", "advocates", "caregivers"],
    primaryContentHome: "/foster-care",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Prepare to foster", href: "/foster-care/parents", description: "Learn about preparing a family and home for fostering without assuming one placement fits every child.", actionLabel: "Explore foster-parent preparation", actionHref: "/foster-care/parents" },
      { label: "Support a child in care", href: "/foster-care/children-disabilities", description: "Find disability-informed support for a child in care, including school, health, and everyday questions.", actionLabel: "Support a child in care", actionHref: "/foster-care/children-disabilities" },
      { label: "Transition & adoption support", href: "/foster-care/transition", description: "Prepare for changes in placement, transition, permanency, or adoption with a child-centered approach.", actionLabel: "Open transition support", actionHref: "/foster-care/transition" },
    ],
  },
  {
    id: "veterans",
    rootPath: "/veterans",
    title: "Veterans & Military Families",
    currentTitle: "Veterans Resource Hub",
    description: "Benefits, transition, health, everyday-support, and family resources for Veterans, service members, and military families.",
    groupId: "family-everyday",
    relatedHubIds: ["caregivers", "housing", "advocates"],
    primaryContentHome: "/veterans",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Leaving service or starting with VA", href: "/veterans/before-discharge", description: "Start with transition, records, DD-214, and first-VA questions using the existing Veterans guide library.", actionLabel: "Open transition guidance", actionHref: "/veterans/before-discharge" },
      { label: "Benefits, health & everyday needs", href: "/veterans/everyday-support", description: "Choose a need area for health, housing, money, records, care, or system-navigation questions.", actionLabel: "Explore everyday support", actionHref: "/veterans/everyday-support" },
      { label: "Family life & civilian transition", href: "/veterans/family-reintegration", description: "Find Veteran and family perspectives for civilian transition, relationships, caregiving, and community life.", actionLabel: "Open family transition guides", actionHref: "/veterans/family-reintegration" },
    ],
  },
  {
    id: "new-roots",
    rootPath: "/new-roots",
    title: "New Roots — Newcomer Support",
    currentTitle: "New Roots — Newcomer Support",
    description: "Country-separated starting points for newcomers building work, business, financing, credentials, family access, and community connections in Canada or the United States.",
    groupId: "family-everyday",
    relatedHubIds: ["parents", "funding", "volunteers"],
    primaryContentHome: "/new-roots",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Choose my country & next step", href: "/new-roots#new-roots-country", description: "Choose Canada or the United States before exploring country-specific business, work, financing, and settlement pathways.", actionLabel: "Choose Canada or the U.S.", actionHref: "/new-roots#new-roots-country" },
      { label: "Prepare for work", href: "/employment/readiness", description: "Organize work-readiness questions without assuming work authorization, credential recognition, or placement.", actionLabel: "Open work-readiness guidance", actionHref: "/employment/readiness" },
      { label: "Find local support & connections", href: "/find-help", description: "Look for local support, then confirm current service area, accessibility, eligibility, and availability with the provider.", actionLabel: "Find local support", actionHref: "/find-help" },
    ],
  },
  {
    id: "education",
    rootPath: "/education",
    title: "Education & School Support",
    currentTitle: "Education Resource Hub",
    description: "School evaluation, IEP and support-meeting preparation, school options, and adult-transition resources.",
    groupId: "learning-rights",
    relatedHubIds: ["parents", "advocates", "self-advocates"],
    primaryContentHome: "/education",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Request support or an evaluation", href: "/education/evaluations-assessments", description: "Understand how to prepare a school-support or evaluation request and what questions to ask locally.", actionLabel: "Prepare an evaluation request", actionHref: "/education/evaluations-assessments" },
      { label: "Prepare for an IEP or support meeting", href: "/iep-prep", description: "Use the existing meeting preparation tools and checklists before a school support conversation.", actionLabel: "Prepare for a support meeting", actionHref: "/iep-prep" },
      { label: "School options & next life stage", href: "/education/school-options-guide", description: "Compare school options and connect planning to the next life stage without assuming one path is right for every learner.", actionLabel: "Explore school options", actionHref: "/education/school-options-guide" },
    ],
  },
  {
    id: "funding",
    rootPath: "/funding",
    title: "Funding & Benefits",
    currentTitle: "Funding & Grants Resource Hub",
    description: "Country-aware benefits discovery, application and appeal preparation, grants, savings, and future-planning resources.",
    groupId: "learning-rights",
    relatedHubIds: ["parents", "caregivers", "housing"],
    primaryContentHome: "/funding",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Find benefits in my country", href: "/benefits-guide", description: "Choose country and region before comparing programs; local discovery does not replace official agencies.", actionLabel: "Explore benefits guides", actionHref: "/benefits-guide" },
      { label: "Prepare an application or appeal", href: "/benefits/appeal-readiness", description: "Organize questions, records, and source links before an application, review, or appeal conversation.", actionLabel: "Prepare for a benefits conversation", actionHref: "/benefits/appeal-readiness" },
      { label: "Grants & future savings", href: "/funding/grants", description: "Explore grants, ABLE-style savings, trusts, and future planning without promises about eligibility or funding.", actionLabel: "Explore grants and planning", actionHref: "/funding/grants" },
    ],
  },
  {
    id: "advocates",
    rootPath: "/advocates",
    title: "Rights & Advocacy",
    currentTitle: "Advocates & Legal Resource Hub",
    description: "Information, nonlegal advocacy, qualified legal-help pathways, documentation, requests, and escalation preparation.",
    groupId: "learning-rights",
    relatedHubIds: ["education", "self-advocates", "housing"],
    primaryContentHome: "/advocates",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Understand the issue & my rights", href: "/advocates/legal-navigator", description: "Start by naming the issue and locating plain-language information before choosing advocacy or legal next steps.", actionLabel: "Understand a rights question", actionHref: "/advocates/legal-navigator" },
      { label: "Prepare a request or challenge", href: "/advocates/legal-navigator", description: "Organize documentation and prepare a clear request or challenge without treating general information as legal advice.", actionLabel: "Use the advocacy navigator", actionHref: "/advocates/legal-navigator" },
      { label: "Find an advocate or legal aid", href: "/advocates/legal-aid", description: "Find the distinction between advocacy support and qualified legal assistance for an individual situation.", actionLabel: "Find legal-aid options", actionHref: "/advocates/legal-aid" },
    ],
  },
  {
    id: "dentistry",
    rootPath: "/dentistry",
    title: "Accessible Dental Care",
    currentTitle: "Dentistry Resource Hub",
    description: "Visit preparation, sensory and communication access, published dental discovery, and coverage questions.",
    groupId: "health-wellbeing",
    relatedHubIds: ["womens-health", "mens-health", "technology", "funding"],
    primaryContentHome: "/dentistry",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Prepare for a dental visit", href: "/tools/appointment-preparation", description: "Plan communication, sensory, mobility, medical, and pause-or-break questions before booking.", actionLabel: "Plan a dental visit", actionHref: "/tools/appointment-preparation" },
      { label: "Find accessible dental care", href: "/directory?type=Professional&category=Inclusive%20Dentistry", description: "Search published professional listings, then confirm current access supports and fit directly with the office.", actionLabel: "Search dental professionals", actionHref: "/directory?type=Professional&category=Inclusive%20Dentistry" },
      { label: "Dental costs & coverage", href: "/dentistry/insurance", description: "Explore country-specific dental coverage and funding starting points without assuming eligibility.", actionLabel: "Review coverage questions", actionHref: "/dentistry/insurance" },
    ],
  },
  {
    id: "womens-health",
    rootPath: "/womens-health",
    title: "Women’s Health & Maternal Support",
    currentTitle: "Women’s Health Resource Hub",
    description: "Accessible health care, reproductive and life-stage support, postpartum resources, mental wellbeing, and safety planning.",
    groupId: "health-wellbeing",
    relatedHubIds: ["mens-health", "dentistry", "caregivers", "advocates"],
    primaryContentHome: "/womens-health",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Accessible & reproductive care", href: "/tools/appointment-preparation", description: "Prepare for accessible care and confidential conversations about the health questions that matter to you.", actionLabel: "Prepare for accessible care", actionHref: "/tools/appointment-preparation" },
      { label: "Pregnancy, postpartum & loss support", href: "/womens-health/postpartum", description: "Use the existing postpartum guide and checklists; pregnancy-loss content remains an editorial-review item until reviewed.", actionLabel: "Open postpartum support", actionHref: "/womens-health/postpartum" },
      { label: "Mental wellbeing, safety & life stages", href: "/womens-health/crisis-support#crisis-guide", description: "Find mental-wellbeing, safety, and life-stage support alongside urgent options that remain separate from routine learning.", actionLabel: "Open wellbeing and safety support", actionHref: "/womens-health/crisis-support#crisis-guide" },
    ],
  },
  {
    id: "mens-health",
    rootPath: "/mens-health",
    title: "Men’s Health",
    currentTitle: "Men’s Health Resource Hub",
    description: "Accessible care, mental wellbeing, connection, and realistic life-stage health questions.",
    groupId: "health-wellbeing",
    relatedHubIds: ["womens-health", "veterans", "caregivers", "dentistry"],
    primaryContentHome: "/mens-health",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Prepare for accessible care", href: "/tools/appointment-preparation", description: "Prepare an accessible health visit and ask for communication, transfer, sensory, and follow-up supports.", actionLabel: "Prepare for a health visit", actionHref: "/tools/appointment-preparation" },
      { label: "Mental wellbeing & connection", href: "/find-help", description: "Connect stress, isolation, pain, relationships, and mental wellbeing to appropriate support routes.", actionLabel: "Find local support", actionHref: "/find-help" },
      { label: "Life stages & health questions", href: "/caregivers", description: "Bring life-stage, work, relationship, and health questions to a qualified clinician when relevant.", actionLabel: "Explore connected support", actionHref: "/caregivers" },
    ],
  },
  {
    id: "medical-tourism",
    rootPath: "/medical-tourism",
    title: "Care Travel Planning",
    currentTitle: "Medical Tourism Resource Hub",
    description: "Plan specialist care travel by defining the need, verifying care and costs, arranging access, and preparing aftercare.",
    groupId: "health-wellbeing",
    relatedHubIds: ["technology", "housing", "dentistry", "caregivers"],
    primaryContentHome: "/medical-tourism",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Decide whether care travel fits", href: "/medical-tourism#care-travel-need", description: "Consider whether planned care travel fits the need before making arrangements; urgent care follows local emergency pathways.", actionLabel: "Define the care-travel need", actionHref: "/medical-tourism#care-travel-need" },
      { label: "Verify care, costs & accessibility", href: "/medical-tourism#care-travel-planning", description: "Verify the clinician, facility, access features, costs, records, and payment questions directly.", actionLabel: "Verify care and access", actionHref: "/medical-tourism#care-travel-planning" },
      { label: "Plan aftercare & the return home", href: "/medical-tourism#care-travel-checklist", description: "Plan continuity, records, follow-up, and the return home before travel.", actionLabel: "Plan continuity after travel", actionHref: "/medical-tourism#care-travel-checklist" },
    ],
  },
  {
    id: "housing",
    rootPath: "/housing",
    title: "Housing & Independent Living",
    currentTitle: "Housing Resource Hub",
    description: "Person-defined housing goals, options, funding and waitlists, provider questions, and accessible-home planning.",
    groupId: "access-independent",
    relatedHubIds: ["self-advocates", "funding", "caregivers"],
    primaryContentHome: "/housing",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Compare living options", href: "/tools/housing-comparison-planner", description: "Start with the person’s goals, preferences, and support needs before comparing living options.", actionLabel: "Compare housing pathways", actionHref: "/tools/housing-comparison-planner" },
      { label: "Funding & housing waitlists", href: "/funding/states", description: "Find funding and waitlist questions without treating availability or eligibility as guaranteed.", actionLabel: "Plan funding questions", actionHref: "/funding/states" },
      { label: "Plan an accessible home", href: "/housing/modifications", description: "Use the existing home-modification guide to plan access improvements and conversations.", actionLabel: "Plan accessible-home changes", actionHref: "/housing/modifications" },
    ],
  },
  {
    id: "technology",
    rootPath: "/technology",
    title: "Assistive Technology & Communication",
    currentTitle: "Assistive Technology Resource Hub",
    description: "Functional needs, AAC and communication, trials and comparisons, specialist help, and funding support.",
    groupId: "access-independent",
    relatedHubIds: ["self-advocates", "education", "housing", "funding"],
    primaryContentHome: "/technology",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Find tools for an everyday task", href: "/tools/assistive-technology-needs-guide", description: "Start with an everyday task, communication preference, or access need—not a product ranking.", actionLabel: "Explore everyday supports", actionHref: "/tools/assistive-technology-needs-guide" },
      { label: "Try, compare & choose supports", href: "/technology/aac", description: "Prepare for evaluation, trials, comparison, and choice with the person using the support.", actionLabel: "Plan a support trial", actionHref: "/technology/aac" },
      { label: "Funding & specialist help", href: "/technology/funding", description: "Explore funding questions and specialist support without treating a provider search as a product comparison.", actionLabel: "Explore funding support", actionHref: "/technology/funding" },
    ],
  },
  {
    id: "volunteers",
    rootPath: "/volunteers",
    title: "Volunteering & Contributing",
    currentTitle: "Volunteers Resource Hub",
    description: "Inclusive role fit, published opportunities, safe application preparation, and community contribution.",
    groupId: "community-participation",
    relatedHubIds: ["history", "veterans", "caregivers"],
    primaryContentHome: "/volunteers",
    contentOwner: null,
    reviewStatus: "editorial review needed",
    topics: [
      { label: "Choose a role that fits", href: "/volunteers#volunteer-roles", description: "Start with interests, access needs, schedule, and preferred contribution before choosing a role.", actionLabel: "Explore role fit", actionHref: "/volunteers#volunteer-roles" },
      { label: "Find an opportunity", href: "/directory", description: "Browse local-support listings while keeping Ability Village applications distinct from outside listings.", actionLabel: "Search the directory", actionHref: "/directory" },
      { label: "Apply & prepare safely", href: "/volunteers#volunteer-application", description: "Understand application, review, screening, and training steps when they apply; a listing is not a placement.", actionLabel: "Prepare to apply", actionHref: "/volunteers#volunteer-application" },
    ],
  },
  {
    id: "history",
    rootPath: "/history",
    title: "Accessible History & Storytelling",
    currentTitle: "History Resource Hub",
    description: "Child-friendly, accessible learning guides, stories, activities, and books that are actually published.",
    groupId: "community-participation",
    relatedHubIds: ["education", "volunteers", "parents"],
    primaryContentHome: "/history",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Choose a learning guide", href: "/history/what-was-9-11", description: "Start with a published, accessible guide—not an unfinished topic library.", actionLabel: "Choose a history guide", actionHref: "/history/what-was-9-11" },
      { label: "Learn with a child or class", href: "/history/what-was-9-11#grown-ups", description: "Use a child- or class-friendly activity with a clear next step and accessible reading support.", actionLabel: "Learn together", actionHref: "/history/what-was-9-11#grown-ups" },
      { label: "Stories, activities & books", href: "/history#history-books", description: "Find published storytelling activities and books with a clear distinction between free learning and optional products.", actionLabel: "Explore books and activities", actionHref: "/history#history-books" },
    ],
  },
  {
    id: "gardening",
    rootPath: "/gardening",
    title: "Gardening",
    currentTitle: "Gardening",
    description: "Start a small, accessible garden, adapt the experience, and use a private on-device checklist before continuing with the Gardens4Us creator collaborative.",
    groupId: "community-participation",
    relatedHubIds: ["parents", "technology", "volunteers"],
    primaryContentHome: "/gardening",
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [
      { label: "Choose a garden that fits", href: "/gardening#gardening-start", description: "Begin with your space, interests, energy, and access needs; a windowsill, container, or shared role all count.", actionLabel: "Explore small-garden starting points", actionHref: "/gardening#gardening-start" },
      { label: "Make a small growing plan", href: "/gardening#pop-up-garden-checklist", description: "Use the accessible Pop-Up Garden Checklist; progress stays only on this device.", actionLabel: "Open the garden checklist", actionHref: "/gardening#pop-up-garden-checklist" },
      { label: "Grow with community", href: "/gardening#gardening-community", description: "Learn about the Gardens4Us creator collaborative and continue to its external community hub; Patrice is one contributor.", actionLabel: "Explore Gardens4Us community", actionHref: "/gardening#gardening-community" },
    ],
  },
] as const;

/** Related hubs already published at their canonical paths; no new guide destinations. */
const ADDITIONAL_RELATED_HUB_IDS: Record<string, readonly string[]> = {
  "childrens-education": ["parents", "education", "history", "technology"],
  "autism-neurodiversity": ["self-advocates", "parents", "education", "technology"],
  "fitness-movement": ["mens-health", "womens-health", "technology", "gardening"],
  "health-nutrition": ["caregivers", "mens-health", "womens-health"],
  "mental-health-trauma": ["caregivers", "self-advocates", "veterans"],
  "santa-kindness": ["parents", "volunteers", "gardening", "history"],
  "travel-recreation": ["medical-tourism", "technology", "housing"],
  "wandering-safety": ["parents", "caregivers", "technology"],
  "communication-accessibility": ["technology", "self-advocates", "education"],
  "brain-health": ["caregivers", "technology", "veterans", "mens-health"],
  "kinship-care": ["foster-care", "parents", "education", "funding"],
  "emotional-sensory-support": ["parents", "self-advocates", "technology", "caregivers"],
};

const ADDITIONAL_HUB_ARCHITECTURE: readonly HubArchitectureRecord[] = ADDITIONAL_HUBS.map((hub) => {
  const topic = (index: number): HubShortcut => ({
    label: hub.sections[index].title,
    href: `${hub.rootPath}#topic-${index + 1}`,
    description: hub.sections[index].paragraphs[0],
    actionLabel: `Explore ${hub.sections[index].title.toLocaleLowerCase()}`,
    actionHref: `${hub.rootPath}#topic-${index + 1}`,
  });
  return {
    id: hub.id,
    rootPath: hub.rootPath,
    title: hub.name,
    currentTitle: hub.name,
    description: hub.description,
    groupId: hub.groupId,
    relatedHubIds: ADDITIONAL_RELATED_HUB_IDS[hub.id],
    primaryContentHome: hub.rootPath,
    contentOwner: null,
    reviewStatus: "published content retained",
    topics: [topic(0), topic(1), topic(2)],
  };
});

export const HUB_ARCHITECTURE: readonly HubArchitectureRecord[] = [...HUB_ARCHITECTURE_RECORDS, ...ADDITIONAL_HUB_ARCHITECTURE].map((hub) => ({
  ...hub,
  title: getHubPageTitles(hub.rootPath)?.menuLabel ?? hub.title,
}));

export const HUB_ARCHITECTURE_BY_ROOT = new Map(HUB_ARCHITECTURE.map((hub) => [hub.rootPath, hub] as const));
export const HUB_ARCHITECTURE_BY_ID = new Map(HUB_ARCHITECTURE.map((hub) => [hub.id, hub] as const));

export const HUB_SHORTCUTS = HUB_ARCHITECTURE.flatMap((hub) => hub.topics.map((topic, topicIndex) => ({
  hubId: hub.id,
  rootPath: hub.rootPath,
  topicIndex: topicIndex + 1,
  ...topic,
})));

export function getHubGroup(groupId: HubGroupId) {
  return HUB_GROUPS.find((group) => group.id === groupId);
}

export function getGroupedPublishedHubs() {
  return HUB_GROUPS.map((group) => ({
    ...group,
    hubs: HUB_ARCHITECTURE.filter((hub) => hub.groupId === group.id),
  }));
}
