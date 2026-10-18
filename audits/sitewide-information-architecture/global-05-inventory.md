# Ability Village sitewide information-architecture inventory

**Area ID:** `global-05-inventory`  
**Scope:** Routes, sitemap, CMS, redirects, dynamic content records, and public route families  
**Repository reviewed:** `/home/ubuntu/abilityhub`  
**Brief reviewed:** `/home/ubuntu/upload/pasted_content_6.txt`  
**Audit mode:** Read-only source/configuration review. No application code, CMS records, or live data was modified.

## Executive finding

Ability Village already has a substantial connected public site: a shared hub architecture, many working detail routes, a resource library, a professional/organization directory, magazine and contribution destinations, condition pages, events, podcasts, and a database-backed CMS. The main IA risk is not a lack of destinations; it is **overlapping entry points and multiple content systems that can describe the same thing differently**. The safest reorganization is to make the existing canonical destinations clearer, keep URLs stable, and use cross-links rather than adding more top-level sections.

The source has explicit redirects for several historical names, but the public route map still exposes parallel concepts such as `/guides/*`, `/resources/*`, `/blog/*`, `/conditions/*`, `/tools/*`, `/directory`, `/professionals/*`, `/organization/*`, `/find-help`-style discovery, and a catch-all CMS slug route. Sitemap coverage is split between static pages and dynamic maps; it does not represent every client route family. CMS pages and navigation are separately data-driven, so navigation drift and duplicate labels remain possible unless one canonical naming source is enforced.

## Evidence reviewed

| Evidence | What it establishes |
|---|---|
| `client/src/App.tsx` | Public route declarations, redirects, route ordering, CMS catch-all, and private/admin route boundary. |
| `shared/hubArchitecture.ts` | Shared hub IDs, canonical root paths, visitor-facing names, group IDs, descriptions, related hubs, and three task choices per hub. |
| `server/sitemap.ts` | Static page allowlist plus database-backed blog, event, podcast, and directory sitemap builders. |
| `drizzle/schema.ts` | Dynamic content tables: `blog_posts`, `events`, `directory_listings`, `podcast_shows`, `cms_pages`, `cms_navigation_items`, and `cms_redirects`. |
| `server/routers/cms.ts` | Published/scheduled CMS visibility, visible section retrieval, CMS navigation management, and redirect management. |
| `server/cmsRedirects.ts` | Active redirect cache, 301/302 response handling, and path exclusions. |
| `client/src/pages/SupportHubs.tsx` | Hub directory grouping/search/filter behavior and a public-facing implementation note that conflicts with the brief. |
| `server/hubReorganization*.test.ts` and `server/sitemap*.test.ts` | Existing acceptance expectations for hubs, route preservation, responsive behavior, and sitemap privacy/content coverage. |

## Current architecture and route families

The table is an inventory of **current public families** rather than an invented replacement sitemap. Individual detail routes remain numerous and are represented by their source-of-truth family and examples.

