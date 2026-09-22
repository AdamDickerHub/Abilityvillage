export type DirectoryPresentationListing = {
  specialties?: unknown;
  category?: unknown;
  type?: unknown;
};

export function readPublishedSpecialties(value: unknown): string[] {
  const raw = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? (() => {
          try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed) ? parsed : [value];
          } catch {
            return value.split(/[;,]/);
          }
        })()
      : [];

  return Array.from(new Set(raw
    .filter((item): item is string => typeof item === "string")
    .map(item => item.trim())
    .filter(Boolean)));
}

/**
 * Prefer the first specialty published for an individual directory record.
 * Generic directory types such as "Professional" describe a search scope, not
 * the person’s practice area, so they are deliberately not used as the label.
 */
export function getPrimarySpecialty(listing: DirectoryPresentationListing): string {
  const [specialty] = readPublishedSpecialties(listing.specialties);
  if (specialty) return specialty;

  const category = typeof listing.category === "string" ? listing.category.trim() : "";
  if (category && !/^(professional|organization)$/i.test(category)) return category;

  return listing.type === "Organization" ? "Support organization" : "Healthcare provider";
}
