export type VeteransTop50Issue = {
  number: number;
  label: string;
  crisisCategory: "immediate-safety" | "emotional-crisis" | "housing-basic-needs" | "legal-family" | "care-access";
};

/**
 * Canonical issue order for the Veterans hub and the full crisis response guide.
 * The linked category is the most relevant response path, not a diagnosis or
 * individualized service recommendation.
 */
export const VETERANS_TOP_50: VeteransTop50Issue[] = [
  { number: 1, label: "PTSD and trauma-related disorders", crisisCategory: "emotional-crisis" },
  { number: 2, label: "Traumatic brain injury (TBI)", crisisCategory: "care-access" },
  { number: 3, label: "Suicide and suicidal ideation", crisisCategory: "immediate-safety" },
  { number: 4, label: "Depression and anxiety", crisisCategory: "emotional-crisis" },
  { number: 5, label: "Military sexual trauma (MST)", crisisCategory: "immediate-safety" },
  { number: 6, label: "Substance use disorder", crisisCategory: "emotional-crisis" },
  { number: 7, label: "Homelessness and housing instability", crisisCategory: "housing-basic-needs" },
  { number: 8, label: "Transportation barriers", crisisCategory: "housing-basic-needs" },
  { number: 9, label: "Unemployment and underemployment", crisisCategory: "housing-basic-needs" },
  { number: 10, label: "VA benefits claim denials", crisisCategory: "care-access" },
  { number: 11, label: "Discharge characterization issues", crisisCategory: "legal-family" },
  { number: 12, label: "Access to VA healthcare", crisisCategory: "care-access" },
  { number: 13, label: "Chronic pain management", crisisCategory: "care-access" },
  { number: 14, label: "Opioid use disorder", crisisCategory: "emotional-crisis" },
  { number: 15, label: "Moral injury", crisisCategory: "emotional-crisis" },
  { number: 16, label: "Social isolation and loneliness", crisisCategory: "care-access" },
  { number: 17, label: "Relationship and family difficulties", crisisCategory: "legal-family" },
  { number: 18, label: "Financial hardship and debt", crisisCategory: "legal-family" },
  { number: 19, label: "Legal problems (criminal, civil)", crisisCategory: "legal-family" },
  { number: 20, label: "Domestic violence", crisisCategory: "immediate-safety" },
  { number: 21, label: "Caregiver burnout", crisisCategory: "care-access" },
  { number: 22, label: "Lack of peer support", crisisCategory: "emotional-crisis" },
  { number: 23, label: "Difficulty transitioning to civilian life", crisisCategory: "emotional-crisis" },
  { number: 24, label: "Loss of military identity and purpose", crisisCategory: "emotional-crisis" },
  { number: 25, label: "Sleep disorders and insomnia", crisisCategory: "emotional-crisis" },
  { number: 26, label: "Hearing loss and tinnitus", crisisCategory: "care-access" },
  { number: 27, label: "Vision loss and blindness", crisisCategory: "care-access" },
  { number: 28, label: "Limb loss and amputation", crisisCategory: "care-access" },
  { number: 29, label: "Spinal cord injury and paralysis", crisisCategory: "care-access" },
  { number: 30, label: "Burn injuries", crisisCategory: "care-access" },
  { number: 31, label: "Toxic exposure (burn pits, Agent Orange, radiation)", crisisCategory: "care-access" },
  { number: 32, label: "Gulf War illness", crisisCategory: "care-access" },
  { number: 33, label: "Chronic fatigue syndrome", crisisCategory: "care-access" },
  { number: 34, label: "Fibromyalgia", crisisCategory: "care-access" },
  { number: 35, label: "Respiratory conditions", crisisCategory: "care-access" },
  { number: 36, label: "Cardiovascular disease", crisisCategory: "care-access" },
  { number: 37, label: "Cancer (service-connected)", crisisCategory: "care-access" },
  { number: 38, label: "Diabetes (Agent Orange connection)", crisisCategory: "care-access" },
  { number: 39, label: "Reproductive health issues", crisisCategory: "care-access" },
  { number: 40, label: "Women veteran-specific health needs", crisisCategory: "care-access" },
  { number: 41, label: "Aging veteran needs (65+)", crisisCategory: "care-access" },
  { number: 42, label: "Rural access to VA care", crisisCategory: "housing-basic-needs" },
  { number: 43, label: "Minority veteran disparities", crisisCategory: "care-access" },
  { number: 44, label: "LGBTQ+ veteran issues", crisisCategory: "legal-family" },
  { number: 45, label: "Undocumented veteran deportation", crisisCategory: "legal-family" },
  { number: 46, label: "Predatory lending and financial exploitation", crisisCategory: "legal-family" },
  { number: 47, label: "Education and GI Bill challenges", crisisCategory: "legal-family" },
  { number: 48, label: "Small business and entrepreneurship barriers", crisisCategory: "housing-basic-needs" },
  { number: 49, label: "Reintegration after combat deployment", crisisCategory: "emotional-crisis" },
  { number: 50, label: "Survivor guilt and grief", crisisCategory: "emotional-crisis" },
];

export const veteransIssueAnchor = (issueNumber: number) => `issue-${issueNumber}`;
