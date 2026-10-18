# Global-03 — Find Help, Directory, professionals, organizations, and location flow

**Area:** Find Help, Directory, professionals, organizations, and location flow  
**Repository reviewed:** `/home/ubuntu/abilityhub`  
**Evidence reviewed:** `client/src/pages/FindHelp.tsx`, `client/src/pages/Directory.tsx`, `client/src/pages/Professionals.tsx`, `client/src/contexts/GeoContext.tsx`, `client/src/components/CountrySelector.tsx`, `client/src/data/locationHierarchy.ts`, `client/src/lib/directoryLocation.ts`, `client/src/App.tsx`, directory/location tests, and the supplied sitewide brief.  
**Review constraint:** Inspection only; no application code or live data changed.

## Executive summary

The site has three public discovery surfaces for substantially overlapping work: `/find-help`, `/directory`, and `/professionals`. `/find-help` is a broad catalogue-like landing page that repeats hubs, regions, professional types, tools, crisis help, and listing CTAs. `/professionals` is a second professional-only finder with a different data/query model, a US-only state selector, and a default `NY` state. `/directory` is the more complete public destination: it supports professionals and organizations, source-backed filters, region/country/state/city scope, map/list views, and authenticated saved-location distance labels. The brief calls for one clear **Find Local Support** destination, consolidation rather than another homepage/catalogue, working destinations only, and a shared location preference.

The strongest IA recommendation is to **retain `/directory` as the canonical local-support catalogue and preserve `/find-help` as a stable URL only while reorganizing it into a short decision page**. Its professional-type and region cards should deep-link into canonical Directory queries, while the duplicate `/professionals` experience should be reviewed for merge/redirect after query compatibility is confirmed. Do not make a selected country imply localized guides: `GeoContext` detects and stores a broad region, but most content pages do not consume that value as localization.

## Current information architecture and working destinations

### Public routes

| Destination | Current role | Evidence and assessment |
|---|---|---|
| `/find-help` | Broad “Find the Help You Need” page | Registered in `App.tsx`; renders search, regions, professional types, hubs, tools/resources, crisis banner, and list/sponsor CTA. It is functional but behaves like a second homepage/catalogue. |
| `/directory` | Canonical broad directory | Registered in `App.tsx` as `DirectoryPage`; DB-backed search plus static fallback, professional/organization type, condition/service/profession filters, location scope, map/list, source-backed listing details, and submission/claim actions. Best fit for “Find Local Support.” |
| `/professionals` | Separate professional-only directory | Registered in `App.tsx` as `ProfessionalsPage`; tRPC professional query, specialty/state/search filters, pagination, and “Browse Full Directory” link back to `/directory`. It overlaps `/directory?type=Professional` but has a different query/data presentation and default state. |
| `/hubs` and `/support-hubs` | Hub directory | Both registered to `SupportHubs`. `/find-help` links individual hubs and does not need to replicate a hub directory if the sitewide navigation exposes `/hubs`. |
| `/list-your-practice` | Provider/organization submission | Registered and linked from `/find-help`; the form has location selection and tests cover region changes. Keep distinct from visitor local-support discovery. |
| `/claim-listing` and `/claim-listing/:id` | Listing ownership/claim flow | Referenced by listing cards and `/professionals`; commercial/ownership action, not a local-support browsing destination. |
| `/crisis` and `tel:988` | Crisis help | `/crisis` is registered and the direct 988 telephone link works as a US crisis action, but a global Find Help page must label US-specific crisis coverage and offer local emergency alternatives rather than imply 988 is universal. |

### FindHelp page composition

`FindHelp.tsx` hard-codes:

- search and popular terms that navigate to `/directory?q=...`;
- eight professional-type cards to `/directory?type=...`;
- ten region cards to `/directory?region=...`, with hard-coded listing counts;
- twelve hub cards to individual hub URLs;
- eight “Tools & Resources” cards, including `/events`, `/support-groups`, `/conditions`, and tools;
- a crisis banner and `/crisis` link;
- “List Your Practice / Organization” and “Become a Sponsor” CTAs.

Most card destinations are registered routes. The page’s internal anchor navigation (`#professionals`, `#regions`, `#hubs`, `#tools`, `#crisis`, `#list`) is valid within the page. The structural problem is not lack of links: it is that the page repeats the roles of `/hubs`, `/resources`, `/directory`, and the professional finder in one long catalogue. The brief explicitly says not to turn each main destination into another homepage.

