# Parents & Families hub audit

- **Hub ID:** `parents`
- **Canonical route:** [`/parents`](/parents)
- **Audit scope:** shared architecture, actual landing page, shared hub components, linked public routes, and source tests. No application code was edited.
- **Evidence basis:** `shared/hubArchitecture.ts`, `client/src/pages/Parents.tsx`, `client/src/components/PageLayout.tsx`, `HubTaskPathways.tsx`, `RelatedResources.tsx`, `HubStartHereVideo.tsx`, `HubProgressChecklist.tsx`, `PodcastHubShelf.tsx`, `HubSupporterBadges.tsx`, route registrations in `client/src/App.tsx`, and the existing Parents/hub tests.

## Existing sections and working destinations

| Current area | Current destination(s) / behavior | Assessment |
|---|---|---|
| Shared hero | `PageLayout` renders Home → Community → Parents Resource Hub, subtitle, approved `/manus-storage/section-parents_c076b6d3.jpg` artwork, badge, crisis link, TOC and sticky hub navigation. | Working foundation; breadcrumb is longer than the requested “Home → Hubs → Parents & Families” and visitor-facing naming is inconsistent with the requested label. |
| Shared task area | `HubTaskPathways` renders exactly three architecture tasks: `/parents/newly-diagnosed`, `/education` (task link strips `#topic-2`), and `/parents` (task link strips `#topic-3`). Architecture source describes them as new diagnosis, school/family planning, and parent support. | Destinations exist, but cards are labeled “Step 1/2/3”, followed by a progress checklist and a “Start Here” video. This makes independent choices look sequential and duplicates the landing page’s own start content. |
| Parent guides | Eight cards: `/parents/newly-diagnosed`, `/parents/school-rights`, `/parents/therapy`, `/parents/financial`, `/parents/emotional`, `/parents/siblings`, `/parents/single-parents`, `/parents/international`. | Published and worth retaining as focused child pages; the landing page repeats substantial guide-like content below them. |
| Planning tools / printables | `/parents/top-50-goals` (50 browser-local goals across 11 categories), `/tools/caregiver-respite-planner` (private, printable browser-local plan), `/parents/resource-pack` (Print / Save as PDF), plus print/share for the in-page diagnosis steps. | Working paths protected by existing tests. Reframe as a concise **Tools & Checklists** section; do not claim a direct download for the Resource Pack. |
| Local support | `HubLocalDiscovery` launches directory discovery (default query `pediatric disability support`, region `usa`, with visitor-controlled country/state/province/city refinements). Additional links target `/directory?q=pediatric+therapist`, `early+intervention`, `special+education+advocate`, `parent+support+group`; organization cards list six external organizations. | Relevant but repeated three times: launcher, organization list, and four directory cards, plus the closing “Find Professionals” CTA. Consolidate under **Find Support**, preserve location controls and directory caveats. |
| Topics / guides | In-page “Explore Every Parents Topic”, four-step “First Steps After a Diagnosis”, condition cards, US education-rights accordion, and US/Canada/UK financial accordion. | Too long for a hub summary. Move detailed instructions to existing focused guides/routes and retain short cards with one next action. |
| Related resources | `RelatedResources` produces up to three generic scored cards (“Related Resources”), including hubs, directory, and Conditions A–Z. | A useful cross-link mechanism but not a controlled 3–4 related-hub section; it can duplicate task choices and should be scoped/renamed or merged into explicit Related Hubs/resources. |
| Stories | `/parents/stories` is routed and has reviewed-before-publication submission, explicit consent, identity choices, and removal behavior. | Working destination, but not surfaced as a dedicated Articles, Stories & Media section on the landing page. |
| Media | `PageLayout` auto-adds `PodcastHubShelf` for canonical hubs when published shows/episodes exist; it hides itself when empty. Parents has a captioned Start Here video in the shared task area. | Conditional media is safe; label it as media and avoid empty headings. Verify published Parents podcast records before promising a shelf. |
| Magazine | `HUB_MAGAZINE_VISUALS.parents` supplies the presentation label “Parents & Families”, but `Parents.tsx` contains no “From Ability Village Magazine” section or confirmed feature/preview link. `/magazine` is a working global route. | Missing hub-specific magazine connection; do not invent a feature, issue, price, or launch status. |
| People / feedback | `contentOwner: null` in `shared/hubArchitecture.ts`; no Parents leader profile is rendered. `/parents/partner-with-us` is a working partnership review page. | Do not add “People Behind This Hub” or a leader/feedback claim. Keep partnership after support and distinguish it from feedback about the hub. |
| Related hubs | Shared task component renders four: Education, Funding, Caregivers, Rights & Advocacy. | Meets the requested 3–4 limit and all are real architecture records; keep, but consider clearer visitor-facing labels and avoid a second generic related-resources list. |
| Promotion | `HubProductCollection` (“Books and practical resources”) appears near the top, before guides/support; a large closing CTA sends users to directory/contact. | Commercial/promotional material is too early and repeats support. Move below main support with disclosures and descriptive “Browse/View” language. |

