import { sql } from "drizzle-orm";

// Ability Village's public Resource Alignment Policy excludes Autism Speaks from
// directory discovery. Keep any legacy import rows out of public search, direct
// detail responses, and public counts without destructively purging audit history.
export const publicAutismSpeaksExclusion = sql`LOWER(name) NOT LIKE '%autism speaks%'
  AND LOWER(COALESCE(website, '')) NOT LIKE '%autismspeaks.org%'
  AND LOWER(COALESCE(sourceUrl, '')) NOT LIKE '%autismspeaks.org%'`;

/** The base visibility rule every public listing passes (same as directory search). */
export const PUBLIC_LISTING_WHERE = sql`id REGEXP '^[0-9]+$'
  AND TRIM(COALESCE(name, '')) <> '' AND TRIM(COALESCE(category, '')) <> '' AND TRIM(COALESCE(country, '')) <> ''
  AND (TRIM(COALESCE(city, '')) <> '' OR TRIM(COALESCE(state, '')) <> '' OR TRIM(COALESCE(address, '')) <> '')
  AND LOWER(TRIM(COALESCE(type, ''))) IN ('professional', 'provider', 'clinic', 'practice', 'organization', 'organisation', 'nonprofit', 'non-profit')
  AND ${publicAutismSpeaksExclusion}`;

/** A listing page is worth indexing when it carries a way to reach the provider or a real description. */
export const LISTING_PAGE_INDEXABLE = sql`(TRIM(COALESCE(phone, '')) <> '' OR TRIM(COALESCE(website, '')) <> '' OR CHAR_LENGTH(TRIM(COALESCE(description, ''))) >= 40)`;

