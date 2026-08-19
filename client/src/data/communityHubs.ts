import {
  Accessibility, Baby, DollarSign, Globe, GraduationCap, HandHeart, Heart, House, Landmark, Medal, Scale, Shield, Smile, Star, Stethoscope, UserCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { COMMUNITY_HUB_REGISTRY, type CommunityHubRecord } from "@shared/communityHubs";

export type CommunityHub = CommunityHubRecord & {
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  links: [string, string][];
};

type HubPresentation = Omit<CommunityHub, "id" | "label" | "href">;

const HUB_PRESENTATION: readonly HubPresentation[] = [
  { shortDescription: "Diagnosis, school, therapy & family support", description: "New diagnoses, school rights, therapy, family wellbeing, and single-parent support.", icon: Baby, color: "oklch(0.72 0.15 55)", bg: "oklch(0.97 0.03 55)", links: [["Newly Diagnosed", "/parents/newly-diagnosed"], ["IEP & School Rights", "/parents/school-rights"], ["Single Parents", "/parents/single-parents"]] },
  { shortDescription: "Respite, burnout & caregiver programs", description: "Family and professional caregiver guidance, respite, paid programs, and burnout support.", icon: HandHeart, color: "oklch(0.55 0.15 140)", bg: "oklch(0.96 0.03 140)", links: [["Family Caregiver Guide", "/caregivers/family"], ["Respite Care", "/caregivers/respite"], ["Getting Paid", "/caregivers/paid-programs"]] },
  { shortDescription: "Benefits, grants, waivers & planning", description: "Benefits, waivers, grants, ABLE accounts, trusts, and financial planning resources.", icon: DollarSign, color: "oklch(0.45 0.18 260)", bg: "oklch(0.96 0.03 260)", links: [["Federal Benefits", "/funding/federal"], ["Medicaid Waivers", "/funding/waivers"], ["Grants Database", "/funding/grants"]] },
  { shortDescription: "IEPs, 504s, school options & transition", description: "IEP and 504 help, evaluations, inclusive school options, transition, and vocational support.", icon: GraduationCap, color: "oklch(0.48 0.18 260)", bg: "oklch(0.96 0.03 260)", links: [["IEP Guide", "/education/iep"], ["504 Plans", "/education/504"], ["School Options", "/education/school-options-guide"]] },
  { shortDescription: "Rights, independence & everyday life", description: "Rights, independence, healthcare, employment, housing, and community participation.", icon: UserCheck, color: "oklch(0.60 0.15 30)", bg: "oklch(0.97 0.02 30)", links: [["Know Your Rights", "/self-advocates/rights"], ["Employment", "/self-advocates/employment"], ["Housing", "/self-advocates/housing"]] },
  { shortDescription: "Housing options, access & planning", description: "Supported living, group homes, affordable housing, home modifications, and waitlist planning.", icon: House, color: "oklch(0.48 0.15 145)", bg: "oklch(0.96 0.03 145)", links: [["Group Homes", "/housing/group-homes"], ["Section 8 & HUD", "/housing/section-8"], ["Home Modifications", "/housing/modifications"]] },
  { shortDescription: "Family, agency & adoption support", description: "Support for foster children with disabilities, families, agencies, and adoption transitions.", icon: Heart, color: "oklch(0.65 0.15 10)", bg: "oklch(0.97 0.02 10)", links: [["Becoming a Foster Parent", "/foster-care/parents"], ["Children with Disabilities", "/foster-care/children-disabilities"], ["Legal Rights", "/foster-care/legal"]] },
  { shortDescription: "Sensory-friendly dental care & planning", description: "Sensory-friendly dental care, sedation options, oral health, funding, and care planning.", icon: Smile, color: "oklch(0.60 0.15 200)", bg: "oklch(0.96 0.03 200)", links: [["Sensory-Friendly", "/dentistry/sensory-friendly"], ["Sedation Dentistry", "/dentistry/sedation"], ["Insurance & Funding", "/dentistry/insurance"]] },
  { shortDescription: "Rights, school advocacy & legal help", description: "IEP advocacy, disability rights, ADA and IDEA resources, legal aid, and action guidance.", icon: Scale, color: "oklch(0.48 0.12 192)", bg: "oklch(0.96 0.02 192)", links: [["IEP Advocacy", "/advocates/iep"], ["ADA / 504 / IDEA", "/advocates/ada"], ["Legal Aid", "/advocates/legal-aid"]] },
  { shortDescription: "Benefits, crisis, housing & transition", description: "VA benefits, mental health, crisis support, housing, employment, and military-family resources.", icon: Shield, color: "oklch(0.45 0.12 260)", bg: "oklch(0.95 0.03 260)", links: [["Crisis Situations", "/veterans/crisis-situations"], ["VA Benefits", "/veterans/benefits"], ["Mental Health", "/veterans/mental-health"]] },
  { shortDescription: "AAC, mobility, apps & tech funding", description: "AAC, hearing and vision support, mobility, apps, and technology funding.", icon: Accessibility, color: "oklch(0.55 0.15 260)", bg: "oklch(0.96 0.03 260)", links: [["AAC Devices", "/technology/aac"], ["Hearing & Vision", "/technology/hearing"], ["Apps & Software", "/technology/apps"]] },
  { shortDescription: "Plan specialty-care travel safely", description: "Plan specialty care travel, records, access needs, costs, and aftercare worldwide.", icon: Globe, color: "oklch(0.48 0.12 192)", bg: "oklch(0.96 0.02 192)", links: [["Plan Care Travel", "/medical-tourism"], ["Crisis Support", "/medical-tourism/crisis-support"], ["Find Professionals", "/directory"]] },
  { shortDescription: "Accessible care, wellbeing & safety", description: "Accessible care, wellbeing, life transitions, and safety-support pathways for men with disabilities.", icon: Stethoscope, color: "oklch(0.46 0.13 235)", bg: "oklch(0.95 0.03 235)", links: [["Accessible Care", "/mens-health"], ["Crisis Support", "/mens-health/crisis-support"], ["Find Professionals", "/directory?type=Professional"]] },
  { shortDescription: "Accessible care, autonomy & safety", description: "Accessible preventive care, wellbeing, autonomy, and safety-support pathways for women with disabilities.", icon: Heart, color: "oklch(0.58 0.15 345)", bg: "oklch(0.97 0.03 345)", links: [["Accessible Care", "/womens-health"], ["Crisis Support", "/womens-health/crisis-support"], ["Find Professionals", "/directory?type=Professional"]] },
  { shortDescription: "Inclusive ways to contribute locally", description: "Find inclusive opportunities, contribute skills, and connect with disability organizations.", icon: Star, color: "oklch(0.55 0.15 140)", bg: "oklch(0.96 0.03 140)", links: [["Find Opportunities", "/volunteers"], ["Get Involved", "/get-involved"], ["Events", "/events"]] },
  { shortDescription: "Clear, caring lessons for young learners", description: "Child-friendly history guides, family learning support, age-aware questions, and book resources.", icon: Landmark, color: "oklch(0.48 0.13 250)", bg: "oklch(0.95 0.03 250)", links: [["What Was 9/11?", "/history/what-was-9-11"], ["History Books", "/history#history-books"], ["Learning Together", "/history#learning-promise"]] },
];

if (COMMUNITY_HUB_REGISTRY.length !== HUB_PRESENTATION.length) {
  throw new Error("Community hub registry and presentation data must stay aligned.");
}

/** Canonical public hub order with client-only presentation metadata. */
export const COMMUNITY_HUBS: CommunityHub[] = COMMUNITY_HUB_REGISTRY.map((hub, index) => ({
  ...hub,
  ...HUB_PRESENTATION[index],
}));
