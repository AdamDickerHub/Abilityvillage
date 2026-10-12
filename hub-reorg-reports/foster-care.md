# Foster & Adoptive Families hub inventory

> **Scope:** read-only inventory of the existing `/foster-care` hub. No application source, routes, guides, tools, forms, downloads, or privacy/consent behavior were changed. “Foster & Adoptive Families” is the requested working name; the application’s canonical shared-navigation label is **Foster Care Resource Hub**.

## Structured fields

```yaml
id: foster-care
label: Foster & Adoptive Families
primary_href: /foster-care
existing_routes:
  - /foster-care
  - /foster-care/parents
  - /foster-care/children-disabilities
  - /foster-care/children-with-disabilities -> /foster-care/children-disabilities (redirect alias)
  - /foster-care/financial
  - /foster-care/agencies
  - /foster-care/legal
  - /foster-care/transition
  - /foster-care/adoption
  - /foster-care/international
  - /foster-care/support
  - /foster-care/trauma
  - /foster-care/mental-health
  - /foster-care/resource-pack
  - /tools/foster-care-transition-plan
  - /foster-care/partner-with-us
published_assets:
  - Foster Care Resource Hub landing: guided starts, eight deep-dive cards, placement guide, rights accordion, organizations, local-directory links, and printable/shareable landing guide
  - Becoming a Foster Parent guide (/foster-care/parents)
  - Fostering Children with Disabilities guide (/foster-care/children-disabilities)
  - Financial Support; Agencies & Choosing; Legal Rights; Aging Out & Transition; Foster-to-Adopt; International Systems guides
  - Support & Respite Care; Trauma-Informed Parenting; Child Mental Health guides
  - Foster Care Resource Pack (/foster-care/resource-pack): printable / Save as PDF one-page pack and first-30-days checklist
  - Life After Foster Care Plan (/tools/foster-care-transition-plan): browser-local, printable transition-planning tool
  - Partner with the Foster Care Resource Hub (/foster-care/partner-with-us): review-first partnership information path
proposed_shortcuts:
  - label: Prepare to foster
    target: /foster-care/parents
    status: published
    reason: Existing landing start path and comprehensive guide cover eligibility, licensing, training, home study, matching, and agency questions.
  - label: Support a child in care
    target: /foster-care/children-disabilities
    status: published
    reason: Existing landing start path is explicitly “I am supporting a child now” and leads here for school, care, placement, disability rights, and advocacy guidance.
  - label: Transition & adoption support
    target: unpublished
    status: unpublished
    reason: Transition (/foster-care/transition) and foster-to-adopt (/foster-care/adoption) are separate published guides; no single existing route or sufficient unified landing topic covers both. Do not direct this combined label to only one guide or invent an anchor.
navigation_risks:
  - "Broken internal link: Footer and Home use /foster-care/foster-parents, which has no App.tsx route. The published canonical preparation route is /foster-care/parents."
  - "Preserve the registered /foster-care/children-with-disabilities redirect alias while preferring /foster-care/children-disabilities in new links; removing it would break incoming/legacy use."
  - "Naming collision risk: shared registry, header/footer, tests, metadata, and page title use ‘Foster Care Resource Hub’; the requested ‘Foster & Adoptive Families’ is not the current canonical public label. Keep the canonical label or formally coordinate all navigation/metadata/test references."
  - "Coverage risk: the landing page’s eight-card deep-dive collection omits published Support & Respite, Trauma-Informed Parenting, Child Mental Health, and Resource Pack from that collection; do not treat omission as unpublished content."
  - "Potentially misleading cross-program presentation: the Foster Care Resource Pack presents PCAFC/CHAMPVA/VA Caregiver Support Line items beside foster-care benefits and respite. Preserve the pack, but require human source/scope clarification before highlighting these as general foster-family benefits."
  - "No combined ‘Transition & adoption support’ destination exists. A shortcut to either /foster-care/transition or /foster-care/adoption alone would overpromise scope."
preservation_actions:
  - Preserve every published guide, Resource Pack print/Save-as-PDF behavior, first-30-days checklist, landing PrintShareBar, directory searches, organization resources, and partnership path; no deletion is proposed.
  - Preserve the Life After Foster Care Plan’s browser-local storage key, clear action, print action, informational/non-eligibility disclaimer, and statement that entries stay in the browser unless printed.
  - Preserve the children-with-disabilities redirect alias and correct the separate broken /foster-care/foster-parents links only by pointing them to the existing /foster-care/parents route.
  - Preserve the scoped 2024 AFCARS 27% special-health-care-needs wording, source link, explanatory scope caveat, and quarterly human-review monitor; the monitor explicitly must not auto-edit user-facing content.
  - Preserve trauma-informed, crisis, legal, financial, and adoption caveats; retain state/local variation and professional-advice boundaries rather than collapsing them into shortcut copy.
  - Keep transition and adoption as distinct destinations until a genuinely published combined pathway exists; leave the requested combined shortcut unpublished rather than inventing content or an anchor.
report_path: /home/ubuntu/abilityhub/hub-reorg-reports/foster-care.md
```