## Current template fit

- **A — Breadcrumb/introduction/artwork: Partial.** Shared layout supplies breadcrumb, concise-ish introduction, crisis pathway, and approved artwork. Current H1 is “Parents Resource Hub,” while the requested visitor-facing name is “Parents & Families”; the architecture record itself retains `currentTitle: "Parents Resource Hub"`. Resolve as one canonical route with a deliberate display alias, not a new page.
- **B — Exactly three independent useful choices: Partial/fail in presentation.** `shared/hubArchitecture.ts` has exactly three stable choices and the browser test asserts three cards, but `HubTaskPathways` explicitly prints “Step 1/2/3,” includes progress tracking, and includes a Start Here video. Remove sequential framing and trackers from this hub presentation; retain optional video only if it is clearly supplementary.
- **C — Explore Topics: Partial/fail in concision.** Eight guide cards plus diagnosis, condition, rights, and financial sections create multiple overlapping topic systems. Keep the eight child routes, summarize on the hub, and move detailed instruction to those focused guides.
- **D — Tools & Checklists: Partial.** Working tools exist but are scattered and mixed into promotional/resource-pack CTAs; no named consolidated section.
- **E — Find Support: Partial.** Strong working directory and organizations exist, but local search, organization cards, four query links, and final CTA duplicate one another. Consolidate; retain safety wording that results vary and are not recommendations or guarantees.
- **F — Articles/Stories/Media: Partial.** Stories route and conditional podcast/video components exist, but there is no clearly named editorial collection and no verified Parents article feed in the page source.
- **G — Magazine: Fail.** No accurate Parents-specific magazine feature, preview, launch update, or reader action is rendered. `/magazine` exists; add only a verified preview/feature or a restrained link to the magazine page.
- **H — People/feedback: Correctly absent.** No approved leader is available (`contentOwner: null`); do not invent one. Partnership is available separately.
- **I — Related hubs: Meets with caveat.** Four architecture-defined links render. Remove/merge the additional generic Related Resources card set if it duplicates these connections.
- **J — Support this hub: Needs reorder.** Partnership route and product collection exist, but commercial/product promotion appears before primary guidance and support. Move sponsorship/partnership/products after support and preserve disclosures.

## Regional and safety notes

- Education-rights and financial accordions are explicitly US-oriented in content, while the hub subtitle and support organizations imply broader coverage. Add visible country/region labels and do not let a selected country imply all guides are localized.
- The landing page makes legal/eligibility assertions such as IDEA/IEP/504, “must develop an IEP within 60 days,” SSI/Medicaid/ABLE rules, and UK/Canada benefit descriptions. These are jurisdiction- and time-sensitive; retain only with authoritative sources/review dates on focused guides. The current “Up to $943/mo SSI” badge and generic “guaranteed”/universal language are especially unsuitable on a global hub unless verified and dated.
- Preserve `/parents/crisis-support#crisis-guide` and alternate `/parents/crisis-situations`; the shared layout’s urgent crisis link is a valuable safety pathway. Keep emergency/abuse/medical/mental-health boundaries separate from routine support and do not route urgent visitors through Start Here.
- Preserve privacy behavior: Top 50 goals and caregiver planning are browser-local/printable; Stories remain private pending administrator approval and require publication consent. Directory results are discovery only, not availability or endorsement.