| Page / route family | Content type | Primary hub / role | Related hubs or audiences | Region semantics | Current placement / source | Duplicate or misleading risk | Recommended action |
|---|---|---|---|---|---|---|---|
| `/` | Homepage | Sitewide entry | All hubs; Magazine | General; location preference is secondary | `Home.tsx`, shared Header/Footer | Can become another hub directory if it repeats all cards and pathways | **Retain; reorganize** around introduction, concise hub promotion, Magazine, and one next action per audience. Hide empty latest-content areas. |
| `/guides/getting-started` and legacy `/start-here` | Start guide | Sitewide Start Here | All audiences | General | `AbilityVillageResourceGuide`; App redirects `/start-here` here | `/start-here`, `/how-to-use`, `/start-with-your-situation`, and hub-specific Start Here components can look like competing onboarding | **Retain canonical guide; redirect/secondary-link legacy aliases.** Do not send visitors back here after they have selected a hub. |
| `/start-with-your-situation` | Situation chooser | Sitewide orientation | Benefits, school, housing, care and other needs | General | `StartWithYourSituation.tsx` | Overlaps Start Here and homepage task cards | **Review/merge role** into Start Here or a clearly secondary chooser; preserve URL if still linked. |
| `/hubs` | Hub directory | Sitewide directory | Every active hub | General | `SupportHubs.tsx` + `HUB_ARCHITECTURE` | Current page includes “Clear scope, no duplicate pages” implementation language and potentially repeats pathways/related hubs | **Retain; reorganize.** One card per hub: badge, canonical name, short description, Explore Hub. Keep grouped headings as filters, not a compulsory extra nav layer. |
| Shared hub roots (examples: `/parents`, `/caregivers`, `/advocates`, `/foster-care`, `/veterans`, `/education`, `/funding`, `/dentistry`, `/womens-health`, `/mens-health`, `/medical-tourism`, `/housing`, `/technology`, `/community-participation`) | Hub landing pages | Their own permanent hub | Related hubs from `relatedHubIds` | Mixed; many child pages are country-specific or general | `shared/hubArchitecture.ts` plus page components | A hub can repeat Start Here, local discovery, guide lists, supporters, and promotional content; older names remain in titles (for example “Medical Tourism Resource Hub”) | **Retain URLs; standardize visitor-facing names and template.** Hide empty sections, remove repeated full guides and duplicate local-search blocks. Keep no more than 3–4 related hubs. |
| `/parents/*`, `/caregivers/*`, `/education/*`, `/funding/*`, `/housing/*`, `/technology/*`, `/dentistry/*`, `/veterans/*`, `/womens-health/*` | Focused guides, checklists, resource packs, and tools | Parent hub named by route family | Cross-hub topics such as benefits, conditions, employment, access | Several explicit International/Canada/UK pages; otherwise not automatically localized | Static React pages and local data modules | Same topic appears under multiple hub paths (for example benefits guides for general, caregivers, veterans; resource packs beside guide pages) | **Retain working detail pages; reorganize metadata and cross-links.** Assign one primary home; use related-resource cards instead of copies. Review whether each “resource-pack” is a distinct printable product or a duplicate compilation. |
| `/resources` | Library / browse destination | Sitewide Resources & Tools | All hubs and content types | Intended filter; implementation must show actual coverage | `Resources.tsx` and related content components | Can be confused with `/blog`, `/conditions`, `/tools`, `/resources/parent-library`, and hub resource packs | **Retain as canonical shared library.** Use consistent types: Guide, Checklist, Tool, Article, Video, Podcast, Printable; show hub and location on every card. |
| `/resources/parent-library` | Audience library | Parents & Families | Caregivers, education, conditions | Review record-level coverage | Static route | A second library under `/resources` may duplicate the parent hub and resource filters | **Review; retain only if it is a genuinely curated parent collection.** Otherwise merge into `/resources` with a parent filter and 301 redirect after internal links are updated. |
| `/tools/*` plus one-off tools (`/benefits-calculator`, `/iep-analyzer`, `/iep-prep`, `/compare`, `/toolkit`, `/transition-timeline`) | Interactive tools / planners | Resources & Tools; primary hub varies | Parents, education, benefits, caregivers, communication | Usually general; eligibility outputs must label country | Static tool pages and tool-specific flows; Speech Tracker has nested private/session routes | Tool routes are split between `/tools`, root-level legacy names, hub paths, and multi-step private routes; “toolkit” is generic | **Retain working tools; reorganize discovery under `/resources`.** Keep deep links and private/session routes. Add descriptive labels; do not expose incomplete/session-only routes as general nav. Review generic `/toolkit`. |
| `/conditions`, `/conditions/:slug`, `/condition/:slug`, `/conditions/:slug/resource-pack` | Conditions A–Z and condition detail | Resources & Tools; shared topic | Relevant hubs, especially parents, education, self-advocacy, health | Condition pages must not imply local eligibility; region label only where content is localized | `conditions` data modules; App gives canonical `/conditions/:slug` and redirects singular `/condition/:slug` | Singular/plural duplicate handled by redirect; resource packs may duplicate detail-page related resources | **Retain canonical plural routes and redirect singular legacy path.** Audit condition records for source, location, and non-diagnostic wording. |
| `/blog`, `/blog/:slug` | Articles & Stories | Editorial collection / Magazine-adjacent free content | Hubs, Magazine | Record-level location should be explicit | `Blog.tsx`, `BlogPost.tsx`, `blog_posts` table; `sitemap-blog.xml` uses `published=true` | “Blog,” “Articles & Stories,” and “News, Guides & Resources” terminology can fragment understanding; homepage feed may be empty | **Reorganize label to Articles & Stories.** Keep blog URLs. Verify published empty state and link articles back to useful free resources and hubs. |
| `/podcasts/*` | Podcasts / media | Articles, Stories & Media | Hubs and Magazine | Podcast rows carry country/hub/audience/topic tags | `podcast_shows`, `podcast_episodes`; `sitemap-podcasts.xml` includes published shows | May be absent from primary library despite sitemap support; show vs episode route semantics need consistent cards | **Retain; surface only published records.** Distinguish show and episode, add type/location metadata, and hide empty sections. |
| `/events/*` | Events | Community & Participation / editorial media | Local support and hubs | Event status is upcoming/ongoing in sitemap; location varies | `events` table; `sitemap-events.xml` | Events can look like directory listings or community resources | **Retain if published/upcoming; label clearly as Events.** Do not place in Resources unless content-type filter is explicit. |
| `/directory` | Search results for professionals and organizations | Find Local Support | Any hub/topic | Query supports type, region, country, state; source is `directory_listings` | “Directory,” “Find Help,” “Find Local Support,” and professional search can be interpreted as separate systems | **Retain as actual results destination.** Keep Professionals/Organizations switch, active filters, reset, loading/no-match/limited/error states, and no silent geographic broadening. |
| `/professionals/:specialty`, `/organization/:slug`, `/business-directory` | Legacy directory aliases | Find Local Support | Local support | Query conversion may preserve only typed specialty/name | These aliases can mislead visitors into thinking there are detail pages; App redirects to `/directory` or `/employment` | **Retain redirects; review `/business-directory` target.** The current redirect to `/employment` is semantically surprising and should be verified before changing. |
| Magazine route(s), including `AbilityVillageMagazine.tsx` | Paid/owned publication | Magazine | Homepage and relevant hubs | No invented issue/price/checkout assumptions | Magazine page component and `hubMagazineVisuals` | Brief says current page repeats hub directory; Magazine can be confused with free Articles & Stories/newsletter | **Retain; reorganize as a distinct publication journey.** Show only confirmed preview/launch/purchase status; separate free newsletter from paid subscription; separate contributor/advertiser links. |
| `/get-involved` | Contribution/commercial hub | Get Involved | Volunteer, hub leadership, article/resource contribution, submit organization, sponsor, advertise, partnership | General; form can carry selected hub/enquiry type | `GetInvolved.tsx` and redirects `/donate`, `/sponsor`, `/store` | External volunteer listings and Ability Village volunteering can blur; commercial links can precede free help | **Retain; reorganize choices and form context.** Place products/affiliate paths after guidance and preserve disclosures. |
| `/about`, `/contact`, `/about/fact-sheet`, `/editorial-standards` | Trust / organization pages | About | All site areas | General | Static pages; `/editorial-standards` is explicitly in static sitemap | About may contain directory counts/promotional totals from a separate source | **Retain; consolidate under About.** Counts must come from the same data source as directory and promotional blocks. |
| CMS catch-all `/:slug` | CMS public page | Variable; editorial/admin-assigned | Depends on CMS record | CMS record has no route-family guarantee in this audit | `CMSPublicPage.tsx`; `cms_pages` visibility checks published or due scheduled; visible `cms_page_sections` | Catch-all can collide conceptually with named routes and make content source/primary hub opaque; sitemap does not enumerate CMS pages | **Review governance, not URL behavior.** Keep catch-all for working pages, but add canonical metadata, primary hub/content type/location fields, collision checks, and CMS sitemap inclusion for indexable published pages. |
| CMS navigation | Data-driven menu links | Sitewide navigation | Any destination | Depends on target | `cms_navigation_items`; CMS router supports public navigation listing and visibility | Separate menu records can duplicate hard-coded Header/Footer labels or point to unpublished/dead slugs | **Review and consolidate.** One shared hub/menu vocabulary; validate every visible item against a working destination before surfacing. |
| CMS redirects | 301/302 legacy mapping | URL preservation layer | Any route | N/A | `cms_redirects`, `server/cmsRedirects.ts`; 30-second cache; GET/HEAD only; relative/https destinations allowed | Redirect inventory is live-data-backed and not visible from repository source; loops, chains, and destination collisions cannot be proven read-only | **Retain; audit live records.** Check loops/chains, status-code intent, query preservation, canonical destinations, and redirect coverage for merges. |