## Evidence basis

| Evidence | Finding |
|---|---|
| `shared/communityHubs.ts:19`; `client/src/data/communityHubs.ts:25` | Canonical id is `foster-care`, canonical route is `/foster-care`, and the shared public label is **Foster Care Resource Hub**. The presentation describes family, agency, and adoption support. |
| `client/src/App.tsx:377, 547-560, 625` | Confirms the landing page, 12 foster-care content routes, the children-with-disabilities redirect alias, the Resource Pack, and the public transition-planner tool route. `:364` registers the foster-care partnership page. |
| `client/src/pages/FosterCare.tsx:13-22, 60-64, 96-118, 236-243` | The landing page publishes eight deep-dive cards organized as Start and prepare / Support a child and protect stability / Plan permanency and the next chapter, plus the Resource Pack CTA. It has no published `id` anchors. |
| `client/src/pages/FosterCare.tsx:101-103` | Existing guided starts already map “becoming a foster parent” to `/foster-care/parents`, “supporting a child now” to `/foster-care/children-disabilities`, and next-chapter planning to the private printable tool. |
| `client/src/pages/foster-care/FosterParents.tsx:22-28, 101-128`; `FosterCareAgencies.tsx:25-31, 96-170` | Preparation route has substantive licensing, training, home-study, matching, and agency-choice content. |
| `client/src/pages/foster-care/FosterChildrenDisabilities.tsx:27-35, 79-160` | Child-support route has substantive disability, IEP/ESSA/Medicaid rights, therapeutic-care, advocacy, and key-resource content. |
| `client/src/pages/foster-care/FosterCareTransition.tsx:25-31, 52-184`; `FosterCareAdoption.tsx:25-31, 37-199` | Transition and adoption are separate comprehensive, published guides; the latter explicitly distinguishes reunification-focused fostering from foster-to-adopt. This supports the **unpublished** combined shortcut result. |
| `client/src/pages/FosterCareTransitionPlanner.tsx:17, 33-52, 57, 76-100`; `server/caregiverFosterPlanning.test.ts:18-34` | The planner is public, browser-local, printable, informational, and linked from the landing page; these behaviors are test-protected. |
| `client/src/pages/foster-care/FosterCareResourcePack.tsx:34-45, 188-230` | Resource Pack is an existing printable asset with a first-30-days checklist and must be retained. |
| `client/src/components/Footer.tsx:75-79`; `client/src/pages/Home.tsx:1926-1930`; `client/src/App.tsx:547-549` | Footer and Home reference the unregistered `/foster-care/foster-parents`; the actual route is `/foster-care/parents`. The parallel children alias is intentionally registered as a redirect. |
| `client/src/pages/foster-care/FosterCareResourcePack.tsx:54-56, 79, 139, 167-173` | The Resource Pack contains PCAFC/CHAMPVA/VA references in foster-care benefit/support sections. This inventory flags scope clarity only; it does **not** recommend removing the asset. |
| `server/fosterCareHubStatistic.test.ts:6-14`; `server/fosterCareStatistic.test.ts:7-18`; `server/scheduledFosterCareSourceReview.ts:1-5, 19-26, 44-64` | The scoped 2024 AFCARS statistic/source and a human-reviewed, no-auto-edit monitoring safeguard are protected. |
| `server/communityHubResourceNaming.test.ts:27-50`; `server/communityHubs.test.ts:10-35`; `server/hubStartPaths.test.ts:8-21` | Canonical Resource Hub naming, exact shared registry, direct hub-link requirements, and the preparation start path are covered by tests. |

## Route and shortcut decision notes

- **No `#topic-N` anchor is proposed.** The landing page has published material, but it does not have a stable existing anchor system and does not publish a unified transition-and-adoption topic. Creating one merely to make the requested combined label resolve would invent a destination.
- **The two published shortcut targets should remain direct routes.** They do not require landing-page anchors and already match the hub’s own first-step language.
- **`/housing/aging-out` is a valid adjacent route** linked from the transition planner, but it is a Housing Hub page and is not substituted for the Foster Care transition guide.
