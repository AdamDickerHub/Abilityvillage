# Ability Village sitewide IA synthesis and implementation plan

**Status:** Implementation planning document; no application code, CMS records, forms, or redirects were changed.  
**Evidence reviewed:** the reorganization brief; all 16 hub audits; Global 01–05; the route/content-source scan; the published-content catalog summary; `shared/hubArchitecture.ts`; `client/src/App.tsx`; and `server/sitemap.ts`.

## Executive decision

Ability Village does **not** need more top-level sections or replacement hub URLs. It already has the foundation for the requested model:

- a shared registry with **16 canonical hub roots**, five groups, related-hub relationships, and task metadata (`shared/hubArchitecture.ts`);
- registered public routes for the main journeys (`App.tsx`);
- a public resources route, article feed, podcast catalogue, condition index, and directory;
- sitemap sections for static pages, conditions, published blog posts, upcoming/ongoing events, published podcast shows, and directory filter pages (`server/sitemap.ts`);
- published catalog evidence of **39 blog posts**, **8 published podcast shows**, **6 published podcast episodes**, and **104 upcoming events** as of 2026-10-18. These counts are inventory evidence only—not a reason to force items into every hub.

The principal problem is **overexposure and duplication**, not a lack of pages. Old mega-menus, flat mobile lists, oversized footer columns, repeated Start Here blocks, repeated local-directory modules, and long hub landing pages compete with the registry-led model. The implementation should consolidate presentation around a stable set of existing destinations, preserve direct URLs, and use contextual links rather than create duplicate copies.

> **Implementation rule:** A route being registered in source is evidence that it is declared; it is not by itself production HTTP or content-readiness verification. “Confirmed” below means source/audit-confirmed route or data behavior. Every globally exposed link still requires browser/link verification before publishing.

## Target operating model

| Visitor need | Canonical destination | What it must do | What it must not become |
|---|---|---|---|
| I do not know where to begin | **Start Here** — `/start-with-your-situation` with `/guides/getting-started` retained | Orient a visitor, then move them to a hub, guide, tool, or support action | A loop visitors return to after choosing a hub |
| I know my broad topic | **Explore Our Hubs** — `/hubs` | Show 16 hubs once, grouped under five headings, with one Explore Hub action per card | A second homepage, task-path catalogue, or public editorial-workflow notice |
| I know the format/task | **Resources & Tools** — `/resources` | Become the shared browse index with verified type, hub/topic, and region metadata | A competing blog, events, community, shop, or directory catalogue |
| I need local organizations or professionals | **Find Local Support** — focused `/find-help` entry; `/directory` results | Carry need/location into the one directory results experience and distinguish Professionals from Organizations | A second hub directory or a claim of universal/local coverage |
| I want publication information | **Magazine** — `/magazine` | Explain the publication, show confirmed preview/status, and offer only confirmed reader action | A 16-hub directory or invented issue, price, purchase, or launch journey |
| I want to contribute or support the organization | **Get Involved** — `/get-involved` | Direct visitors to verified contribution, volunteer, sponsorship, advertising, organization, or partnership paths | A mixture of unverified forms, donation promises, and outside opportunities |
| I want organizational information | **About** — `/about`, `/contact`, standards/legal pages | Explain mission, trust, standards, accessibility, legal information, and contact | A directory-statistics or promotional-count surface |

### Global navigation decision

Use the six primary destinations named in the brief, in this order:

1. **Start Here**
2. **Explore Our Hubs**
3. **Resources & Tools**
4. **Magazine**
5. **Get Involved**
6. **About**

Keep **Search Directory**, location preference, Saved Resources, urgent/crisis access, Contact, and any verified Support action as secondary controls. Do not label a directory-only control “Search” as though it searched the whole site. Do not expose placeholder social links, unsupported totals, or CMS navigation entries until destination/relevance validation is complete.

## Evidence-led findings

### 1. Preserve URLs; standardize the presentation layer

The hub registry is the authoritative source for the 16 hub root paths. It preserves the route `/medical-tourism` while the visitor-facing label is **Care Travel Planning**, for example. The route itself should not be renamed merely to standardize the label. All canonical hub roots, focused guide pages, working tools, condition routes, articles, podcasts, and other direct content paths remain discoverable through context and the library.

The registry needs presentation governance, not a replacement:

