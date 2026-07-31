// Special Needs Directory — Listing type definition
// Sources: Firecrawl scraping + Google Places API + curated from official directories
// Last updated: 2026-07-21

export interface Listing {
  id: string;
  name: string;
  type?: string;
  category: string;
  region: 'usa' | 'canada' | 'uk' | 'europe' | 'africa' | 'south-america' | 'middle-east' | 'asia-pacific' | 'central-america' | 'caribbean';
  country: string;
  city: string;
  state: string;
  phone: string;
  website: string;
  description: string;
  conditions?: string[];
  services?: string[];
  email?: string;
  logo?: string;
  source_url?: string;
  verified: boolean;
  featured?: boolean;
  rating: number;
  reviews: number;
  specialties?: string[];
  insurance?: string[];
  languages?: string[];
  address?: string;
}
