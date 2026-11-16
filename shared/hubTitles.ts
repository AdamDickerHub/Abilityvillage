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
    seoTitle: "Resources & Self-Advocacy for Neurodivergent Adults",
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
    menuLabel: "Accessible Gardening",
    seoTitle: "Accessible Gardening & Gardens4Us Community",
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
