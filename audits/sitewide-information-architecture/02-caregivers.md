# Caregivers hub IA audit

- **Hub:** Caregivers (`caregivers`)
- **Canonical route:** [`/caregivers`](/caregivers)
- **Audit basis:** `shared/hubArchitecture.ts`, `client/src/pages/Caregivers.tsx`, shared `PageLayout`/`HubTaskPathways`/related-resource components, registered public routes, caregiver tests, and the sitewide reorganization brief.
- **Scope note:** Audit only; no application code was edited.

## Executive assessment

The hub has a strong amount of useful caregiver content and working public destinations, but it is not yet a clean implementation of the requested shared template. `PageLayout` supplies the breadcrumb, H1, concise subtitle, approved hero artwork, automatic hub navigation, and the shared three-card `HubTaskPathways` block. The page then adds a second, much longer information architecture: a custom start guide, quick actions, product links, deep-dive guide cards, respite, support groups, financial help, wellbeing, crisis, related resources, a second local directory block, two promotional guide CTAs, FAQ, and a closing support CTA. This makes the landing page a long content catalogue rather than a concise hub directing visitors to focused guides and tools.

## Existing sections and working destinations

### Shared shell and template content

- `PageLayout` receives `breadcrumb={[{ label: "Caregivers Resource Hub", href: "/caregivers" }]}` and therefore renders **Home > Caregivers Resource Hub > Caregivers Resource Hub** (the current crumb is linked even as the page title). The requested visitor-facing pattern is **Home > Hubs > Caregivers**.
- The shell renders H1 **Caregivers Resource Hub**, subtitle, badge **Family · Professional · Respite**, approved artwork `/manus-storage/section-caregivers_fd2e5261.jpg`, automatic “On this hub” navigation, and `HubTaskPathways`.
- `HubTaskPathways` is driven by `shared/hubArchitecture.ts` and correctly provides exactly three independent choices:
  1. **New to caregiving** → `/tools/care-information-sheet` (labelled “Start a caregiver plan”)
  2. **Respite & backup care** → `/caregivers/respite`
  3. **Caregiver pay & benefits** → `/caregivers/paid-programs`
- The shared pathway also adds **Browse all Support Hubs** → `/hubs`, a Start Here video and related-hub pills. The three cards are useful, but the first label/action is slightly mismatched (a care-information sheet is not necessarily a complete “plan”).
- Architecture record: description “Support for family and professional caregivers, including respite, private planning tools, and paid-caregiver pathways”; `reviewStatus: "editorial review needed"`; related hubs are `parents`, `funding`, `veterans`, `housing` (four, within the requested maximum).

### Custom page content and destinations

- `CaregiverStartGuide` (`#start-here`) is an interactive starting-path component with family/professional/uncertain pathways, private saved-plan language, and links to `/caregivers/family`, `/directory`, `/tools/appointment-preparation`, `/tools/caregiver-respite-planner`. Tests confirm local emergency-services language and that the guide does not diagnose; private plan storage is user-scoped.
- `CaregiverQuickActions` (`#caregiver-practical`) adds three practical actions: care-information sheet, medication-change tracker (`/tools/medication-change-tracker`), and secure plan sharing (`/caregivers/plan/sharing`). Tests confirm print/browser-only care tools, owner-scoped medication data, and expiring/revocable limited share links.
- “Everything a Caregiver Needs” (`#caregiver-guides`) links to focused existing pages including `/caregivers/family`, `/caregivers/professional`, `/caregivers/burnout`, `/caregivers/respite`, `/caregivers/legal-financial`, `/caregivers/paid-programs`, `/caregivers/end-of-life`, `/caregivers/international`, and `/caregivers/resource-pack`.
- `HubProductCollection` (“Books and practical resources”) contains affiliate/product-search links and labels the CTA **Buy Now** in the shared component. This is placed before the core guidance and conflicts with the brief’s requirement to keep free guidance ahead of optional products and use neutral labels such as “Browse Books”/“View Options.”
- Respite section (`#respite-care`) includes descriptive respite cards and `/directory?q=respite`.
- Support groups/organizations (`#caregiver-support`) uses `OrgFilterBar` with published support-group data.
- Financial assistance (`#caregiver-financial`) includes U.S., Canada, UK and Australia entries with external links: Medicaid HCBS, ABLE, Canada caregiver amount, UK Carer’s Allowance, and Australia Carer Payment.
- Wellbeing (`#caregiver-wellbeing`) includes burnout/wellbeing cards and `/directory?q=caregiver+mental+health`.
- Crisis (`#caregiver-crisis`) provides phone links for listed crisis resources. Keep this safety route prominent and do not fold it into generic directory results.
- `RelatedResources` is rendered after crisis with caregiver/respite/burnout/family/support/financial/legal/health/mental-health tags. It is a generic dynamic resource list, not the requested concise **Articles, Stories & Media** collection.
- A second **Find Caregiver Support Near You** section links to four directory searches: respite providers, support groups, mental-health services, and financial assistance. `HubLocalDiscovery` already renders earlier in the shared shell, so this is a repeated local-search pathway.
- “Caregivers Resource Pack” → `/caregivers/resource-pack` and “Caregiver Benefits Guide” → `/caregivers/benefits-guide` are two additional CTAs. The benefits copy says “everything you're entitled to,” which overstates eligibility.
- `PeopleAlsoAsk` repeats financial, respite, burnout, and paid-caregiver answers already represented by the guide, financial, wellbeing and crisis sections.
- Closing CTA repeats directory support (`/directory?q=caregiver`) and adds `/contact`.

