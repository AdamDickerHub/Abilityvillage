/** Discovery topics match existing published text; they do not assert eligibility,
 * funding availability, care suitability, or insurance coverage. */
export const DIRECTORY_RESOURCE_TOPICS = [
  { value: "grants_financial", label: "Grants & financial assistance", terms: ["grant", "financial assistance", "financial aid", "financial support", "funding", "scholarship", "benefits assistance"] },
  { value: "therapy", label: "Therapy & rehabilitation", terms: ["therapy", "therapist", "rehabilitation", "counseling", "counselling"] },
  { value: "education", label: "Education & learning", terms: ["education", "school", "learning support", "tutoring", "tutor", "early intervention"] },
  { value: "legal_advocacy", label: "Legal help & advocacy", terms: ["legal", "advocacy", "advocate", "disability rights"] },
  { value: "housing", label: "Housing & independent living", terms: ["housing", "independent living", "supported living", "residential support", "home modification"] },
  { value: "employment", label: "Employment & vocational support", terms: ["employment", "vocational", "job training", "job placement", "supported work"] },
  { value: "equipment", label: "Equipment & assistive technology", terms: ["equipment", "assistive technology", "mobility aid", "wheelchair", "communication device"] },
  { value: "respite", label: "Respite & caregiver support", terms: ["respite", "caregiver support", "carer support", "short break"] },
] as const;

export type DirectoryResourceTopic = typeof DIRECTORY_RESOURCE_TOPICS[number]["value"];
export const DIRECTORY_RESOURCE_TOPIC_VALUES = DIRECTORY_RESOURCE_TOPICS.map(topic => topic.value) as [DirectoryResourceTopic, ...DirectoryResourceTopic[]];

export function normalizeDirectoryResourceTopic(value: string | null | undefined): DirectoryResourceTopic | "" {
  const normalized = value?.trim().toLowerCase();
  return DIRECTORY_RESOURCE_TOPIC_VALUES.find(topic => topic === normalized) ?? "";
}