## Findings

### F1 — `/directory` and `/professionals` duplicate the same visitor job

**Evidence:** `FindHelp.tsx` sends “All Professionals” to `/professionals`, while its professional cards send users to `/directory?type=...`. `Professionals.tsx` describes a 28,000+ professional directory, queries `trpc.directory.search` with `type: "Professional"`, and offers “Browse Full Directory” to `/directory`. `Directory.tsx` itself has professional-only state, specialty/profession, condition, insurance, language, age, visit, availability, radius and location filters and labels itself as a professional directory when scoped.

**Risk:** A visitor can reasonably ask whether `/professionals` and `/directory?type=Professional` contain the same listings, count, filters, verification, source provenance, and location semantics. They do not present the same scope: `/professionals` is US-state-oriented and starts with `NY`; `/directory` is global/region-aware and includes organizations. This is duplicate navigation and a misleading choice, not useful breadth.

**Action — merge/review, then redirect if compatible:** Make `/directory?type=Professional` the canonical professional destination. Preserve `/professionals` as a URL during migration, but review existing inbound links, query parameters (`state`, `specialty`, `q`), SEO/canonical behavior, and any analytics before a redirect. If redirecting, map `state`/`q`/supported specialties into Directory parameters without silently dropping meaning. If a separate landing page is retained, make it a short explanation that sends to the canonical Directory rather than a second results UI.

### F2 — FindHelp is a duplicate catalogue/homepage pattern

**Evidence:** The page repeats hubs, regions, professional categories, tools, crisis content, and a listing CTA. It links to `/hubs` indirectly through individual hub cards while `/hubs` is already the explicit hub directory. The brief defines “Find Local Support” as a focused need/location destination and separately defines “Explore Our Hubs” and “Resources & Tools.”

**Action — reorganize, do not add another navigation layer:** Retain `/find-help` for URL continuity, rename its visitor-facing role to **Find Local Support**, and reduce it to: one search/location entry point, a clear Professionals/Organizations choice, a compact “browse by need” set, crisis access, and links to `/resources` and `/hubs` only where they help. Remove the full 12-card hub catalogue and the full tools catalogue from this page. Keep existing deep links from search and cards where they are working; use `/directory` as the single result destination.

### F3 — Organization navigation contains query values not normalized by the shared directory helper

**Evidence:** Footer links “Find Organizations” to `/directory?type=orgs`. `normalizeDirectoryListingType()` accepts `organization` and `professional`/`healthcare`, but not `orgs`; unknown values fall through to `"all"` unless a condition is present. Therefore the footer label promises an organization-only result but the query likely resolves to the full/all directory. This is a directly evidenced misleading destination. Footer also links “By Region” to `/directory?view=regions`, but the reviewed directory location helper and filter model use `region`, `country`, `state`, and `city`; no reviewed source establishes `view=regions` as a working mode.

**Action — redirect/fix destination (content/config review required):** Change the public link to the supported organization parameter (`/directory?type=Organization`, subject to the current parser’s exact casing) or create a deliberate compatibility normalization for `orgs`; verify with a browser test. Replace “By Region” with a known working `/directory` location entry point or a registered regional directory route. Do not expose query labels that have not been verified.

### F4 — Location semantics are split between URL filters, GeoContext, and a separate subregion preference

**Evidence:** `GeoContext` defaults to `all`, reads/writes `abilityhub_region`, performs an external IP lookup, and on first visit may set a broad detected region. It separately exposes detected country/state/city. `CountrySelector` writes a `abilityhub_subregion` object and navigates through `buildDirectoryLocationHref()`. That helper maps US state/Canadian province to `state`, country-level choices to `country`, and only an explicitly city-labelled third level to `city`; UK county/region choices are intentionally not sent as a city filter. `Directory.tsx` independently parses URL scope and has its own compact selector; it says “Your selected directory filters stay in control.”

**Good behavior to retain:** General browsing remains available without mandatory location entry; manual directory filters take precedence; tests cover URL location filters, country/city/service/condition combinations, and authenticated saved ZIP distance behavior.

