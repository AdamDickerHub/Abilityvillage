export const VETERANS_BADGE_IMAGE = "/manus-storage/veterans-partner-supporter-badge_695956d4.png";
export const VETERANS_BADGE_TARGET = "https://abilityvillage.com/veterans";
export const VETERANS_DIRECTORY_SUBMISSION_PATH = "/veterans/directory/submit";

export const VETERANS_ORGANIZATION_TYPES = [
  "Nonprofit", "Government agency", "Veterans Service Organization (VSO)", "Peer-led group",
  "Healthcare or counseling practice", "Business", "Faith-based organization", "Community organization", "Other",
] as const;

export const VETERANS_MILITARY_CONNECTIONS = [
  "Veteran-owned", "Veteran-led", "Veteran-founded", "Partially Veteran-owned",
  "Military spouse-owned", "Military spouse-led", "Not Veteran- or military-family-owned", "Not applicable",
] as const;

export const VETERANS_MILITARY_BRANCHES = [
  "Army", "Marine Corps", "Navy", "Air Force", "Space Force", "Coast Guard", "National Guard / Reserve", "Multiple branches", "Not applicable",
] as const;

export const VETERANS_SERVICE_ERAS = [
  "World War II", "Korean War", "Vietnam War", "Gulf War", "Post-9/11", "Peacetime service", "Multiple eras", "Not applicable",
] as const;

export const VETERANS_BENEFIT_CATEGORIES = [
  "VA health care", "VA disability compensation", "VA education / GI Bill", "VA home loan", "Caregiver support", "Employment / transition", "Housing / homelessness prevention", "Legal / discharge support", "Financial / emergency assistance", "Mental health / crisis support", "Other benefit navigation",
] as const;

export const VETERANS_AUDIENCES = [
  "Veterans", "Active-duty service members", "National Guard / Reserve", "Military spouses or partners",
  "Veteran spouses or partners", "Caregivers", "Children and military families", "Gold Star families",
  "Women Veterans", "LGBTQ+ Veterans", "Veterans with disabilities", "Neurodivergent Veterans",
  "Older Veterans", "Homeless or housing-insecure Veterans", "Justice-involved Veterans",
  "Survivors of MST / sexual assault", "Survivors of domestic abuse", "Other",
] as const;

export const VETERANS_SERVICE_TYPES = [
  "Peer support / support groups", "Mental health / PTSD / trauma support", "TBI / brain injury",
  "Military Sexual Trauma", "Domestic violence / sexual abuse", "Suicide prevention / crisis support",
  "Substance-use recovery", "Healthcare navigation", "Disability and accessibility support", "Caregiver support",
  "Employment / career transition", "Entrepreneurship", "Education / training", "Housing / homelessness prevention",
  "Emergency financial assistance", "Food / utilities / basic needs", "Transportation", "Legal assistance",
  "VA claims / benefits support", "Financial counseling", "Family / marriage / parenting support",
  "Adaptive recreation / service animals", "Faith / spiritual support", "Social connection / retreats / community",
  "Purpose / identity after service", "Other",
] as const;

export const VETERANS_SERVICE_AREAS = ["Nationwide", "Multiple states", "Statewide", "Regional", "County / local community"] as const;
export const VETERANS_DELIVERY_MODES = ["Virtual / online", "In person", "Hybrid"] as const;
export const VETERANS_COST_OPTIONS = ["Free", "Sliding scale", "Insurance accepted", "VA / community-care eligible", "Membership fee", "Paid service", "Financial assistance available"] as const;
export const VETERANS_ELIGIBILITY_OPTIONS = ["Open to all Veterans", "Specific discharge status required", "Service-connected disability required", "VA enrollment required", "Combat Veteran only", "Specific era / conflict", "Specific disability or condition", "Caregiver / family eligibility", "No special eligibility", "Other"] as const;
export const VETERANS_REFERRAL_OPTIONS = ["Self-referral", "Phone", "Email", "Online application", "Walk-in", "VA referral", "Medical referral", "VSO referral", "Other"] as const;
export const VETERANS_EMERGENCY_SUPPORTS = ["Emergency assistance", "Same-day help", "Crisis line", "Emergency housing", "Emergency financial assistance", "Food", "Transportation", "Safety planning", "Other urgent support"] as const;
export const VETERANS_ACCESSIBILITY_FEATURES = ["Wheelchair accessible", "Sensory-friendly", "ASL / interpreter available", "Captioning", "Virtual option", "Service animals allowed", "Cognitive / communication accommodations", "Other accommodations"] as const;

export const VETERANS_SUBMISSION_STATUSES = ["pending_review", "under_review", "approved", "rejected"] as const;
export type VeteransSubmissionStatus = (typeof VETERANS_SUBMISSION_STATUSES)[number];

export function humanizeVeteransDirectoryValue(value: string): string {
  return value.replaceAll("_", " ").replace(/\b\w/g, letter => letter.toUpperCase());
}
