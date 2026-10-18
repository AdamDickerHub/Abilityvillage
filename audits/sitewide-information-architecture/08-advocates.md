# Rights & Advocacy hub audit

- **Hub:** Rights & Advocacy (source title: “Advocates & Legal Resource Hub”)
- **Canonical route:** [`/advocates`]( /advocates )
- **Audit scope:** `shared/hubArchitecture.ts`, `client/src/pages/Advocates.tsx`, shared `PageLayout`/`HubTaskPathways`/`RelatedResources`, registered child routes, relevant source tests, and the supplied sitewide reorganization brief.
- **Evidence basis:** source review only; no application code was changed.

## Existing sections and working destinations

| Current section/component | What it exposes | Working destination/evidence |
|---|---|---|
| Shared hero | H1, introduction, approved hub artwork, badge, breadcrumb | `PageLayout` renders the supplied `heroImage` (`/manus-storage/section-advocates_a6dce518.jpg`); `breadcrumb` is passed as “Advocates & Legal Resource Hub” (`Advocates.tsx:102–108`). Because `section="community"`, `PageLayout` also inserts `Community` and a prominent crisis-support link (`PageLayout.tsx:51–76, 92–95`). |
| Shared task pathways | Three architecture-defined choices | `HUB_ARCHITECTURE` defines exactly three topics and valid action destinations (`shared/hubArchitecture.ts:191–205`): `/advocates#topic-1`, `/advocates/legal-navigator`, and `/advocates/legal-aid`. `PageLayout` injects this block automatically (`PageLayout.tsx:126–128`). |
| Guided start / local discovery / appeal / appointment CTAs | Situation prompt, local directory prompt, appeal preparation, meeting preparation | `GuidedStartCta`, `HubLocalDiscovery`, `AppealReadinessCta`, and `AppointmentPreparationCta` are rendered before the page’s substantive sections (`Advocates.tsx:110–116`). These are useful, but overlap the shared pathway and later support/tool blocks. |
| Product promotion | Search-based books/resources collection | `HubProductCollection` appears before core content (`Advocates.tsx:116`). It is promotional and not a working first-party checklist/tool destination; it should move below free support content. |
| Types of Advocacy | Six descriptive cards | Informational cards only; no destinations (`Advocates.tsx:118–141`). Useful as a concise topic index, but currently expansive and disconnected from focused guide routes. |
| “Be Your Best Advocate…” guide | Long embedded guide with timing, five-step roadmap, phrases, and cross-hub CTAs | In-page `#best-advocate`; working links `/iep-analyzer`, `/education/iep`, `/caregivers/benefits`, `/future-planning` (`Advocates.tsx:143–213`). Existing browser test verifies the content and links (`server/advocatesBestAdvocateBrowser.test.ts`). This is the clearest candidate to preserve as a focused guide/detail page while leaving a summary on the hub. |
| Key laws | Accordion for US, Canada, UK, and international law | Static content in `keyLaws` (`Advocates.tsx:36–43`) rendered by `AccordionList` (`:215–228`). It contains region-sensitive legal claims and should be summarized on the hub with authoritative, dated guide links. |
| IEP Advocacy | Four-step embedded guide, print/share, directory and COPAA links | `/directory?q=iep+advocate` and external `https://copaa.org` (`Advocates.tsx:230–262`). The detail belongs on `/advocates/iep` or another focused guide; the page route is registered in `App.tsx`. |
| Dynamic related resources | Up to three scored cards | `RelatedResources` is rendered with broad tags (`Advocates.tsx:264–268`); its master list can return other hubs, directory, conditions, and guides (`RelatedResources.tsx:25–144, 248–291`). This is not a curated “Articles, Stories & Media” section. |
| Organizations | Six manually listed organizations with region labels and external links | DRA, NDRN, COPAA, Disability Rights UK, ARCH, EDF via `OrgFilterBar` (`Advocates.tsx:269–282`). Useful, but mainly US/UK/Canada/Europe and not a local directory substitute. |
| Find Local Help | Four query links | `/directory?q=disability+rights+attorney`, `iep+education+advocate`, `disability+benefits+counselor`, `disability+legal+aid` (`Advocates.tsx:284–309`). Duplicates `HubLocalDiscovery` and the organization list. |
| FAQ / promotional CTA / printable | PeopleAlsoAsk FAQ, “Know Your Rights. Fight for Them.” CTA, resource pack | FAQ repeats SEO answers already declared in `SEO` JSON-LD (`Advocates.tsx:86–100, 312–320`). CTA sends to directory/contact (`:321–338`); pack remains at `/advocates/resource-pack` (`:340–349`, registered in `App.tsx`). |
| Sponsorship | Sponsor placement | `SponsorPlacement` is after the content (`Advocates.tsx:353–359`), correctly late in page order, but it is generic sponsorship rather than a clearly labeled “Support This Hub” section. |

