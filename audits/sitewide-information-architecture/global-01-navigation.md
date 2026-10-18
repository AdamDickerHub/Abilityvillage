# Global navigation, header, footer, and shared hub registry audit

- **Area:** Global navigation, header, footer, shared hub registry, home discovery, mobile menus, location/saved/search controls
- **Area ID:** `global-01-navigation`
- **Repository reviewed:** `/home/ubuntu/abilityhub`
- **Brief reviewed:** `/home/ubuntu/upload/pasted_content_6.txt`
- **Scope:** Existing source, route configuration, shared data, and related tests only. No application code or live data was edited.

## Executive summary

The repository already contains the requested primary navigation shape in the desktop header: **Start Here**, **Explore Our Hubs**, **Magazine**, **Get Involved**, and **About**, with directory Search, Support, location selection, and Saved Resources as secondary controls. The shared registry in `shared/hubArchitecture.ts` is a strong single source for 16 hubs, five group headings, canonical paths, descriptions, related hubs, and three task shortcuts per hub. The `/hubs` page consumes that registry and is searchable/filterable.

The main IA risk is not missing infrastructure; it is **parallel, older navigation systems still exposed around the new structure**. The header still contains very large condition, Find Help, Community, Resources, Future Care, and About panels; its mobile menu expands into a long flat list of hub children and tools. The footer is an oversized sitemap with older labels and many duplicated pathways. Several visible labels and destinations do not match the brief's vocabulary (for example `Blog & News`, `Blog & Articles`, `Find Professionals`, `Find Help / Directory`, `Medical Tourism Resource Hub`, and `Parents Resource Hub`). The `/hubs` cards still expose numbered task paths, related-hub links, and public-facing implementation/review language explicitly disallowed by the brief.

The shared location selector is persistent at the browser level and can select Global, region, and subregion; it redirects to a directory URL. However, this preference is visibly tied to directory navigation, while the brief requires a reusable preference across relevant features and warns that selecting a country must not imply every guide is localized. The header's Search button is explicitly a directory search, not sitewide resource/hub search. Saved Resources is available on desktop and mobile and appears browser/account-independent through the bookmark context, but this audit found no global cross-feature location propagation contract in the header itself.

## Current information architecture and evidence

### Header and desktop navigation

`client/src/components/Header.tsx` currently renders:

- A top bar with `CountrySelector`, a hard-coded `tel:988` crisis link, and `/contact`.
- Primary desktop links to `/start-with-your-situation` (**Start Here**), an **Explore Our Hubs** mega-panel, `/magazine`, `/get-involved`, and an **About** mega-panel (`Header.tsx:155-224`).
- A separate desktop `/directory` Search control (`Header.tsx:227-235`), `/give` Support CTA (`Header.tsx:236-243`), and Saved Resources button (`Header.tsx:244-260`).
- CMS-managed public main-navigation items appended after the hard-coded primary items (`Header.tsx:98`, `218-224`). This is a potential drift/injection point: the intended six-item navigation can be extended without the shared IA registry or the brief's consolidation rule.
- An Explore Our Hubs panel sourced from `getGroupedPublishedHubs()` (`Header.tsx:25-29`, `394-430`), with a directory link to `/hubs`, plus links to `/directory`, `/resources`, and Start Here.
- Separate legacy/parallel mega-panels for Conditions, Find Help, Community, Resources, Future Care, and About. The Find Help panel contains professional/organization/region filter links and a directory promotional block claiming `29,000+ professionals · 10,300+ organizations across 8 regions worldwide` (`Header.tsx:306-357`). Those totals are not demonstrated here as derived from the same underlying data, contrary to the brief's hard-coded-count warning.
- Resources panel entries span crisis guides, podcasts, events, funding, education, grants, future planning, individual tools, legal, country rights, support groups, shop, and multiple hubs (`Header.tsx:432-469`). This makes Resources another broad catalogue/mini-homepage and duplicates hub and directory discovery.