- Use its IDs, root paths, group order, descriptions, and related-hub IDs in the header, `/hubs`, breadcrumbs, homepage, footer, and related-hub cards.
- Standardize the visitor name **Self-Advocacy & Adult Neurodiversity** (with hyphen) while explicitly preserving inclusive scope for disabled self-advocates beyond neurodivergence.
- Retain legacy/current H1 strings only where needed for compatibility during copy migration; do not create duplicate hub pages.
- Keep `reviewStatus` internal. It is currently rendered as public review language in the directory and must not be exposed publicly.

### 2. One hub landing template, with honest optional sections

Every hub should use this order, while preserving working content in existing focused guides before shortening the landing page:

1. `Home > Hubs > [Visitor-facing hub name]`, one H1, concise introduction, and **only approved** artwork.
2. **What would help you today?** — exactly three **unnumbered**, independent, direct actions.
3. **Explore Topics** — concise cards leading to existing focused pages.
4. **Tools & Checklists** — only working tools/printables, with accurate privacy/print wording.
5. **Find Support** — one local-support pattern, clearly differentiated from urgent help and not presented as an endorsement or availability guarantee.
6. **Articles, Stories & Media** — only published, verified material; hide when empty.
7. **From Ability Village Magazine** — only a confirmed relevant feature or accurate general preview/status; hide an empty hub-specific slot.
8. **People Behind This Hub** — only an approved profile plus a suitable feedback route; otherwise hide.
9. **Related Hubs** — one controlled set of three or four registry-defined hubs.
10. **Support This Hub** — verified partnership/sponsorship/optional products last, with disclosure and descriptive labels.

The common defect is the same across hubs: automatic `HubTaskPathways` and custom content create two or more start systems; `Step 1/2/3`, progress trackers, Start Here video transcripts, and root-anchor links make independent browsing look like a course. Retain the useful media and tool assets, but demote them to their correct sections. Do not delete a guide just because its summary is removed from a hub.

### 3. `/resources` is an index, not a replacement for canonical formats

`/resources` is currently a static hard-coded catalogue. `/blog` is the record-backed editorial feed, `/podcasts` is a moderated source-attributed catalogue, and `/flyer` is a separate printable destination. The target is a **single discovery index**, not a second copy of those collections:

- Types: **Guide, Checklist, Tool, Article, Video, Podcast, Printable**.
- Filters: **Hub/topic**, **content type**, and **country/region**.
- Card metadata: type; primary hub only when deterministically mapped; related hubs where supported; applicability/region only when verified.
- Retain `/blog` and `/blog/:slug` under the visible collection label **Articles & Stories**; retain `/podcasts` as the canonical podcast catalogue; retain `/flyer` and working tool/printable URLs.
- Do not publish a standalone Videos destination: the audit found no verified `/videos` route or catalogue.
- Keep **Find Local Support** as a clearly labeled handoff to `/directory`, not a resource content type.

Blog records have category, tags, date, and country fields but **no structured primary-hub field**. Do not auto-assign the 39 published posts to hubs. Podcast hub/country tags may be used only after exact public values and relevance are validated.

### 4. One local-support results system

`/directory` is the evidence-backed results destination for Professionals and Organizations. `/find-help` should remain as a stable entry URL but be reduced to a short decision page. `/professionals` overlaps Directory and must remain available during compatibility/SEO/query review; it is **not** approved for a redirect in this plan.

Use URL filters as authoritative state for a results page. Treat saved/detected location as an explicitly described preference/suggestion, never as proof that guidance is localized. Do not silently broaden geography. Preserve loading, no-results, limited-coverage, error, reset, and active-filter states. Remove hard-coded area/provider totals unless one shared live source and refresh definition are verified.

### 5. Separate free guidance from commercial and contribution paths

- **Magazine:** current audited state is preview/update—not a verified paid issue/subscription/checkout path. Keep `/magazine` distinct from free Articles & Stories.
- **Get Involved:** consolidate decision-making here, but show a choice only if its destination/form behavior is verified. Outside volunteer discovery must not be confused with applying to volunteer for Ability Village.
- **Sponsorship, fundraising, and shop:** are separate transactions/states. Place them after free support. `/sponsors` may be operational only when provider/auth/inventory are configured; `/give` includes provider-pending journeys; `/shop` is an external merchandise journey whose availability/price/partner claims need maintenance.
- **Forms:** no testing or IA artifact should submit, expose, or enumerate private submission data. Pass hub/enquiry context only after backend-supported form types are verified.

## Phased implementation plan

### Phase 0 — Establish control and a release baseline

**Purpose:** make the implementation safe before visual reorganization.