### Registered public routes / child pages

The route table confirms these remain public and should be preserved: `/caregivers`, `/caregivers/family`, `/caregivers/professional`, `/caregivers/burnout`, `/caregivers/respite`, `/caregivers/legal-financial`, `/caregivers/paid-programs`, `/caregivers/end-of-life`, `/caregivers/international`, `/caregivers/resource-pack`, `/caregivers/benefits-guide`, `/caregivers/partner-with-us`, `/caregivers/plan/sharing`, `/caregivers/plan/shared/:token`, `/tools/care-information-sheet`, `/tools/care-team-question-builder`, `/tools/medication-change-tracker`, `/tools/appointment-preparation`, and `/tools/caregiver-respite-planner`. Existing tests cover caregiver start-guide behavior, toolkit privacy, family action pathways, and directory navigation.

## Current template fit

| Requested template area | Current fit | Evidence / assessment |
|---|---|---|
| Breadcrumb + concise intro + approved artwork | **Partial** | Shared shell supplies intro/artwork, but breadcrumb is duplicated/misnamed and does not use the requested Home > Hubs > Caregivers wording. |
| Exactly three independent useful task choices | **Partial** | Shared `HubTaskPathways` has exactly three and is not sequential; custom Start Guide and Quick Actions add competing “starting” choices immediately below. |
| Concise Explore Topics | **No** | “Everything a Caregiver Needs — Deep Dive Guides” is a large card catalogue plus many subsequent full sections. Move detail into child pages and keep a short topic set. |
| Tools & Checklists | **Partial** | Several working tools exist, but they are split across Start Guide, Quick Actions, resource pack and deep-dive blocks rather than one labelled section. |
| Find Support | **Partial / duplicated** | Shared `HubLocalDiscovery`, respite/support-group directory links, and a second four-card local-search block repeat the same task. |
| Articles, Stories & Media | **No** | `RelatedResources` is generic; no clearly labelled hub editorial/media collection is present. Hide the section if there are no published records rather than inventing cards. |
| Accurate Magazine connection | **No** | No Caregivers magazine feature/preview/issue-status block is rendered. Link to `/magazine` only if the destination has an accurate preview or published caregiver feature. |
| People/feedback | **No public hub section** | A partnership profile exists in `shared/hubPartnershipProfiles.ts` and `/caregivers/partner-with-us` is registered, but no approved hub-leader profile or feedback route is rendered. Do not invent a person. A partnership CTA belongs after support, not in the main task flow. |
| Related hubs | **Yes, with review** | Architecture provides four: Parents, Funding, Veterans, Housing. Keep four only if each is genuinely useful; no extra related lists should be added. |
| Support/partnership after main support | **No / misplaced** | Closing support CTA is after repeated support content, but product collection appears much earlier. Reorder free guidance, tools, local support, editorial, then partnership/sponsorship/products. |

## Regional and safety notes

