export type NonBookProductImage = {
  src: string;
  alt: string;
};

const IMAGES = {
  dailyLiving: {
    src: "/manus-storage/adaptive-daily-living-tools_c7672088.png",
    alt: "Adaptive daily-living tools including an easy-grip utensil, reacher, pill organizer, and non-slip mat",
  },
  sensory: {
    src: "/manus-storage/sensory-support-tools_4ac94a7a.png",
    alt: "Sensory support tools including earmuffs, a weighted lap pad, and fidget items",
  },
  oralCare: {
    src: "/manus-storage/adaptive-oral-care-tools_a6109f.png",
    alt: "Adaptive oral-care tools including a large-grip toothbrush and toothbrush holder",
  },
  mobility: {
    src: "/manus-storage/mobility-home-safety-tools_8d327d7e.png",
    alt: "Mobility and home-safety tools including a cane, grab bar, threshold ramp, and night light",
  },
  communication: {
    src: "/manus-storage/communication-planning-tools_3c8c0bca.png",
    alt: "Communication tablet and planning tools arranged on a desk",
  },
} satisfies Record<string, NonBookProductImage>;

export function getNonBookProductImage(query: string): NonBookProductImage | undefined {
  const normalized = query.toLowerCase();
  if (/(tooth|dental|oral)/.test(normalized)) return IMAGES.oralCare;
  if (/(ramp|grab bar|mobility|cane|fall|home modification|safety)/.test(normalized)) return IMAGES.mobility;
  if (/(sensory|noise|weighted|fidget|calm)/.test(normalized)) return IMAGES.sensory;
  if (/(aac|communication|planner|organizer|document|binder|iep|benefit|funding|travel|record)/.test(normalized)) return IMAGES.communication;
  if (/(adaptive|daily living|caregiver|respite|assistive|independent living)/.test(normalized)) return IMAGES.dailyLiving;
  return undefined;
}
