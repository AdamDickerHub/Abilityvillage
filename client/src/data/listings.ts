// Ability Village Full Listings — Real organizations and professionals
// Sources: Firecrawl scraping + Google Places API + curated from official directories
// Last updated: 2026-07-21
// Split into chunks to avoid TypeScript TS2590 union complexity limit

export type { Listing } from './listingTypes';
import { listingsChunk1 } from './listingsChunk1';
import { listingsChunk2 } from './listingsChunk2';
import { listingsChunk3 } from './listingsChunk3';
import { listingsChunk4 } from './listingsChunk4';
import { listingsChunk5 } from './listingsChunk5';
import { listingsChunk6 } from './listingsChunk6';
import { listingsChunk7 } from './listingsChunk7';
import type { Listing } from './listingTypes';

export const listings: Listing[] = [
  ...listingsChunk1,
  ...listingsChunk2,
  ...listingsChunk3,
  ...listingsChunk4,
  ...listingsChunk5,
  ...listingsChunk6,
  ...listingsChunk7,
];

export { CATEGORIES, REGION_LABELS, REGION_COUNTS, type RegionInfo } from './listingMeta';