**Assessment:** Retain the compact primary links, directory Search, location, Saved Resources, Support, crisis access, and Contact. Reorganize or remove the parallel mega-panels; put format-based discovery under a real `/resources` library and keep hub discovery in the shared registry/menu. If Conditions A–Z remains a resource-library filter/entry, label it consistently rather than making Conditions a second top-level system.

### Mobile menu

The mobile menu includes a compact quick-path row with Start Here, Find support, School & IEP, Benefits, Give, Crisis support, and Magazine (`Header.tsx:31-39`), then a separate menu containing Start Here, Explore Our Hubs, Magazine, Get Involved, About, Find Help / Directory, and a large flat list of legacy hub/tool/article links. The extracted list includes `/resources`, `/blog`, `/crisis`, `/about`, `/contact`, funding, education, housing, dentistry, technology, future-care, tools, events, grants, and country-rights paths (`Header.tsx:653-752`). Saved Resources is separately available at the bottom (`Header.tsx:757-773`).

The mobile implementation closes the menu on route changes (`Header.tsx:106-111`), locks body scroll while open (`114-118`), and uses a delayed close animation (`124-134`). These are positive functional patterns. IA-wise, however, quick paths plus the expanded flat list duplicate the same destinations and create a different hierarchy from desktop. The brief calls for a compact responsive header, not a second catalogue.

**Action:** Keep the compact mobile primary set and secondary controls; replace the flat legacy list with the same six primary destinations and concise Resources & Tools sublinks (only working destinations), with optional Crisis Support and Contact. Preserve all URLs through redirects or contextual links rather than exposing every URL globally.

### Shared hub registry and `/hubs`

`shared/hubArchitecture.ts` defines five group headings and 16 records (`HUB_ARCHITECTURE:70-343`) with:

- canonical `rootPath`, visitor-facing `title`, existing `currentTitle`, description, group, related hubs, primary content home, review status, and exactly three topic shortcuts;
- helpers `HUB_ARCHITECTURE_BY_ROOT`, `HUB_ARCHITECTURE_BY_ID`, `HUB_SHORTCUTS`, and `getGroupedPublishedHubs()` (`345-365`).

This is the correct architectural direction for one shared source across homepage, menus, breadcrumbs, footer, and related cards. It preserves existing URLs such as `/medical-tourism` while presenting **Care Travel Planning** (`hubArchitecture.ts:259-273`). It also correctly groups the requested pillars, including Parents & Families, Caregivers, Education & School Support, Funding & Benefits, Rights & Advocacy, Accessible Dental Care, Women’s Health & Maternal Support, Men’s Health, Housing & Independent Living, Assistive Technology & Communication, Volunteering & Contributing, and Accessible History & Storytelling.

Current registry issues against the brief:

- The self-advocacy title is `Self Advocacy & Adult Neurodiversity` (`hubArchitecture.ts:106-110`), while the brief requires **Self-Advocacy & Adult Neurodiversity** and explicitly says self-advocacy must remain inclusive of people with all disabilities. The title is grammatically inconsistent and the scope wording needs review; do not narrow the hub to neurodivergence.
- Many records carry `reviewStatus: "editorial review needed"`; this status is rendered publicly in `/hubs` as “Some requested expansion topics remain under editorial review” (`SupportHubs.tsx:51-56`). The brief explicitly says to remove internal review notices from the public directory.
- `/hubs` cards contain numbered task choices (`SupportHubs.tsx:37-48`), multiple related-hub links (`58-63`), and a public implementation statement: “Clear scope, no duplicate pages ... existing public URL” (`SupportHubs.tsx:132-135`). The brief requests one Explore Hub link per directory card, no three detailed starting paths, no multiple related-hub links on each card, and no implementation/editorial notes.
- The directory has a hero Start Here CTA and Magazine preview CTA (`SupportHubs.tsx:98-109`), making it partly another landing page. Keep one concise directory purpose and move task detail inside individual hubs.
- The directory title/SEO uses “Support Hubs,” while the brief's global label is **Explore Our Hubs** and its role is a concise directory. Keep the route `/hubs`; standardize the user-facing label in navigation.

### Footer

