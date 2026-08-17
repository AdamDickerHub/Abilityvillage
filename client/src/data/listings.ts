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

export const CATEGORIES = [
  'All',
  'Autism Support',
  'ADHD Support',
  'Down Syndrome',
  'Cerebral Palsy',
  'Hearing Loss',
  'Visual Impairment',
  'Intellectual Disability',
  'Learning Disability',
  'Mental Health',
  'Physical Disability',
  'Speech Therapy',
  'Occupational Therapy',
  'Physical Therapy',
  'Behavioral Therapy',
  'Special Education',
  'Disability Services',
  'Rehabilitation',
  'Legal Advocate',
  'Caregiver Support',
  'Support Group',
  'Assistive Technology',
  'Multiple Sclerosis',
  'Muscular Dystrophy',
  'Epilepsy',
  'Spina Bifida',
  'Fragile X',
  'Prader-Willi',
  'Tourette Syndrome',
  'Veterans Support',
  'Foster Care',
  'Early Intervention',
  'Inclusive Dentistry',
  'Coaching',
];

export interface RegionInfo {
  flag: string;
  label: string;
  description: string;
  count: number;
}

const _listings = listings;

export const REGION_LABELS: Record<string, RegionInfo> = {
  usa: {
    flag: '🇺🇸',
    label: 'United States',
    description: 'All 50 states covered',
    get count() { return _listings.filter(l => l.region === 'usa').length; },
  },
  canada: {
    flag: '🇨🇦',
    label: 'Canada',
    description: 'All provinces & territories',
    get count() { return _listings.filter(l => l.region === 'canada').length; },
  },
  uk: {
    flag: '🇬🇧',
    label: 'United Kingdom',
    description: 'England, Scotland, Wales, NI',
    get count() { return _listings.filter(l => l.region === 'uk').length; },
  },
  europe: {
    flag: '🇪🇺',
    label: 'Europe',
    description: '27+ EU countries + more',
    get count() { return _listings.filter(l => l.region === 'europe').length; },
  },
  africa: {
    flag: '🌍',
    label: 'Africa',
    description: '54 countries across the continent',
    get count() { return _listings.filter(l => l.region === 'africa').length; },
  },
  'south-america': {
    flag: '🌎',
    label: 'South America',
    description: '12 countries, all states & provinces',
    get count() { return _listings.filter(l => l.region === 'south-america').length; },
  },
  'middle-east': {
    flag: '🌙',
    label: 'Middle East',
    description: '18 countries across the region',
    get count() { return _listings.filter(l => l.region === 'middle-east').length; },
  },
  'asia-pacific': {
    flag: '🌏',
    label: 'Asia-Pacific',
    description: '20+ countries incl. Australia & NZ',
    get count() { return _listings.filter(l => l.region === 'asia-pacific').length; },
  },
  'central-america': {
    flag: '🌎',
    label: 'Central America',
    description: 'Mexico, Costa Rica, Guatemala & more',
    get count() { return _listings.filter(l => l.region === 'central-america').length; },
  },
  'caribbean': {
    flag: '🏝️',
    label: 'Caribbean',
    description: 'Jamaica, Trinidad, Dominican Republic & more',
    get count() { return _listings.filter(l => l.region === 'caribbean').length; },
  },
};

export const REGION_COUNTS: Record<string, number> = {
  usa: _listings.filter(l => l.region === 'usa').length,
  canada: _listings.filter(l => l.region === 'canada').length,
  uk: _listings.filter(l => l.region === 'uk').length,
  europe: _listings.filter(l => l.region === 'europe').length,
  africa: _listings.filter(l => l.region === 'africa').length,
  'south-america': _listings.filter(l => l.region === 'south-america').length,
  'middle-east': _listings.filter(l => l.region === 'middle-east').length,
  'asia-pacific': _listings.filter(l => l.region === 'asia-pacific').length,
  'central-america': _listings.filter(l => l.region === 'central-america').length,
  'caribbean': _listings.filter(l => l.region === 'caribbean').length,
};