## Hub naming and grouping observations

`shared/hubArchitecture.ts` is a strong candidate for the required shared source: it contains hub IDs, root paths, titles, descriptions, groups, related hub IDs, and exactly three task choices. The intended visitor-facing names in the brief are compatible with the architecture, including **Care Travel Planning** retaining `/medical-tourism`. The source still carries legacy/current-title strings such as “Medical Tourism Resource Hub” and “Women’s Health Resource Hub”; these are potential label drift, not reasons to change URLs.

The current hub directory also contains a public implementation statement: **“Clear scope, no duplicate pages”** and supporting language about approved badges and existing paths. The brief explicitly says to remove development/review language from public pages. This is a concrete cleanup item.

Self-advocacy content should remain inclusive; a route/data label that uses “Self-Advocates” must not narrow eligibility to neurodivergent visitors only. Future planning, employment, conditions, and benefits should remain cross-linked topics rather than new top-level hubs.

## Sitemap and discoverability audit

`server/sitemap.ts` exposes:

- `/sitemap.xml` and alias `/sitemap-index.xml`;
- static `/sitemap-pages.xml` from a hand-maintained `staticPages` array;
- dynamic `/sitemap-conditions.xml` from imported condition slugs;
- dynamic `/sitemap-blog.xml` from `blog_posts WHERE published=true`;
- dynamic `/sitemap-events.xml` for `status IN ('upcoming','ongoing')`;
- dynamic professional and organization directory maps based on distinct region/country/state combinations;
- dynamic `/sitemap-podcasts.xml` from published `podcast_shows`;
- `robots.txt` pointing to the canonical sitemap index.

