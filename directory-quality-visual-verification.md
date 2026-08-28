# Directory Quality Visual Verification

## Observation recorded August 28, 2026

The New York published-sedation directory route previously displayed the same **186 mi away** label on many clinics. The review found that these source-based records frequently carry a New York state value but no confirmed street address or city. A city/state geocode therefore produced one generic distance, not a clinic-specific value.

The pending repair now suppresses a distance label unless the record has a distinct source-backed street address, while preserving a clear location label. It also replaces the narrow card header that clipped provider names with a stacked, readable clinic card.

## Next verification

The New York published-sedation route was reviewed at 1280px and 390px on August 28, 2026. Provider names now use the full card width, no shared state-level mileage appears on the cards, and the page shows New York-only provider records in the Professional section. The mobile heading and location selector wrap without horizontal clipping.

The healthcare-intent route was also reviewed at 390px. It renders a **Healthcare Professional Directory** heading before a detected or explicit location is available; after IP detection settles, the same heading will receive its detected state/country prefix. Explicit state, country, and city directory filters always remain higher priority than IP detection.