**Risk/uncertainty:** The top-bar preference, URL state, and directory selector can diverge. A broad region selected in `GeoContext` is not automatically the same as a specific country/state/city URL scope. IP detection can silently set a broad region for first-time visitors, while the selected country/state values are only exposed as detected metadata unless a user confirms a directory selection. The brief requires one reusable location preference, but the current implementation has at least three state channels.

**Action — reorganize/review:** Treat URL filters as the authoritative state for a directory result; make the shared preference a reusable suggestion, not an implicit localization switch. Define one canonical serialization for region/country/state/city and have header and directory controls use it. Preserve “All regions” and manual browsing. Add visible copy explaining when location is detected versus selected, and that a selected country scopes directory results only unless a page explicitly has localized content.

### F5 — Region coverage and listing counts are presented more confidently than the reviewed source evidence supports

**Evidence:** `FindHelp.tsx` shows hard-coded region counts such as `29,000+` USA, `2,400+` Canada, and `3,100+` UK, while its hero/stats also says `39,000+`, `10` world regions and `100+` countries. `Professionals.tsx` says `28,000+` across all 50 states. `Directory.tsx` uses DB-backed results and source-backed filter counts, but the review did not establish that the FindHelp regional totals are generated from the same current query/source or that the numbers are synchronized.

**Action — review/no invention:** Remove or replace hard-coded totals unless they are generated from the same public source and have a defined refresh date. Prefer “Browse professionals and organizations by region” and live result counts after a query. Do not claim “verified,” “countries served,” or a precise total without a current source-backed definition. The brief specifically calls for removal of unsupported hard-coded totals.

### F6 — Global local-support framing is mixed with US-only or global-unsafe actions

**Evidence:** FindHelp presents ten world regions and says “all in one place,” but crisis copy directly says “Call 988,” and Professionals presents “all 50 states” while the broader Directory supports many regions. `GeoContext` uses region mappings for Europe, Africa, South America, Middle East, Asia-Pacific, Central America and Caribbean, but that does not prove equivalent guide or provider coverage. The footer disclaimer lists 911 (USA/Canada) and 999 (UK), again requiring regional context.

**Action — review and label:** Keep general browsing and directory coverage where it exists, but label US-specific crisis numbers, US state filters, benefits, school-law and veteran content. For non-US visitors, link to the relevant `/crisis` content or local emergency guidance only where it exists. Do not infer that IP-selected region localizes every guide.

### F7 — “Professional type” cards do not fully align with the directory’s supported filter vocabulary

**Evidence:** FindHelp uses URL values such as `therapy`, `healthcare`, `education`, `advocates`, `social-work`, `caregivers`, `dentist`, and `at-specialist`. `normalizeDirectoryListingType()` only normalizes top-level listing type, while Directory has a separate service/profession model containing legacy profession options and Ability Village options. The reviewed evidence does not show that each FindHelp `type=` value is mapped to a specific Directory filter; some may be treated as unsupported/ignored or as a broad query.

**Action — review each card destination:** Keep only cards whose URL produces the promised filtered result. Replace ambiguous `type=` values with supported `profession`, `service`, or `category` parameters, or use clear search queries when that is the actual behavior. Do not label a card “Dentists (Sensory-Friendly)” unless the destination applies the sensory-friendly constraint.

### F8 — Organization and provider submission paths are distinct from local support, but the page mixes them into discovery

**Evidence:** FindHelp’s final section asks professionals/organizations to “Join 39,000+” and links `/list-your-practice` and `/sponsors`; `/professionals` additionally links `/claim-listing`. Header/footer also expose “Join the Directory.” These are valid contribution/commercial paths, but they sit directly after the visitor’s local-help journey.

**Action — retain but separate:** Keep `/list-your-practice`, claim, sponsor, and contact routes working. Group them under **List or claim a listing** / **Partner with Ability Village** rather than presenting them as another local-help result. Ensure “outside volunteer listings” and “volunteer with Ability Village” remain distinct as required by the brief.

## Content sources and no-invention gaps