| Work item | Deliverable / acceptance rule | Dependencies |
|---|---|---|
| Adopt this inventory and mapping as the migration ledger | Each route family has a named owner/action; no removal is inferred from a duplicate surface | Editorial + product owners |
| Snapshot the live CMS navigation and redirects privately | Validate visible menu records, active redirect records, status codes, chains/loops, unpublished targets, and collisions with named routes | CMS/admin access; do not publish private data |
| Create a link-validation matrix | Test every globally exposed URL, all three task actions per hub, `#topic-*` anchors, directory query semantics, and footer links | Staging/prod browser access |
| Define content metadata governance | Controlled fields for content type, primary hub, related hubs, applicability/region, source, review date, and publish state | Editorial ownership; CMS/schema implementation decision |
| Freeze unsupported claims | Remove/hold hard-coded directory totals, unverified prices, launch dates, availability/coverage claims, and placeholder social links pending proof | Legal/editorial review |

**Exit criteria:** active CMS navigation/redirect inventory is reviewed; a source-to-destination test list exists; no planned redirect lacks a verified destination and query behavior.

### Phase 1 — Shared naming, global navigation, and hub directory

**Purpose:** establish the visitor’s top-level mental model without deleting useful content.

1. Use `HUB_ARCHITECTURE` as the sole source for hub names, ordering, paths, group headings, descriptions, related hubs, and visual marks where approved.
2. Build the compact six-item header and equivalent mobile hierarchy; make `/resources` a visible primary destination.
3. Rebuild `/hubs` as grouped cards with badge/icon, canonical visitor-facing name, short description, and one **Explore Hub** link. Preserve search/filter if working.
4. Replace oversized footer columns with **Hubs**, **Resources & Tools**, **Magazine**, **Get Involved**, and **About**; retain urgent support, contact, accessibility, privacy, terms, and sitemap.
5. Remove public implementation/editorial-review copy, legacy panel duplication, placeholder social destinations, and ambiguous directory-only “Search” labeling.

**Acceptance checks:** desktop/mobile labels/order match; all 16 hub routes appear once in the shared directory; no public card shows workflow status or three-path list; each globally exposed destination is tested as relevant and available.

### Phase 2 — Apply the hub template and reduce duplicate landing content

**Purpose:** improve within-hub flow while retaining deep links.

1. Refactor the shared hub shell so it does not automatically inject duplicate Start Here/progress/related/supporter content into the primary task block.
2. Implement one unnumbered three-choice component per hub. Repair direct destinations before exposure; root-returning stripped fragments are **review-needed**, not acceptable task links.
3. Move long guide-like prose to the existing focused pages; add parent-hub breadcrumb/return link, region label, source/review date, and one useful next action there.
4. Consolidate each hub’s directory launchers, organization cards, and final CTAs into one Find Support section; retain emergency paths separately.
5. Render only available editorial, Magazine, people, and artwork sections. Move products/partnership to the end.

**Hub-specific high-priority repairs:**

- Correct all generic `#topic-*` task choices that are stripped to a hub root or lack authored anchors (particularly self-advocates, funding, men’s health, care travel, history, and others noted in hub reports).
- Fix known surfaced-route discrepancies before surfacing them broadly: `/benefits-appeal-readiness` versus `/benefits/appeal-readiness`; `/education/504-plan` versus `/education/504`; generic dentistry directory filters; outdated Veterans crisis shortcut; and any unverified `/technology/smart-home` link.
- Keep urgent routes prominent and scoped: Veterans’ dedicated `/veterans/crisis-situations`; health/postpartum safety; housing emergency support; and travel-planning emergency boundary.

**Acceptance checks:** exactly one primary task set per hub; choices are not numbered or tracked; every choice has a distinct verified target; optional/empty sections do not render; related hubs are limited to 3–4; no hub sends a chosen visitor back to general Start Here as the primary next step.

### Phase 3 — Library, guide metadata, and local-support consolidation

**Purpose:** connect content without duplicating it.

1. Make `/resources` filterable only after content metadata is supported and reviewed. Begin with verified static cards and canonical links to `/blog`, `/podcasts`, `/flyer`, tools, and conditions.
2. Present `/blog` as **Articles & Stories** while retaining URL and pagination/search behavior. Map primary hub only through controlled editorial review.
3. Present podcasts as a canonical media format under `/podcasts`; preserve source attribution and publisher links. Do not invent a video library.
4. Make `/find-help` a focused **Find Local Support** gateway and `/directory` the results destination; review `/professionals` equivalence before any merge/redirect.
5. Define one location contract: directory URL filters win; a selected/detected preference is a clearly disclosed suggestion; guide localization requires record-level evidence.

