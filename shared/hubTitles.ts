export const HUB_PAGE_TITLES = {
  parents: {
    menuLabel: "Parents & Families",
    seoTitle: "Disability Resources for Parents & Families",
  },
  caregivers: {
    menuLabel: "Caregiver Support",
    seoTitle: "Caregiver Support, Respite Care & Resources",
  },
  "self-advocates": {
    menuLabel: "Neurodivergent Adults & Self-Advocacy",
    seoTitle: "Self-Advocacy for Autistic Adults",
  },
  "foster-care": {
    menuLabel: "Foster & Adoptive Families",
    seoTitle:
      "Support for Foster & Adoptive Families of Children With Disabilities",
  },
  veterans: {
    menuLabel: "Veterans & Military Families",
    seoTitle: "Disability Support for Veterans & Military Families",
  },
  education: {
    menuLabel: "Special Education & School Support",
    seoTitle: "Special Education, IEPs & School Accommodations",
  },
  funding: {
    menuLabel: "Disability Funding & Benefits",
    seoTitle: "Disability Benefits, Grants & Financial Assistance",
  },
  advocates: {
    menuLabel: "Disability Rights & Advocacy",
    seoTitle: "Disability Rights, Accommodations & Advocacy",
  },
  dentistry: {
    menuLabel: "Accessible Dental Care",
    seoTitle: "Accessible Dental Care for People With Disabilities",
  },
  "womens-health": {
    menuLabel: "Women’s Health & Pregnancy",
    seoTitle:
      "Women’s Health & Pregnancy Resources for People With Disabilities",
  },
  "mens-health": {
    menuLabel: "Men’s Health",
    seoTitle: "Health Resources for Men With Disabilities",
  },
  "medical-tourism": {
    menuLabel: "Accessible Travel & Medical Travel",
    seoTitle: "Accessible Travel & Travel for Medical Care",
  },
  housing: {
    menuLabel: "Housing & Independent Living",
    seoTitle: "Accessible Housing & Independent Living Resources",
  },
  technology: {
    menuLabel: "Assistive Technology & Communication",
    seoTitle: "Assistive Technology, AAC & Communication Supports",
  },
  volunteers: {
    menuLabel: "Volunteer & Contribute",
    seoTitle: "Volunteer & Contribute to Ability Village",
  },
  history: {
    menuLabel: "Disability History & Stories",
    seoTitle: "Disability History & Personal Stories",
  },
  "new-roots": {
    menuLabel: "New Roots — Newcomer Support",
    seoTitle: "Newcomer Support in Canada & the United States",
  },
  gardening: {
    menuLabel: "Gardening",
    seoTitle: "Gardening & Gardens4Us Community",
  },
  "childrens-education": {
    menuLabel: "Children’s Education & Resources",
    seoTitle: "Children’s Education & Resources | Ability Village",
  },
  "autism-neurodiversity": {
    menuLabel: "Autism & Neurodiversity",
    seoTitle: "Autism & Neurodiversity Resources | Ability Village",
  },
  "fitness-movement": {
    menuLabel: "Fitness & Movement",
    seoTitle: "Fitness & Movement Resources | Ability Village",
  },
  "health-nutrition": {
    menuLabel: "Health & Nutrition",
    seoTitle: "Health & Nutrition Resources | Ability Village",
  },
  "mental-health-trauma": {
    menuLabel: "Mental Health & Trauma",
    seoTitle: "Mental Health & Trauma Resources | Ability Village",
  },
  "santa-kindness": {
    menuLabel: "Santa, Kindness & Inclusion",
    seoTitle: "Santa, Kindness & Inclusion Resources | Ability Village",
  },
  "travel-recreation": {
    menuLabel: "Travel & Recreation",
    seoTitle: "Travel & Recreation Resources | Ability Village",
  },
  "wandering-safety": {
    menuLabel: "Wandering & Elopement Safety",
    seoTitle: "Wandering & Elopement Safety Resources | Ability Village",
  },
  "communication-accessibility": {
    menuLabel: "Communication & Accessibility",
    seoTitle: "Communication & Accessibility Resources | Ability Village",
  },
  "brain-health": {
    menuLabel: "Brain Health",
    seoTitle: "Brain Health Resources | Ability Village",
  },
  "kinship-care": {
    menuLabel: "Kinship Care",
    seoTitle: "Kinship Care Resources | Ability Village",
  },
  "emotional-sensory-support": {
    menuLabel: "Emotional Regulation & Sensory Support",
    seoTitle: "Emotional Regulation & Sensory Support Resources | Ability Village",
  },
  faith: {
    menuLabel: "Faith Hub",
    seoTitle: "Faith, Disability Inclusion & Accessible Worship | Ability Village",
  },
  finance: {
    menuLabel: "Finance Hub",
    seoTitle: "Financial Education, Budgeting & Family Money Support | Ability Village",
  },
} as const;

export type HubTitleKey = keyof typeof HUB_PAGE_TITLES;

/** Hub homepage metadata only; individual guides retain their own titles. */
export function getHubPageTitles(pathOrUrl: string) {
  let pathname: string;
  try {
    pathname = new URL(
      pathOrUrl,
      "https://abilityvillage.com"
    ).pathname.replace(/\/$/, "");
  } catch {
    return undefined;
  }
  const key = pathname.slice(1) as HubTitleKey;
  return Object.prototype.hasOwnProperty.call(HUB_PAGE_TITLES, key)
    ? HUB_PAGE_TITLES[key]
    : undefined;
}
