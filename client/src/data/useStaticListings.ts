import { useEffect, useState } from "react";
import type { Listing } from "./listingTypes";

// The static listings are about 1 MB, so pages load them after first paint.
const EMPTY: Listing[] = [];
let loaded: Listing[] | null = null;
let loading: Promise<Listing[]> | null = null;

export function loadStaticListings(): Promise<Listing[]> {
  if (loaded) return Promise.resolve(loaded);
  loading ??= import("./listings").then(module => (loaded = module.listings));
  return loading;
}

export function useStaticListings(): Listing[] {
  const [listings, setListings] = useState<Listing[]>(loaded ?? EMPTY);
  useEffect(() => {
    if (loaded) return;
    let active = true;
    loadStaticListings().then(list => { if (active) setListings(list); }).catch(() => undefined);
    return () => { active = false; };
  }, []);
  return listings;
}
