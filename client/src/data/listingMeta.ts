// Directory categories and regions, kept apart from the listing data so pages that
// only need these names don't download every static listing.
// Region counts are for the static listings in ./listings; server/listingRegionCounts.test.ts keeps them in step.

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


export const REGION_LABELS: Record<string, RegionInfo> = {
  usa: {
    flag: '🇺🇸',
    label: 'United States',
    description: 'All 50 states covered',
    count: 58,
  },
  canada: {
    flag: '🇨🇦',
    label: 'Canada',
    description: 'All provinces & territories',
    count: 50,
  },
  uk: {
    flag: '🇬🇧',
    label: 'United Kingdom',
    description: 'England, Scotland, Wales, NI',
    count: 50,
  },
  europe: {
    flag: '🇪🇺',
    label: 'Europe',
    description: '27+ EU countries + more',
    count: 40,
  },
  africa: {
    flag: '🌍',
    label: 'Africa',
    description: '54 countries across the continent',
    count: 293,
  },
  'south-america': {
    flag: '🌎',
    label: 'South America',
    description: '12 countries, all states & provinces',
    count: 275,
  },
  'middle-east': {
    flag: '☪',
    label: 'Middle East',
    description: '18 countries across the region',
    count: 424,
  },
  'asia-pacific': {
    flag: '🌏',
    label: 'Asia-Pacific',
    description: '20+ countries incl. Australia & NZ',
    count: 812,
  },
  'central-america': {
    flag: '🌎',
    label: 'Central America',
    description: 'Mexico, Costa Rica, Guatemala & more',
    count: 23,
  },
  'caribbean': {
    flag: '🏝️',
    label: 'Caribbean',
    description: 'Jamaica, Trinidad, Dominican Republic & more',
    count: 23,
  },
};

export const REGION_COUNTS: Record<string, number> = Object.fromEntries(Object.entries(REGION_LABELS).map(([key, info]) => [key, info.count]));