`client/src/components/Footer.tsx` is a large two-row sitemap (`Footer.tsx:165-195`) with seven columns: Find Help, Funding & Benefits, Education, Community, Veterans & Housing, Foster Care & Planning, and Tools & Resources. It repeats hub and child-page discovery from the header and shared registry, while also using inconsistent or potentially misleading labels:

- `AI Search Assistant` points to `/` (`Footer.tsx:6-16`), a homepage destination rather than a clearly identified working search feature.
- Both `Find Professionals` and `Find Organizations` point into `/directory`, but the brief requires a focused local-support entry point with clear Professionals/Organizations switching.
- `Blog & Articles` points to `/blog` while the brief requires **Articles & Stories** consistently (`Footer.tsx:87-104` and brief lines 248-263).
- `Ability Village Magazine Preview` is correctly linked to `/magazine`, but the footer does not distinguish paid magazine action from free newsletter/resource paths.
- `Resource Alignment Policy`, `Life Stage Playbooks`, and `Crisis Playbook` are exposed as global utility links without evidence in this area that they are core public destinations; retain only if route/link verification confirms they contain relevant content.
- Social icons use `href="#"` for Facebook, Twitter/X, Instagram, LinkedIn, and YouTube (`Footer.tsx:142-157`), which are placeholder links and directly violate the brief's instruction to remove placeholder social links.
- Footer brand copy says “world's most comprehensive” and “100+ countries” (`Footer.tsx:135-140`), while the brief asks direct public language and requires unsupported listing counts/totals to be removed or derived from the same data.
- The newsletter appears once in the footer component (`Footer.tsx:199-205`), but this global placement should be checked against pages that add another newsletter form; the brief asks for one newsletter form per page.

**Action:** Replace the oversized sitemap with concise groups for **Hubs**, **Resources**, **Magazine**, **Get Involved**, and **About**, retaining crisis/urgent access, contact, accessibility, privacy, and terms. Use the shared hub registry for Hubs and remove placeholder social icons and unsupported counts.

### Home discovery and destination roles

The route/component inventory and tests confirm the intended destinations are present: `/magazine` is registered and the navigation test asserts its discovery; `/get-involved`, `/start-with-your-situation`, `/hubs`, `/resources`, `/directory`, and hub routes are referenced throughout the app. `server/hubMagazinePreview.test.ts:53-69` specifically asserts the requested hub-first labels, `/directory`, magazine route, searchable/filterable hubs, and no “Artwork review in progress” copy.

The architecture nevertheless exposes several homepage/catalogue patterns:

- Start Here appears in desktop primary navigation, Explore Our Hubs panel, mobile quick paths, mobile primary list, and `/hubs` hero.
- Hub discovery appears in the header panel, mobile flat list, footer sitemap, `/hubs`, one-pager content, and likely homepage cards.
- Resources appear in a header mega-panel, mobile flat list, footer, and `/resources`; this is acceptable only if `/resources` becomes the single format/task library and the other placements are concise entry links.
- Magazine appears in primary navigation, mobile quick paths/list, `/hubs` hero, footer, and hub magazine treatments. Promotion is appropriate, but it must remain distinct from free resources and not turn `/hubs` into a magazine landing page.

No invention gap: this audit does not assume that every referenced resource subpath is a valid, populated destination merely because a route string exists. Link verification and content-record checks are still required for each exposed Resources, footer, and mega-menu item before surfacing it globally.

### Search, location, and saved controls