- The page mixes U.S., Canadian, UK and Australian programs. Region labels are present in the financial-program data, but the introductory copy, FAQ, resource pack and benefits CTA can read as globally applicable. Add a clear country/region label to each guide/card and state that eligibility, amounts, deadlines and program availability vary.
- The FAQ claims that family caregivers “may qualify” for Medicaid self-direction, FMLA, tax deductions, grants and federal support; this needs authoritative, dated sources and explicit U.S./state boundaries. “Everything you're entitled to” should be removed or qualified.
- The page says the directory contains “thousands” of organizations across “USA, Canada, UK, and Europe.” This is a hard-to-support coverage claim and should be derived from the same underlying directory data or replaced with a plain coverage limitation.
- Preserve the crisis phone pathways and the explicit local-emergency instruction from the Start Guide. Crisis support should remain distinct from caregiver stress/wellbeing and directory search. Do not silently broaden geography when no directory match exists.
- Keep private-tool boundaries: browser-generated/printable tools should continue to say what is and is not uploaded; medication data and shared plans should retain owner scope, expiry and revocation safeguards. The page should not imply that a planning tool provides medical, legal or benefits advice.

## No-invention gaps

1. No approved caregiver leader profile or named feedback route is evidenced; omit **People Behind This Hub** until editorial approval and a real route exist.
2. No caregiver-specific published Magazine story/preview is evidenced in the landing page; do not add a title, cover, issue, pricing or purchase claim without a confirmed record. Use an accurate `/magazine` preview or hide the section.
3. No clearly surfaced published article/video/podcast collection is evidenced; use only actual records and hide an empty **Articles, Stories & Media** section.
4. No evidence in this audit that the “thousands” directory total is current; do not repeat it.
5. Do not create duplicate guide copies when reorganizing. Preserve child URLs and move explanatory detail to the existing focused pages.

## Prioritized actions

### P0 — retain and protect

- Retain `/caregivers` and every registered child/tool/safety route listed above; no URL changes are required.
- Retain the approved hero artwork, the shared three task pathways, caregiver start-guide privacy/safety language, working printable tools, expiring share links, directory filters, and crisis phone/emergency pathways.
- Keep architecture related hubs to the current four pending relevance review.

### P1 — reorganize

- Make the shared shell the only primary “what would help today?” block. Keep exactly three cards; rename the first action to accurately describe the care-information sheet.
- Replace the duplicated breadcrumb with **Home > Hubs > Caregivers**.
- Consolidate the long page into the requested order: concise **Explore Topics** (links to focused child pages), one **Tools & Checklists** block, one **Find Support** block, published **Articles, Stories & Media** if non-empty, accurate **From Ability Village Magazine** if available, four **Related Hubs**, then support/partnership.
- Rehouse the useful Start Guide and Quick Actions as either a compact secondary tool panel or focused child/tool links; do not present them as a second onboarding flow.
- Merge `HubLocalDiscovery`, respite-directory CTA, support-group directory CTA, wellbeing directory CTA, and the four-card local-search block into one labelled support area with location controls and clear directory/search semantics.
- Move long explanatory material and FAQ answers to the relevant existing guides (`family`, `respite`, `paid-programs`, `legal-financial`, `burnout`, `benefits-guide`) without changing URLs.
- Move affiliate/product collection below free resources and change “Buy Now” to a neutral “Browse Books”/“View Options,” retaining disclosure.

### P2 — merge/review

- Merge or suppress repeated Resource Pack/Benefits Guide promotions; retain one descriptive card in the relevant topic/tools area and use qualified eligibility language.
- Replace generic `RelatedResources` with a real editorial collection, or hide it when no published caregiver records exist.
- Add a Magazine block only after confirming an actual caregiver feature or accurate preview/launch status. Add partnership link after support, using `/caregivers/partner-with-us`; do not imply endorsement.
- Review all program amounts, eligibility statements, country labels, crisis numbers, and directory coverage against authoritative sources with genuine review dates.
- Add source/region/last-reviewed metadata to focused guides and one useful next action on each page.

## Representative route/safety conclusion

Source-level route and test review indicates that the main hub remains public, child guides/tools are registered, and caregiver privacy/safety pathways are deliberately implemented. The primary IA risk is not missing functionality; it is duplication and hierarchy: multiple start flows, repeated local support searches, repeated benefits/respite answers, early commercial content, and no explicit Magazine/editorial slot. Reorganize the landing page around the shared template while preserving all current URLs and the crisis/private-tool safeguards.