## Current template fit

**Partially fits, but fails the intended concise hub role.**

- **Breadcrumb + introduction + artwork: fits.** The shared hero supplies the breadcrumb, one H1, concise subtitle, and approved artwork. Note that the generated breadcrumb is `Home > Community > Advocates & Legal Resource Hub > Advocates & Legal Resource Hub`, because the page passes the hub itself as a breadcrumb item; the requested canonical pattern is `Home > Hubs > Rights & Advocacy`.
- **Exactly three independent task choices: structurally fits, presentation fails.** The shared source has exactly three useful destinations (`shared/hubArchitecture.ts:201–205`), but `HubTaskPathways` labels them “Step 1/2/3” (`HubTaskPathways.tsx:23–30`) and calls the block “A clear next step.” This conflicts with the brief’s requirement that choices are independent, not a sequence/completion tracker. The page also adds multiple earlier “start” prompts and four later CTAs, diluting the single choice set.
- **Explore Topics: does not fit.** The page has long “Types of Advocacy,” “Know Your Rights,” embedded family advocacy, and IEP sections, but no concise section explicitly titled **Explore Topics** with focused guide cards. Static claims and long-form instructions should move to existing child routes (`/advocates/ada`, `/advocates/iep`, `/advocates/employment`, `/advocates/housing`, `/advocates/international`, `/advocates/legal-aid`) or `/advocates/legal-navigator` without changing URLs.
- **Tools & Checklists: weak/duplicated.** Working destinations exist (`/advocates/legal-navigator`, `/iep-analyzer`, `/education/iep`, `/advocates/resource-pack`, `/advocates/find-representatives`), but they are scattered through CTAs and embedded guides. `HubLocalDiscovery`, `AppealReadinessCta`, and `AppointmentPreparationCta` are repeated task prompts rather than one concise tool/checklist shelf.
- **Find Support: over-duplicated.** Local discovery, six organization cards, and four directory query cards all serve support discovery. Consolidate to one clearly labeled Find Support block with location/coverage notes, then a short curated organizations subsection if still useful.
- **Articles, Stories & Media: missing as a deliberate section.** `RelatedResources` is generic “Related Resources”; no hub-specific article/story/media collection is rendered. `PageLayout` may append `PodcastHubShelf` automatically for community hubs (`PageLayout.tsx:76, 129`), but this is not an explicit, curated section and should be retained only if published advocates material actually exists.
- **Magazine connection: metadata exists, hub connection is missing.** `client/src/data/hubMagazineVisuals.ts:71` maps `advocates` to “Rights & Advocacy,” and magazine tests require every hub to have a visual mapping. However, `Advocates.tsx` has no direct Magazine link or relevant feature card. Add a factual “From Ability Village Magazine” card only when a published/approved feature or accurate preview is available; otherwise hide the section. Do not imply an issue or article exists.
- **People/feedback: unavailable on this hub.** There is no approved leader profile, people section, or hub-specific feedback route in `Advocates.tsx`. Do not invent one. The existing `/advocates/partner-with-us` route/profile is a partnership/review path, not a “person behind this hub” profile; use it only under support/partnership after main support.
- **Related hubs: fits at three connections.** Shared architecture lists Education, Self Advocacy & Adult Neurodiversity, and Housing (`shared/hubArchitecture.ts:197`), and `HubTaskPathways` renders them (`HubTaskPathways.tsx:93–108`). Keep these three, but use visitor-facing canonical names consistently.
- **Support/partnership after main support: mixed.** `SponsorPlacement` is late, but `HubProductCollection` appears before substantive free guidance (`Advocates.tsx:112–116`). Move products, sponsorship, and partnership below Find Support and any magazine/editorial block. Preserve affiliate/sponsorship disclosures.

## Regional and safety notes

- The page mixes US-specific law and procedures (ADA, IDEA, Section 504, IEP timelines, EEOC/DOJ/OCR complaint routes) with Canada/Ontario AODA, UK Equality Act, EU and CRPD material (`Advocates.tsx:36–43, 95–98`). Keep explicit country/region labels on every guide/card; do not let a generic hub selection imply localization.
- Claims such as “school has 60 days,” “10 days to review,” EEOC “180 days,” AODA “full compliance required by 2025,” and CRPD “185+ countries” are jurisdiction/time sensitive. Move them to focused, sourced guides with genuine review dates; retain the existing disclaimer that this is not legal advice (`Advocates.tsx:212`).
- Keep the shared crisis-support pathway in the hero. The “urgent help when safety cannot wait” content correctly distinguishes emergencies from routine advocacy (`Advocates.tsx:52–56`), but it is embedded in a long family guide. Preserve urgent boundaries and do not route crisis needs through directory or sponsorship CTAs.
- `/advocates/find-representatives` uses explicit U.S./Canada region selection, official lookup links, and states that postal/ZIP data is not stored; preserve this safety/privacy behavior. The child route also links back to the hub and legal navigator.
- Avoid promising representation, outcomes, eligibility, “maximizing entitlements,” or verified local coverage. The current organization descriptions and advocacy-type copy should be checked against current authoritative sources and directory coverage before being presented as local help.