- Header Search links to `/directory` and is labelled simply **Search** (`Header.tsx:227-235`). The brief requires sitewide Search to search resources and hubs; if this control only searches professionals, it must be labelled **Search Directory**. Do not claim sitewide search without a working implementation.
- `CountrySelector` exposes Global plus USA, Canada, UK, Europe, Africa, South America, Central America, Caribbean, Middle East, and Asia-Pacific (`CountrySelector.tsx:18-22`). It displays the active region/subregion (`34-45`, `147-158`), supports detection messaging (`212-215`), persists subregion in `localStorage` under `abilityhub_subregion` (`83-105`), and applies the selection by navigating to a directory URL (`99-105`). This is clear for directory discovery, but not yet evidence of a shared location preference applied to guides, resources, hub content, and benefits.
- The selector explicitly offers “Global” and “All of [region]” options (`CountrySelector.tsx:34-44`, `271-276`), which supports the brief's requirement to keep general browsing available without mandatory location entry. Add clear coverage language and region labels on content cards/pages; never imply localization solely from the selector state.
- Geo detection and directory controls are separate systems in the codebase (`GeoContext`, `GeoFilter`, `GeoDetectionToast`, `directoryLocation` references). Review for one canonical preference contract before extending location-aware navigation.
- Saved Resources is a visible secondary control on desktop and mobile (`Header.tsx:244-260`, `757-773`) and opens `SavedResourcesPanel`. Preserve it, but verify that empty state, persistence, keyboard focus, and return-to-source behavior work on mobile. Do not add another Saved link to the primary nav.

## Working destination evidence and uncertainties

### Routes/destinations to preserve

Preserve public URLs and functionality for at least:

- `/` (homepage)
- `/start-with-your-situation` (Start Here)
- `/hubs` (Explore Our Hubs directory)
- `/resources` (shared library; consolidate format/task discovery here)
- `/directory` and existing query/filter forms (local support directory)
- `/conditions` and `/conditions/:slug` (Conditions A–Z)
- `/magazine` (Magazine)
- `/get-involved` (contribution/commercial paths)
- `/about`, `/contact`, and legal/accessibility destinations
- canonical hub roots: `/parents`, `/caregivers`, `/self-advocates`, `/foster-care`, `/veterans`, `/education`, `/funding`, `/advocates`, `/dentistry`, `/womens-health`, `/mens-health`, `/medical-tourism`, `/housing`, `/technology`, `/volunteers`, `/history`
- `/crisis` and `tel:988`/urgent-support access where applicable
- `/sitemap.xml` and the section sitemap routes described in `crawler-sitemap-audit.md`

### Broken or uncertain assumptions requiring verification

1. **Header CMS navigation:** public CMS items are appended to the hard-coded menu; verify no current records add duplicate homepage/catalogue links or unsupported destinations.
2. **Directory counts:** the Find Help panel's 29,000+/10,300+ counts and footer “100+ countries” are visible claims; verify against live underlying data or remove.
3. **Header Resources list:** validate every route and confirm published, relevant content before exposing it globally. Hide empty or placeholder destinations.
4. **Footer `#` social URLs:** these are placeholders, not working destinations; remove until actual public profiles exist.
5. **`AI Search Assistant` to `/`:** likely misleading; verify whether `/` contains that tool. Otherwise remove or relabel to Homepage.
6. **`/professionals#coaches`:** verify the anchor and page section; otherwise use a working directory query or remove.
7. **Directory query semantics:** header uses inconsistent query values (`type=healthcare`, `type=Professional`, `org=...`, `region=...`). Verify supported filter names and normalize visible links without breaking legacy URLs.
8. **Location scope:** selected region/subregion currently navigates directory discovery; verify whether guide/resource filters consume the same preference. Add an explicit “coverage varies” treatment rather than implying all content is localized.
9. **Registry `reviewStatus`:** public rendering leaks editorial workflow state. Keep the field for internal governance but never render it in public IA.
10. **Registry shortcuts/anchors:** many shortcut links point to hub topic anchors (`#topic-1` etc.). Verify each anchor exists and is useful; a missing anchor creates a misleading navigation loop.
11. **Magazine readiness:** `/magazine` is a registered destination and tests confirm approved cover/preview behavior, but pricing, checkout, issue details, and launch status must remain evidence-led per the brief.
12. **Homepage latest content:** the brief requires checking published records after load and hiding empty headings. This area audit does not assert that homepage feed data is populated.

## Recommended actions

### Retain

- The six-role destination model: Start Here, Explore Our Hubs, Resources & Tools, Magazine, Get Involved, About.
- `/directory` as the actual local-support search-results destination, with separate Professionals/Organizations switching.
- CountrySelector as a compact secondary control with Global and explicit region/subregion choices.
- Saved Resources as a secondary control on desktop/mobile.
- Crisis access, Contact, privacy, terms, accessibility, and sitemap links.
- `shared/hubArchitecture.ts` as the shared registry and canonical URL authority.
- All canonical hub URLs, including `/medical-tourism` for Care Travel Planning.

