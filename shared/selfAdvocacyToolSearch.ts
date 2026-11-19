import {
  SELF_ADVOCACY_LEARNING_ROOT,
  SELF_ADVOCACY_PRACTICAL_TOOLS,
  type SelfAdvocacyLearningItem,
} from "./selfAdvocacyLearning";

export const PRACTICAL_TOOL_CATEGORIES = [
  { id: "all", label: "All tools" },
  { id: "housing", label: "Housing & daily support" },
  { id: "boundaries", label: "Boundaries & communication" },
  { id: "meetings", label: "Meetings & follow-up" },
  { id: "workplace", label: "Workplace accommodations" },
  { id: "medical", label: "Medical appointments" },
] as const;

export type PracticalToolCategory = (typeof PRACTICAL_TOOL_CATEGORIES)[number]["id"];

type ToolMetadata = {
  category: Exclude<PracticalToolCategory, "all">;
  keywords: readonly string[];
};

export const PRACTICAL_TOOL_SEARCH_METADATA: Readonly<Record<string, ToolMetadata>> = {
  "housing-support": {
    category: "housing",
    keywords: ["housing", "home", "living", "daily support", "independent living", "sensory needs"],
  },
  "boundaries-conversation": {
    category: "boundaries",
    keywords: ["boundaries", "boundary", "saying no", "consent", "communication", "relationships"],
  },
  "meeting-preparation": {
    category: "meetings",
    keywords: ["meetings", "meeting", "agenda", "follow up", "follow-up", "preparation", "questions"],
  },
  "workplace-accommodation": {
    category: "workplace",
    keywords: ["workplace", "work", "job", "employment", "employer", "accommodations", "adjustments"],
  },
  "medical-communication": {
    category: "medical",
    keywords: ["medical", "appointment", "appointments", "doctor", "doctors", "healthcare", "health care", "clinic"],
  },
};

export function normalizePracticalToolSearch(value: string): string {
  return value.normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase().replace(new RegExp("[^\\p{L}\\p{N}]+", "gu"), " ").trim().replace(/\s+/g, " ");
}

export function normalizePracticalToolCategory(value: string): PracticalToolCategory {
  return PRACTICAL_TOOL_CATEGORIES.some(category => category.id === value)
    ? value as PracticalToolCategory
    : "all";
}

export function getPracticalToolCategory(id: string): PracticalToolCategory {
  return PRACTICAL_TOOL_SEARCH_METADATA[id]?.category ?? "all";
}

/** Search authored tool content only, never edited worksheet entries or related-page content. */
function toolSearchText(tool: SelfAdvocacyLearningItem): string {
  const metadata = PRACTICAL_TOOL_SEARCH_METADATA[tool.id];
  const label = PRACTICAL_TOOL_CATEGORIES.find(category => category.id === metadata?.category)?.label ?? "";
  return normalizePracticalToolSearch([
    tool.title, tool.summary, ...tool.intro,
    ...tool.sections.flatMap(section => [section.title, ...section.paragraphs]),
    tool.activityTitle, ...tool.steps, ...tool.tips, ...tool.prompts,
    label, ...(metadata?.keywords ?? []),
  ].join(" "));
}

export function filterPracticalTools(
  query = "",
  category: PracticalToolCategory | string = "all",
): SelfAdvocacyLearningItem[] {
  const selected = normalizePracticalToolCategory(category);
  const terms = normalizePracticalToolSearch(query).split(" ").filter(Boolean);
  return SELF_ADVOCACY_PRACTICAL_TOOLS.filter(tool => {
    if (selected !== "all" && getPracticalToolCategory(tool.id) !== selected) return false;
    const text = toolSearchText(tool);
    return terms.every(term => text.includes(term));
  });
}

/** Counts honor the search, but not the currently selected category. */
export function practicalToolCategoryCounts(query = ""): Record<PracticalToolCategory, number> {
  const matches = filterPracticalTools(query);
  return Object.fromEntries(PRACTICAL_TOOL_CATEGORIES.map(category => [
    category.id,
    category.id === "all" ? matches.length : matches.filter(tool => getPracticalToolCategory(tool.id) === category.id).length,
  ])) as Record<PracticalToolCategory, number>;
}

export function practicalToolHref(id: string): string {
  return SELF_ADVOCACY_PRACTICAL_TOOLS.some(tool => tool.id === id)
    ? `${SELF_ADVOCACY_LEARNING_ROOT}#tool-${id}`
    : `${SELF_ADVOCACY_LEARNING_ROOT}#practical-tools`;
}