## No-invention gaps

1. No evidence of an approved Rights & Advocacy hub leader or feedback owner; hide **People Behind This Hub** until one is approved.
2. No evidence of a published advocates-specific Magazine feature; hide **From Ability Village Magazine** until an actual feature/preview exists. The shared visual mapping alone is not editorial content.
3. No dedicated published advocates articles/stories/media shelf is evidenced in this page. Do not manufacture cards from the generic related-resource scorer.
4. No single, hub-specific “Explore Topics” card set exists; reuse registered child routes and the legal navigator rather than creating duplicate URLs.
5. Local directory coverage, organization verification status, jurisdiction, cost, eligibility, and availability are not established by this page; label the directory as discovery and ask visitors to confirm directly.

## Prioritized actions

### Retain

1. Preserve `/advocates` and all registered child routes, including `/advocates/legal-navigator`, `/advocates/ada`, `/advocates/iep`, `/advocates/employment`, `/advocates/housing`, `/advocates/legal-aid`, `/advocates/international`, `/advocates/find-representatives`, `/advocates/resource-pack`, and `/advocates/partner-with-us`.
2. Retain the approved hero artwork, three architecture-defined task destinations, legal/financial/medical disclaimer boundaries, urgent crisis link, official-representative lookup safety behavior, print/share controls, and valid resource pack.
3. Retain exactly three related hubs: Education & School Support, Self Advocacy & Adult Neurodiversity (or the approved visitor-facing rename), and Housing & Independent Living.

### Reorganize

1. Change the shared task block’s “Step 1/2/3” presentation to three unnumbered independent choices; rename heading to **What would help you today?** and keep only the three architecture choices as the primary task set.
2. Correct the breadcrumb to the requested `Home > Hubs > Rights & Advocacy` pattern (or the site’s single canonical equivalent) rather than repeating the current page title.
3. Replace the long sequence of pre-content CTAs with a concise **Explore Topics** section linking to the existing ADA/504/IDEA, IEP, employment, housing, international rights, legal aid, and legal navigator pages.
4. Create one **Tools & Checklists** section for the legal navigator, IEP analyzer/meeting preparation, representative lookup, appeal readiness, and resource pack. Keep descriptions action-specific.
5. Create one **Find Support** section using the directory and clearly labeled regional organizations; remove duplicate local-search and four-query blocks, or merge them into one directory action.
6. Move “Be Your Best Advocate…” and the embedded IEP roadmap to focused guide pages while retaining a short summary and one next action on the hub. Preserve URLs by linking to the existing relevant routes; redirect only if a new detail page is necessary.
7. Move the product collection below free resources and rename generic sponsorship placement as **Support This Hub** only if its destination and disclosure are clear. Add `/advocates/partner-with-us` after main support, not before it.
8. Add an explicit Articles/Stories/Media shelf only from confirmed published records; otherwise hide it. Add a Magazine card only for a real approved feature or accurate preview.

### Merge / review

1. Merge `HubLocalDiscovery`, the manual organization list, and “Find an Advocate Near You” into one support journey; retain organization cards only as a small curated regional subset.
2. Merge duplicate FAQ content between SEO JSON-LD and `PeopleAlsoAsk`, keeping one user-visible FAQ source and ensuring answers are jurisdiction-labeled and current.
3. Review every legal deadline, eligibility statement, law summary, and organization description with authoritative sources and visible review dates.
4. Review generic/misleading copy: “Know Your Rights. Fight for Them.”, “will stand in your corner,” “maximizing entitlements,” and broad “across the USA, Canada, UK, and Europe” claims. Replace with precise, non-promissory labels.
5. Run the existing hub tests after reorganization: `server/hubReorganization.test.ts`, `server/hubStartPaths.test.ts`, `server/publicHubUsabilitySmokeBrowser.test.ts`, `server/hubMagazinePreview.test.ts`, and `server/advocatesBestAdvocateBrowser.test.ts`; add assertions for unnumbered task choices, deduplicated support, hidden unavailable sections, and accurate breadcrumb.

**Overall assessment:** retain the routes, artwork, safety pathways, and substantial guide content, but reorganize `/advocates` from a long advocacy landing page into a concise Rights & Advocacy resource centre. The highest-priority defects are numbered “steps” for independent choices, duplicated support discovery, promotional content above free guidance, absent explicit topic/tool/editorial sections, and unsupported availability of people/magazine content.