**Acceptance checks:** resource cards show verified metadata; no duplicate article/podcast catalogue is created; directory category/type URLs return the scope their labels promise; selection does not imply coverage/localization; no hard-coded listing totals appear without a shared source.

### Phase 4 — Magazine, contribution, and commercial journeys

**Purpose:** complete secondary journeys without misleading visitors.

1. Rebuild `/magazine` around purpose, audience, approved preview/cover, confirmed status, and one real reader action; remove the full hub grid.
2. Rebuild `/get-involved` as a compact decision page. Verify a destination for every choice; do not label a browse route as a submission route.
3. Separate Ability Village volunteer application, outside opportunities, sponsorship, external merchandise, fundraising, contributor/advertiser contact, and partnership. Retain disclosures and pending-state honesty.
4. Fix contact-context handling only after backend accepted enquiry types are confirmed. Remove unapproved response-time promises.

**Acceptance checks:** no invented issue, price, launch, purchase, leader, form, or response promise; free newsletter and paid magazine are distinguished; products follow free guidance; each CTA arrives at a matching verified journey.

### Phase 5 — Validation, accessibility, and discoverability

**Purpose:** confirm the reorganized architecture actually works.

- Run desktop/mobile, keyboard, focus-visible, Escape/focus-return, readable-text, breadcrumb, and print/save checks.
- Run representative journeys from the brief without submitting forms, purchasing, subscribing, or exposing private data.
- Verify sitemap coverage for canonical public routes and review whether indexable published CMS pages need a controlled sitemap source. Do not add private/admin/account/submission/preview/session routes to the sitemap.
- Validate canonical/redirect behavior, no chain/loop, query preservation, and stale aliases. Preserve existing redirects unless a tested replacement is approved.

**Exit criteria:** every global destination and primary task link passes browser verification; representative journeys reach a relevant guide/tool/support action; source/review/region labels are present where needed; sitemap/nav do not expose private, placeholder, or duplicate destinations.

## Implementation dependencies and blockers

| Area | Confirmed evidence | Blocker or decision needed |
|---|---|---|
| Hub authority | Registry holds all 16 canonical roots and relationships | Shared component refactor must avoid public `reviewStatus` and duplicated UI |
| Article mapping | 39 published posts exist | No structured primary-hub field; editorial mapping required |
| Podcast mapping | 8 shows / 6 episodes; record tags exist | Validate exact public tags before hub/filter use |
| Video collection | No verified `/videos` route/catalogue | Do not expose a Videos destination yet |
| Local-support counts | Directory is DB/static-source backed | No approved shared live count definition for public totals |
| Region behavior | Directory supports URL location filters; Global remains available | Align detected/preference/URL states and label nonlocalized guidance |
| Magazine commerce | `/magazine` preview route exists | Issue, launch, price, format, sale/subscription/checkout are not established here |
| Contribution forms | Contact, volunteer application, sponsor workflow exist in audited source | Verify form routing, accepted enquiry types, and confirmation language; do not expose submissions |
| Redirects | App aliases and CMS redirect subsystem exist | CMS redirects are live data; need private audit before changing or adding mappings |
| Sitemap | Static and dynamic maps exist; private paths excluded by intent | CMS indexable pages/static-route drift and actual `lastmod` policy require review |

## Representative-journey validation script

These are **required post-implementation tests, not claims that they have been completed**.

1. First-time visitor: Home → Start Here or `/hubs` → one hub → relevant guide/tool → specific next action.
2. Parent: `/parents` → school-support choice → an education guide/checklist → return to parent hub.
3. Canadian caregiver: `/caregivers`/Funding → content explicitly marked Canada/applicability → Directory country scope preserved, without asserting localization elsewhere.
4. Adult considering housing: `/housing` → options/planner → support/rights or local-support action with coverage controls.
5. Dental visitor: `/dentistry` → preparation/find-care/coverage action → verified directory or guide; petition remains optional.
6. Veteran: `/veterans` → guide/local-support action with U.S./VA scope clearly labeled and dedicated crisis path available.
7. Magazine reader: `/magazine` → accurate preview/status → only a confirmed action.
8. Sponsor/contributor: `/get-involved` → matching verified route/form with correct context and no response-time promise.

## Final recommendation

Implement **consolidation before expansion**. Preserve the useful, tested destination set; make the registry and canonical routes visibly authoritative; reduce every global and hub surface to its unique job; and leave unavailable editorial, people, Magazine, video, pricing, and local-coverage sections hidden. This delivers the requested journey—**Home → Start Here or Hub → relevant guide/tool/support resource → useful next action**—without risking fabricated content, unsafe redirects, or a second catalogue for every topic.