Positive controls: sitemap tests verify XML delivery, private-route exclusion (`/admin`, `/account`), published filters, and directory type separation. Gaps/assumptions to review:

1. **CMS pages are not represented in the shown sitemap sections.** A published, indexable CMS page may be routable through `/:slug` but absent from XML discoverability.
2. **Static page coverage is manually maintained.** App.tsx contains many public paths not obviously represented in `staticPages`; drift is likely unless a route registry or CMS sitemap source is added.
3. **Directory sitemap URLs are filtered states, not listing detail URLs.** This is appropriate only if individual listing pages are not canonical public pages; confirm desired search indexing.
4. **Sitemap last-modified values for static and conditions are generated as “now,” not record/page dates.** This can overstate freshness.
5. **Podcasts have their own sitemap, but the resource library IA must still expose them as “Videos & Podcasts” only when published records exist.**
6. **No sitemap evidence was found for every hard-coded tool, playbook, hub detail, or CMS navigation destination.** Verify representative URLs rather than assuming source presence means a working destination.

## Redirects and route preservation

App.tsx contains explicit legacy redirects, including:

- `/start-here` → `/guides/getting-started`;
- `/how-to-use` → `/guides/using-ability-village`;
- `/legal-advocacy` and `/law` → `/advocates/legal-navigator`;
- `/taxes` → `/guides/taxes-credits-records`;
- `/condition/:slug` → `/conditions/:slug`;
- `/health/mens` → `/mens-health` and `/health/womens` → `/womens-health`;
- `/professionals/:specialty` → filtered `/directory`;
- `/organization/:slug` → directory query;
- `/store` → `/shop`, `/donate` and `/sponsor` → `/sponsors`;
- several legacy guide/tool aliases.

