export type CommunityHubRecord = {
  id: string;
  label: string;
  href: string;
};

/**
 * Single source of truth for the public Community architecture. Client-facing
 * presentation data can extend these records, but count, label, and canonical
 * path must originate here for navigation, metadata, and sitemap parity.
 */
export const COMMUNITY_HUB_REGISTRY: readonly CommunityHubRecord[] = [
  { id: "parents", label: "Parents & Families", href: "/parents" },
  { id: "caregivers", label: "Caregivers", href: "/caregivers" },
  { id: "funding", label: "Funding & Grants", href: "/funding" },
  { id: "education", label: "Education Hub", href: "/education" },
  { id: "self-advocates", label: "Self-Advocates", href: "/self-advocates" },
  { id: "housing", label: "Housing Hub", href: "/housing" },
  { id: "foster-care", label: "Foster Care Hub", href: "/foster-care" },
  { id: "dentistry", label: "Dentistry Hub", href: "/dentistry" },
  { id: "advocates", label: "Advocates & Legal", href: "/advocates" },
  { id: "veterans", label: "Veterans Hub", href: "/veterans" },
  { id: "technology", label: "Assistive Technology", href: "/technology" },
  { id: "medical-tourism", label: "Medical Tourism", href: "/medical-tourism" },
  { id: "mens-health", label: "Men’s Health", href: "/mens-health" },
  { id: "womens-health", label: "Women’s Health", href: "/womens-health" },
  { id: "volunteers", label: "Volunteers", href: "/volunteers" },
  { id: "history", label: "History Hub", href: "/history" },
];

export const COMMUNITY_HUB_COUNT = COMMUNITY_HUB_REGISTRY.length;