- **Directory results:** `Directory.tsx` combines static `client/src/data/listings` with DB-backed `trpc.directory.search`; the server router applies public-record safeguards, exact country/state/city predicates, source/provenance fields, and source-backed facet counts. This is the strongest reviewed source for local support.
- **Professional finder:** `/professionals` uses the same directory router but a separate presentation and a narrower `type: "Professional"` query. Its headline count is not demonstrated to be the same live total as Directory.
- **Locations:** `locationHierarchy.ts` supplies region → level-2 → optional level-3 choices. US and Canada stop at state/province; UK has country and county/region choices; other regions generally stop at country/sub-region. The directory helper intentionally avoids falsely treating UK counties as cities.
- **Source-backed listing fields:** Directory cards gate provider website/address links through provenance helpers and expose source links. Preserve this evidence standard.
- **No-invention gaps requiring editorial/technical review:**
  1. A single published definition and live source for total listing counts by region and type.
  2. A verified parameter mapping for every FindHelp professional-type card.
  3. A canonical organization-only query and test for the footer’s current `type=orgs` link.
  4. A verified “By Region” destination; current `view=regions` semantics are not evidenced.
  5. A shared preference contract for header selection, URL scope, detected location, and saved postal distance.
  6. Explicit coverage messaging for countries/regions where directory or guide content is sparse.
  7. Regional crisis guidance beyond the US 988 action.

## Recommended action register

| Priority | Action | Recommendation |
|---|---|---|
| P0 | Canonical local-support destination | **Retain `/directory`** as the one full local-support search for professionals and organizations. Preserve URL and functionality. |
| P0 | Duplicate professional finder | **Review then merge/redirect `/professionals`** to Directory’s professional scope after parameter/SEO/backlink compatibility checks. Until then, stop presenting it as a peer destination from multiple menus. |
| P0 | Footer organization link | **Fix/review** `/directory?type=orgs`; it does not match the reviewed normalizer vocabulary. Add a regression test for organization-only results. |
| P1 | FindHelp role | **Reorganize `/find-help`** into a short Find Local Support decision page; retain URL, remove repeated hub/resource catalogues, and deep-link only to working Directory scopes. |
| P1 | Counts and claims | **Review/remove** hard-coded regional totals and unsourced “verified/countries served” claims. Use live/source-backed counts or neutral copy. |
| P1 | Location consistency | **Reorganize** around URL-authoritative directory filters plus one shared, clearly labelled preference; preserve general browsing without forced location. |
| P1 | Type-card mapping | **Review** every `type=` destination and publish only filters proven to work; rename cards where the result is broader than the label. |
| P2 | Crisis and regional language | **Review** US-specific 988/911/999 language and provide clearly labelled regional alternatives where confirmed. |
| P2 | Submission/commercial CTA | **Retain but separate** list, claim, sponsor and partnership actions from visitor local-support discovery. |

## Short list of routes to preserve

- `/find-help` — preserve as a stable URL, reorganized into focused Find Local Support.
- `/directory` — canonical professionals and organizations directory; preserve query/filter functionality.
- `/professionals` — preserve during compatibility review; redirect only after mapping `state`, `specialty`, and `q` safely.
- `/hubs` and `/support-hubs` — preserve hub discovery without duplicating the catalogue on FindHelp.
- `/list-your-practice` — preserve provider/organization submission flow.
- `/claim-listing` and `/claim-listing/:id` — preserve listing ownership flow.
- `/crisis` — preserve crisis resources, with regional labelling.
- `/resources` — preserve as the separate free resources/tools library destination.
- `/sponsors` — preserve as a distinct commercial/sponsorship path.

## Test/evidence notes

Reviewed tests support several existing behaviors: directory location query combinations and filter-pill persistence (`directoryFilterParityBrowser.test.ts`), source-backed professional/location and saved ZIP distance behavior (`professionalLocationSearch.test.ts`), directory location normalization (`directoryLocation.test.ts`), caregiver directory entry points (`directoryNavigationCaregivers.test.ts`), condition-to-directory journeys (`conditionDirectoryBrowser.test.ts`), and organization-form region reset (`organizationFormLocationBrowser.test.ts`). These tests do not establish that `/professionals` and `/directory` are IA-equivalent, that FindHelp’s hard-coded counts are current, or that footer `type=orgs` / `view=regions` produce the labels promised to visitors.

**Bottom line:** Consolidate visitor discovery around `/directory`, keep `/find-help` as a focused entry page rather than a catalogue, treat `/professionals` as a migration/compatibility concern, and make location scope explicit without implying that a selected country localizes unrelated free guidance.