Server-side CMS redirects independently load active records and issue 301/302 responses before the app, but only for GET/HEAD and only when the destination is a relative path or HTTPS URL. Because redirect records are live database data, this source audit cannot confirm their actual inventory, loop safety, or whether they duplicate App.tsx redirects. **Do not delete or replace redirects based on code inspection alone.**

Potentially misleading assumption requiring review: `/business-directory` redirects to `/employment`, while its name implies directory search. Preserve current functionality until analytics/production behavior and intended canonical destination are confirmed; then either make the label/target explicit or redirect it to `/directory` if that is the actual user intent.

## Content sources and region semantics

- **Static/local source:** Hub architecture, condition catalogs, hub-specific guide arrays, tool pages, and veteran/family/education/funding content are bundled in client source/data modules.
- **Database-backed source:** Blog posts, events, podcast shows/episodes, directory listings, CMS pages/sections, CMS navigation, and CMS redirects are stored in Drizzle tables and accessed through server routers.
- **Publication status:** Blog sitemap uses `published=true`; events use upcoming/ongoing; podcasts use published shows; CMS public pages use published or scheduled-at-now and only visible sections.
- **Location:** Directory query paths explicitly support region/country/state; many guide families have “Canada,” “International,” or “UK/Europe” variants. A general route must not imply localization merely because a country selector exists. Country-sensitive legal, benefits, medical, deadline, and eligibility claims require record-level labels and authoritative review.
- **No-invention rule:** Do not invent magazine checkout, prices, issue details, launch dates, local coverage, listing totals, content records, or empty editorial sections. The implementation should hide empty sections or provide an honest empty state.

## Duplicate and navigation risks

1. **Start Here duplication:** Global Start Here, situation chooser, guide aliases, and hub-specific Start Here video/components can create multiple “begin here” experiences. Keep one global orientation and let hubs provide direct task choices.
2. **Homepage/catalogue duplication:** Homepage, `/hubs`, hub landing pages, `/resources`, and Find Help should have distinct jobs. Do not repeat a full hub catalogue in Magazine or local support.
3. **Format overlap:** `/resources`, `/blog`, `/conditions`, `/tools`, podcast/event collections, and resource packs all contain “resources.” Use explicit content types and one shared library index rather than new labels.
4. **Local-support overlap:** Directory, professional aliases, organization aliases, hub-local discovery blocks, and Find Help-like entry points can all search the same listings. Make `/directory` the results destination and label professional-only search as “Search Directory” if applicable.
5. **Topic overlap:** Benefits, employment, future planning, conditions, and rights appear as root routes and within hubs. Assign each item one primary home, then cross-link it.
6. **Dynamic/static drift:** Hard-coded Header/Footer/CMS navigation can point at different names or slugs. Visible navigation needs link validation against route and publication status.

## Recommended action register

### Retain

- Existing public URLs and working hub/detail/tool functionality.
- `/hubs` as the concise directory of active hubs.
- `/resources` as the shared browse library.
- `/directory` as the actual professional/organization results page.
- Existing condition canonical paths, hub roots, guide/tool deep links, Magazine, Get Involved, About, and contact/accessibility/legal destinations.
- Existing redirects while replacements are verified.

### Reorganize

- Global navigation around **Start Here, Explore Our Hubs, Resources & Tools, Magazine, Get Involved, About**, with Search, location, saved resources, and Support secondary.
- Hub pages into the brief’s consistent order: intro, three independent choices, topics, tools/checklists, local support, media, Magazine, people, related hubs, support.
- Resource cards with consistent type, primary hub, and location.
- Magazine around publication purpose, audience, confirmed preview/status, and one clear reader action.
- Get Involved around distinct volunteer, contribution, submission, sponsorship, advertising, and partnership choices.

