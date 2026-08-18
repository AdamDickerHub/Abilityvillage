export type HubFeaturedResource = {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export const DEFAULT_HUB_FEATURED_RESOURCES: Record<string, HubFeaturedResource> = {
  "/parents": { title: "Caregiver Breathing Room Plan", description: "A private, printable way to name what is heavy, explore respite support, and choose a manageable next step.", href: "/tools/caregiver-respite-planner", ctaLabel: "Open caregiver plan" },
  "/caregivers": { title: "Caregiver Breathing Room Plan", description: "Plan a realistic break, organize respite questions, and identify the support circle that can help.", href: "/tools/caregiver-respite-planner", ctaLabel: "Open caregiver plan" },
  "/funding": { title: "Funding Pathway Finder", description: "Use a non-determinative guide to organize questions and find relevant funding, benefits, or appeal resources.", href: "/tools/funding-pathway-finder", ctaLabel: "Explore funding paths" },
  "/education": { title: "IEP, 504 & Transition Template", description: "Prepare questions, priorities, and notes for an education or transition-planning conversation.", href: "/tools/education-planning-template", ctaLabel: "Open education template" },
  "/self-advocates": { title: "Independent Living: Work & Home Plan", description: "A private worksheet for exploring employment, housing, daily supports, and your next independent-living steps.", href: "/tools/independent-living-plan", ctaLabel: "Open independent-living plan" },
  "/housing": { title: "Housing Comparison Planner", description: "Compare possible living arrangements and record the questions that matter to you.", href: "/tools/housing-comparison-planner", ctaLabel: "Compare housing options" },
  "/foster-care": { title: "Life After Foster Care Plan", description: "A private worksheet for organizing transition questions, records, goals, and the next steps after foster care.", href: "/tools/foster-care-transition-plan", ctaLabel: "Open transition plan" },
  "/dentistry": { title: "Find inclusive dental support", description: "Start a country-first search for sensory-aware, accessible dental care and disability support near you.", href: "/directory?q=inclusive%20dentistry", ctaLabel: "Search dental support" },
  "/advocates": { title: "Benefits Appeal-Readiness Toolkit", description: "Organize records, questions, and next steps before asking for a review or appeal.", href: "/benefits/appeal-readiness", ctaLabel: "Prepare for a review" },
  "/veterans": { title: "Veterans Benefits Guide", description: "Find practical starting points for Veterans benefits, records, support, and next steps.", href: "/veterans/benefits-guide", ctaLabel: "Open Veterans guide" },
  "/technology": { title: "Functional-Needs Guide", description: "Start with a functional goal and build questions about assistive technology, access, and daily life.", href: "/tools/assistive-technology-needs-guide", ctaLabel: "Explore functional needs" },
  "/medical-tourism": { title: "Specialty care travel planning", description: "Prepare questions about records, access, costs, travel, and aftercare before considering specialty care travel.", href: "/medical-tourism", ctaLabel: "Explore travel planning" },
  "/mens-health": { title: "Men’s Health Crisis Support", description: "Find crisis and safety-support information, plus practical health-navigation next steps.", href: "/mens-health/crisis-support", ctaLabel: "Open crisis support" },
  "/womens-health": { title: "Women’s Health Crisis Support", description: "Find safety-support information and accessible health-navigation next steps.", href: "/womens-health/crisis-support", ctaLabel: "Open crisis support" },
  "/volunteers": { title: "Find volunteer opportunities", description: "Start a country-first search for disability organizations, inclusive programs, and volunteer roles near you.", href: "/directory?q=disability%20volunteer", ctaLabel: "Find opportunities" },
};
