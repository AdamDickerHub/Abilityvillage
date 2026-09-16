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
  { id: "parents", label: "Parents Resource Hub", href: "/parents" },
  { id: "caregivers", label: "Caregivers Resource Hub", href: "/caregivers" },
  { id: "funding", label: "Funding & Grants Resource Hub", href: "/funding" },
  { id: "education", label: "Education Resource Hub", href: "/education" },
  { id: "self-advocates", label: "Self-Advocates Resource Hub", href: "/self-advocates" },
  { id: "housing", label: "Housing Resource Hub", href: "/housing" },
  { id: "foster-care", label: "Foster Care Resource Hub", href: "/foster-care" },
  { id: "dentistry", label: "Dentistry Resource Hub", href: "/dentistry" },
  { id: "advocates", label: "Advocates & Legal Resource Hub", href: "/advocates" },
  { id: "veterans", label: "Veterans Resource Hub", href: "/veterans" },
  { id: "technology", label: "Assistive Technology Resource Hub", href: "/technology" },
  { id: "medical-tourism", label: "Medical Tourism Resource Hub", href: "/medical-tourism" },
  { id: "mens-health", label: "Men’s Health Resource Hub", href: "/mens-health" },
  { id: "womens-health", label: "Women’s Health Resource Hub", href: "/womens-health" },
  { id: "volunteers", label: "Volunteers Resource Hub", href: "/volunteers" },
  { id: "history", label: "History Resource Hub", href: "/history" },
];

export const COMMUNITY_HUB_COUNT = COMMUNITY_HUB_REGISTRY.length;