### Merge / consolidate

- Merge or make secondary the overlapping global Start Here/situation-chooser experiences; preserve old URLs through redirects.
- Fold audience-specific collections such as `/resources/parent-library` into `/resources` if they do not contain distinct editorial value.
- Consolidate repeated guide lists and local-search blocks into one component/data source per page.
- Use one hub registry for names, descriptions, icons, ordering, links, breadcrumbs, related cards, and navigation.

### Redirect

- Preserve existing aliases such as singular `/condition/:slug`, old Start Here and guide names, old health paths, and directory aliases.
- For any future merge, create a single canonical 301 only after destination content and internal links are verified; avoid redirect chains between App.tsx and CMS records.
- Do not change `/business-directory` until its intended user journey is verified; its current `/employment` target is uncertain.

### Review / technical validation

- Enumerate live `cms_redirects` and `cms_navigation_items`; test loops, chains, unpublished destinations, duplicate labels, and collisions with named App routes.
- Add CMS pages to sitemap if indexable, and establish a reliable source for all public static routes.
- Verify every visible destination with automated link/HTTP checks and representative browser journeys.
- Confirm dynamic empty/loading/error states for directory, article feed, podcasts, events, and all hub sections.
- Reconcile listing counts across Find Help/directory/About/promotional blocks using one query/source.
- Review route-level region metadata and country-specific claims; never let selected country imply global localization.

## No-invention gaps requiring editorial or product work

- Confirmed Magazine issue/preview, launch status, price, format, purchase/subscription operation, and free-newsletter distinction.
- Published Article/Story, Video, Podcast, Event, and hub-feature records for sections currently capable of rendering empty.
- Primary hub and region metadata for dynamic CMS/blog/podcast/resource records.
- Authoritative review dates and sources on legal, medical, benefits, school-law, VA, and country-specific pages.
- Verified local coverage and counts; no hard-coded listing totals without a shared query.
- Any actual replacement content needed before shortening long hub pages.
- Editorial decision on whether generic `/toolkit`, playbook collections, and resource packs are distinct products or duplicate indexes.

## Short list of routes to preserve

`/`; `/guides/getting-started`; `/hubs`; all canonical hub roots in `shared/hubArchitecture.ts` (including `/medical-tourism`); `/resources`; `/directory`; `/conditions` and `/conditions/:slug`; working `/tools/*` flows including Speech Tracker; `/blog` and `/blog/:slug`; `/podcasts/*`; `/events/*`; Magazine’s current public route; `/get-involved`; `/about`; `/contact`; `/privacy`; `/terms`; `/accessibility`; `/editorial-standards`; and all existing focused guide/checklist/resource-pack routes that have working content and inbound links.

## Representative journey checks to run after implementation

This source audit does not claim browser execution or live-record verification. The following are acceptance journeys, not completed test results:

1. First-time visitor → `/guides/getting-started` or `/hubs` → one hub → focused guide/tool → next action.
2. Parent → `/parents` → school-support choice → `/education/*` guide/checklist → return-to-hub.
3. Canadian caregiver → caregiver/benefits route → Canada-labelled content → directory with country filter retained.
4. Adult housing visitor → `/housing` → housing option/funding guide → local support or provider checklist.
5. Dental visitor → `/dentistry` → accessible visit/cost choice → guide or directory; petition remains optional advocacy, not the first task choice.
6. Veteran → `/veterans` → relevant guide/local support with U.S./VA scope labelled.
7. Magazine reader → Magazine page → accurate preview/status → confirmed reader action, with no invented purchase details.
8. Sponsor/contributor → `/get-involved` → enquiry type and hub passed into the relevant form.

**Audit status:** Complete for static source/configuration inventory; live CMS row inventory, production HTTP checks, and browser journey verification remain follow-up work because this task prohibited data modification and no live database export was supplied.