## No-invention gaps and route checks

- Do not invent a Parents magazine article, leader, feedback route, supporter badge, podcast episode, article record, or magazine price/checkout. Parents has no approved supporter artwork in `HUB_MAGAZINE_VISUALS` and no owner in the architecture record.
- The six condition cards currently point to `/conditions#autism`, `#adhd`, `#down-syndrome`, `#cerebral-palsy`, `#intellectual-disability`, and `#sensory-processing`; prior inventory evidence shows these are not the condition-detail anchors generated by the Conditions index. Repair to verified `/conditions/:slug` routes only after confirming slugs.
- The Single Parents child page links to `/plan-ahead`, while the explicit route is `/planning-ahead`; verify legacy/CMS behavior and use `/planning-ahead` for new links without deleting old URLs.
- Existing source tests protect the three task cards, hub naming/routes, crisis plan, caregiver planner, Top 50 goals, stories moderation, and mobile behavior. A focused test run had 14 passing tests and 4 failures, but the failures were repository-wide/environment or unrelated contracts (caregiver test expectation mismatch, mobile timeout/overflow, version migration expectation), not evidence to remove Parents routes. Treat them as technical blockers to re-run after any change.

## Prioritized actions

### Retain

1. Keep canonical `/parents` and all existing child URLs; preserve route aliases and crisis routes.
2. Retain approved hero artwork, breadcrumb, crisis link, captioned media, the eight focused guides, Top 50 goals, caregiver plan, Resource Pack, Stories safeguards, and location-aware directory discovery.
3. Retain the four architecture-defined related hubs: Education, Funding, Caregivers, and Rights & Advocacy.

### Reorganize

1. Make the shared task area the single **What would help you today?** block: three unnumbered, descriptive cards. Remove “Step,” completion tracking, and any implication visitors must finish a programme; keep “Not sure? Start Here” only as secondary navigation.
2. Put sections in template order: concise Explore Topics → Tools & Checklists → Find Support → Articles, Stories & Media → verified Magazine connection → Related Hubs → Support/Partnership/products.
3. Reduce the landing page to summaries. Move the four-step diagnosis instructions, legal-rights detail, financial program detail, and condition-specific claims to the existing focused guide/resource destinations, preserving URLs and return-to-hub links.
4. Merge local discovery, organization cards, directory query cards, and the final directory CTA into one Find Support area with Professionals/Organizations distinction, active location context, reset/broadening options, and no silent geographic broadening.
5. Replace or repair invalid condition fragments and `/plan-ahead` only after route verification; repair the shared 504 target to `/education/504` where applicable.

### Merge / review

1. Merge `RelatedResources` with an explicit, bounded Related Hubs/resources treatment so the page does not show two overlapping cross-navigation systems.
2. Merge/rename the in-page “Where to Start,” “Newly Diagnosed,” shared Start Here video, and generic `GuidedStartCta` into one clear entry pattern; do not duplicate `/guides/getting-started` and `/parents/newly-diagnosed` without explaining their distinct roles.
3. Review all legal, benefits, condition, organization, coverage, and “120+ / $943” claims for authority, date, geography, and source disclosure before moving them into guides.
4. Add a Magazine block only when a verified Parents-related feature or accurate preview/launch update exists; otherwise hide the section and retain a simple global `/magazine` link.
5. Keep People Behind This Hub hidden until an approved profile and feedback route exist. Place `/parents/partner-with-us` and product promotion after free guidance/support, with clear sponsorship/affiliate disclosures.
