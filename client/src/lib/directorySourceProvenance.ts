export type DirectorySourceCandidate = {
  address?: unknown;
  sourceUrl?: unknown;
  website?: unknown;
};

/**
 * A public source page must be retained with any displayed numbered service
 * address. This prevents the directory from presenting imported locality data
 * as a verified street address.
 */
export function hasSourceBackedStreetAddress(
  listing: DirectorySourceCandidate,
): listing is DirectorySourceCandidate & { address: string; sourceUrl: string } {
  const address = typeof listing.address === "string" ? listing.address.trim() : "";
  const sourceUrl = typeof listing.sourceUrl === "string" ? listing.sourceUrl.trim() : "";
  return address.length >= 6 && /\d/.test(address) && /^https?:\/\//i.test(sourceUrl);
}

/**
 * The same retained public source page is the provenance record for a displayed
 * provider website. If either the verified address or source record is missing,
 * the card does not expose the website action.
 */
export function hasSourceBackedProviderWebsite(
  listing: DirectorySourceCandidate,
): listing is DirectorySourceCandidate & { address: string; sourceUrl: string; website: string } {
  const website = typeof listing.website === "string" ? listing.website.trim() : "";
  return hasSourceBackedStreetAddress(listing) && /^https?:\/\//i.test(website);
}

/** A recorded website is useful even when address provenance is absent.
 * This validates a navigable URL, not ownership, freshness, or endorsement.
 * Street addresses and numeric distances still use their stricter evidence gate.
 */
export function getRecordedProviderWebsite(listing: DirectorySourceCandidate): string | null {
  if (typeof listing.website !== "string") return null;
  const value = listing.website.trim();
  if (!/^https?:\/\//i.test(value)) return null;
  try {
    const url = new URL(value);
    return url.hostname && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