### Reorganize

- Make the desktop header's primary row contain only the six requested roles; keep Search, location, Saved, Support, and urgent access secondary.
- Make the mobile menu use the same role order and labels as desktop. Remove the long flat legacy list; retain contextual links inside hubs and the resource library.
- Use `/hubs` as a concise directory: badge/icon, canonical name, one description, one **Explore Hub** link. Keep search/filter functionality but remove numbered paths, related-hub blocks, magazine CTA, and implementation copy from directory cards.
- Make `/resources` the one searchable library with hub/topic, content type, and country/region filters. Use **Articles & Stories**, **Videos & Podcasts**, **Guides & Checklists**, **Interactive Tools**, **Conditions A–Z**, and **Find Local Support** only where working content exists.
- Make the footer five concise groups: Hubs, Resources, Magazine, Get Involved, About; derive hub links from the shared registry.
- Use one consistent naming set: **Parents & Families**, **Self-Advocacy & Adult Neurodiversity**, **Accessible Dental Care**, **Care Travel Planning**, **Articles & Stories**, **Find Local Support**.

### Merge or redirect (navigation exposure, not URL deletion)

- Merge header Conditions/Community/Resources/Future Care discovery into the appropriate `/resources`, `/hubs`, or contextual hub sections; preserve child URLs.
- Merge footer Funding, Education, Community, Veterans & Housing, and Foster Care & Planning sitemap exposure into the shared Hubs group; preserve direct child routes.
- Treat `/blog` as an editorial legacy route only if it is a working published collection; otherwise provide a redirect or clear canonical link to `/resources` under **Articles & Stories**. Do not expose both “Blog & News” and “Blog & Articles” as parallel global labels.
- Treat `/professionals` as a legacy/secondary directory route if it remains needed; do not present it as a separate catalogue beside `/directory` without a verified distinction.
- Keep `/give` as a working Support action if operational, but place it under Get Involved or Support rather than adding it as another primary IA section.

### Review before surfacing

- Every CMS main-navigation record and every Header/Footer mega-menu route.
- Directory query parameter compatibility and filter counts.
- All `#topic-*` anchors in registry shortcuts.
- Footer policy/playbook links and every resource/library anchor.
- Social profile URLs, organization totals, country coverage claims, and magazine purchase/launch claims.
- Homepage latest-content empty-state behavior.
- Keyboard focus, Escape behavior, focus return, and screen-reader labelling for desktop mega-panels, mobile menu, CountrySelector, SavedResourcesPanel, and directory filters.

## Acceptance checks for this area

1. Desktop and mobile show the same primary destination roles and labels.
2. Every globally exposed navigation destination returns a working, relevant public page; empty/placeholder links are hidden.
3. `/hubs`, header hub panel, homepage hub cards, breadcrumbs, footer Hubs group, and related cards all read from the same registry.
4. No public directory card contains implementation notes, editorial-review status, or duplicate path lists.
5. Search is either genuinely sitewide across hubs/resources or explicitly labelled **Search Directory**.
6. Country/subregion selection is visibly a preference, not a claim that every page is localized; Global browsing remains available.
7. Saved Resources works from desktop and mobile and returns visitors to the source resource.
8. Magazine is a distinct publication journey, while free guides/tools/newsletter remain clearly free.
9. Representative journeys from the brief can reach a hub, guide/tool/support result, and a next action without being sent back to generic Start Here after choosing a hub.

## Overall recommendation

**Retain the current registry-led direction and canonical URLs, but reduce global exposure.** The highest-value change is consolidation: one compact header, one hub directory, one resource library, one local-support directory, and a concise footer. Do not add more navigation. Remove public workflow language and unsupported/placeholder claims, verify each exposed destination, and use the shared registry to prevent homepage, menu, footer, breadcrumb, and related-content drift.
