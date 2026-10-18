# Care Travel Planning — sitewide information-architecture audit

**Hub:** Care Travel Planning (canonical implementation title: Medical Tourism Resource Hub)  
**Canonical route:** [`/medical-tourism`](/medical-tourism)  
**Audit scope:** shared architecture, rendered hub layout/components, linked public routes, and source tests. **No application code was edited.**

## Executive assessment

The hub has strong, safety-conscious planning content and preserves useful public routes, but it is not yet a clean instance of the requested hub template. The shared shell supplies breadcrumb, three architecture-defined task cards, in-page navigation, crisis access, a Start Here video, four related hubs, and a supporter-badge slot. The custom page then adds substantial planning content, a second appointment-preparation entry, local discovery, a product promotion, and no explicit Articles/Stories/Media or hub-specific magazine feature. The result is a long, mixed-purpose landing page with duplicate “starting” surfaces and task cards that currently point to unavailable numbered anchors.

## Existing sections and working destinations

| Current surface | Evidence / destination | Assessment |
|---|---|---|
| Breadcrumb + introduction | `PageLayout` adds Home → Resources → Medical Tourism Resource Hub; H1/subtitle are in `MedicalTourism.tsx:72–80`. | Working, but the requested visitor-facing label is **Care Travel Planning** while the H1/breadcrumb remain **Medical Tourism Resource Hub**. The distinction should be intentional and consistent, not silently mixed. |
| Artwork | `PageLayout` supports `heroImage`, but this page does not pass one. `HUB_MAGAZINE_VISUALS` has only a presentation icon/colour for `medical-tourism`; no approved hub artwork is rendered. | Artwork requirement is not met on this landing page; do not invent or substitute promotional art. |
| “What would help you today?” | `HubTaskPathways` injects exactly three architecture topics: decide fit, verify care/costs/accessibility, plan aftercare/return home. | Correct count and useful independent intents, but cards are visibly labelled **Step 1/2/3** and implementation strips `#topic-N` before navigation. All three rendered destinations therefore collapse to `/medical-tourism`; the intended anchors are not working task destinations. |
| Start Here / orientation | `HubTaskPathways.tsx:89` injects `HubStartHereVideo`; the page also has a five-step planning path and “Find the right starting point.” | Duplicate orientation layers. The three choices should be the only primary task chooser; retain the video as optional supporting media, not another start path. |
| Tools & Checklists | `/tools/appointment-preparation` via `AppointmentPreparationCta`; inline five-step path and four checklist groups; print/share/save controls. | Working and valuable. The appointment worksheet is browser-local/printable and should remain a distinct tool. Inline checklists are useful but should be summarized and moved into focused guide/tool destinations if those routes exist; do not duplicate a full guide. |
| Find Support | `HubLocalDiscovery` plus `/directory?q=specialist`; also links `/dentistry`, `/technology/mobility`, `/advocates`. | Working discovery pathway, but directory search is not provider credential verification, endorsement, availability, insurance, access, or quality assurance. Labels and nearby “verify” task copy must preserve that boundary. This local-search block overlaps with the later “Find the right starting point” block. |
| Safety / urgent pathway | Red boundary section links `/medical-tourism/crisis-support#crisis-guide`; `/medical-tourism/crisis-situations` is a compatibility alias to the same guide. | Retain prominently. It correctly separates planned travel from emergency/crisis care and preserves local emergency routes. Do not present the alias as a second guide. |
| Articles, Stories & Media | Page content has external CDC/State Department references and the shared layout may append `PodcastHubShelf`; no hub-specific published article/story collection is evidenced in the page or the reviewed data. | Required editorial shelf is absent/empty unless the runtime podcast shelf has records. Hide an empty shelf; do not invent stories or media. External references are sources, not Ability Village editorial content. |
| From Ability Village Magazine | `HUB_MAGAZINE_VISUALS[
| From Ability Village Magazine | `HUB_MAGAZINE_VISUALS` maps this hub to the label **Care Travel Planning**, but no feature/preview is shown in `MedicalTourism.tsx`; the magazine page links back to hubs. | Connection is accurate only as a hub label/presentation mapping. Add a relevant published feature or accurate preview only when one exists; do not imply a medical-tourism issue or feature that is not recorded. |
| People Behind This Hub | `contentOwner: null` in `shared/hubArchitecture.ts`; no approved leader profile or hub feedback route was found. | Hide this section. Do not invent a person, testimonial, or feedback claim. |
| Related Hubs | Architecture lists four: Assistive Technology & Communication (`/technology`), Housing & Independent Living (`/housing`), Accessible Dental Care (`/dentistry`), Caregivers (`/caregivers`). | Fits the requested maximum of four and is genuinely relevant. Keep, but render once—currently it is injected inside `HubTaskPathways`, alongside the task chooser. |
| Support / partnership | `/medical-tourism/partner-with-us` is registered and has a medical-tourism-specific review-first profile covering scope, access, informed choice, records, safety, privacy, and accountability. | Working. Move partnership/sponsorship after free planning, tools, local support, and any magazine/editorial content. It must not compete with the primary tasks or imply endorsement. |
| Optional products | `HubProductCollection` renders general book/resource searches with sponsored/affiliate disclosure. | Retain below free guidance, with “Browse/View options” language and disclosure. It is not a care recommendation, provider verification, or accessibility guarantee. |

## Current template fit

- **Breadcrumb/introduction:** Partial. Breadcrumb and concise subtitle work, but the page uses the canonical implementation name and `Resources` parent rather than presenting the requested `Care Travel Planning` label consistently. Existing route and canonical H1 should be preserved unless naming is deliberately standardized across the registry, menus, SEO, and inbound links.
- **Approved artwork:** Gap. No `heroImage` is passed and no approved artwork record is available for this hub. Hide artwork rather than inventing it; if an approved asset becomes available, add it through the shared visual source.
- **Exactly three independent task choices:** Partial/fail. Architecture has exactly three useful intents, but `TopicCard` displays “Step 1/2/3,” contrary to the brief, and strips fragment targets. `#topic-1`, `#topic-2`, and `#topic-3` are not currently stable published anchors. Do not claim these are working destinations until anchors are implemented and tested.
- **Explore Topics:** Partial. The landing page contains detailed reasons, U.S./international panels, a five-step path, and checklist groups, but not a concise topic-card shelf leading to focused guides. Summarize here and move long instructions to focused existing/new guide pages without changing URLs.
- **Tools & Checklists:** Strong content, poor separation. Appointment Preparation is a real private browser-local printable tool. Inline checklists are useful but should be organized as a concise shelf or linked focused guides; keep print/share/save and sensitive-data boundaries.
- **Find Support:** Present and relevant, but duplicated. Consolidate `HubLocalDiscovery` and the later four-link “Find the right starting point” block into one clearly labelled local-support section. Keep no-guarantee/no-endorsement language.
- **Articles/Stories/Media:** Missing or empty. Hide empty sections; external CDC/State Department links belong under sources/safety, not editorial media.
- **Magazine:** Partial. The shared magazine visual label is accurate, but there is no evidenced hub-specific feature or preview on this hub. Use only a confirmed feature or accurate magazine preview.
- **People/feedback:** Correctly absent; `contentOwner` is null and no approved profile was found.
- **Related hubs:** Fit, but currently colocated inside the task-pathway component rather than a later dedicated section.
- **Support/partnership:** Available and hub-specific; place after main support and free resources.

## Regional and safety notes

- The page distinguishes travel within the United States from care outside the United States. U.S.-specific Medicare/Medicaid wording is explicitly scoped and should remain labelled as U.S.-specific; coverage, authorization, network, referral, and benefit rules must be verified with the plan and authoritative sources.
- International planning correctly raises licensing, infection prevention, communication, records, travel/evacuation insurance, accessibility, and return-travel concerns. Do not generalize U.S. coverage statements to other countries or imply that one selected location localizes all guidance.
- Keep the emergency boundary and `/medical-tourism/crisis-support#crisis-guide` canonical urgent path. Preserve `/medical-tourism/crisis-situations` as a compatibility alias, not a duplicate guide. The crisis guide's local emergency direction and browser-local private plan are safety pathways, not routine task choices.
- Directory results and local discovery are discovery aids only. They cannot verify credentials, quality, current availability, accessibility, insurance coverage, or clinical suitability. The page's “verify care” choice must link to questions/checklists or authoritative verification guidance, not present search as validation.
- Preserve the no-medical/legal/insurance-advice boundary, sensitive-information warnings, browser-local tool storage, print/clear controls, and CDC/State Department source links.

## No-invention gaps

1. No approved hero artwork is available/rendered for this hub.
2. No dedicated published care-travel feature/story/media record was evidenced; do not fabricate a magazine article, podcast, video, leader, testimonial, or feedback route.
3. No discrete published verification or aftercare guide was found. The landing page contains substantive material, but `#topic-2` and `#topic-3` are proposed anchors, not live contracts. Add anchors only around existing content and regression-test them; otherwise move content to focused guides only when editorially created.
4. No hub owner/leader is registered (`contentOwner: null`). Hide People Behind This Hub.
5. The existing browser test waits for “Medical Tourism & Specialty Care Travel,” while the page H1 is “Medical Tourism Resource Hub”; reconcile the stale assertion during test maintenance without changing route/scope.
6. Do not add provider endorsements, guaranteed outcomes, destination rankings, pricing, insurance eligibility, or response-time promises.

## Prioritized actions

### Retain

- `/medical-tourism`, `/medical-tourism/partner-with-us`, `/medical-tourism/crisis-support#crisis-guide`, and the `/medical-tourism/crisis-situations` compatibility alias.
- The emergency boundary, U.S./international distinction, five planning concepts, records/cost/access/continuity questions, external authoritative references, appointment worksheet, print/share/save controls, and local discovery limitations.
- The four related-hub connections, with technology, housing, dentistry, and caregivers retained as the current evidence-based set.
- The review-first partnership page and its medical-tourism-specific safeguards, after primary support content.
- Optional product collection only after free guidance, with sponsorship disclosure and non-promotional browse language.

### Reorganize

1. Make the three architecture tasks the sole primary chooser: “Decide whether care travel fits,” “Verify care, costs & accessibility,” and “Plan aftercare & the return home.” Remove “Step” labels and completion/progress framing because these are independent choices.
2. Repair destination semantics: either implement and test stable in-page anchors around existing content, or point the cards to genuine focused guides. Do not strip fragments in `TopicCard` and silently send every choice to the root.
3. Create the requested order: concise Explore Topics → Tools & Checklists → one consolidated Find Support → Articles/Stories/Media only when populated → accurate Magazine connection → Related Hubs → Support/partnership.
4. Consolidate the local-discovery launcher and the later four-link support block; retain the distinct cross-hub destinations but avoid repeated local-search UI.
5. Shorten the landing page and move detailed five-step/checklist instruction into focused guide/tool pages when editorially available, preserving current routes and return-to-hub links.
6. Use “Care Travel Planning” as the visitor-facing shared label only if the registry, breadcrumb, H1/SEO, menus, magazine mapping, and inbound links are updated coherently; otherwise retain “Medical Tourism Resource Hub” as the canonical name and explain the scope in the subtitle.

### Merge / hide

- Merge repeated “start” surfaces: the task chooser, Start Here video, five-step path, and “Find the right starting point.” Keep the video as optional media and the planning path as topic/checklist content, not parallel navigation.
- Merge the two Find Support surfaces into one.
- Hide People Behind This Hub and empty Articles/Stories/Media or supporter-artwork sections. Do not fill them with repeated promotional copy.
- Keep crisis support separate from routine planning; merge/alias presentation only, never duplicate the guide.

### Review / test

- Update source/browser tests for the actual H1 and the final task labels/destinations. Add assertions that each task has a distinct working target, the urgent path remains present, directory copy does not imply endorsement, and the partnership route remains after support.
- Verify desktop/mobile order, keyboard focus, breadcrumb correctness, in-page anchors, print controls, browser-local clear behavior, external source links, and no sign-in redirect. Do not submit enquiries, purchase, or subscribe during testing.

## Evidence reviewed

`shared/hubArchitecture.ts` (medical-tourism record and four related hubs); `client/src/pages/MedicalTourism.tsx`; `client/src/components/PageLayout.tsx`; `client/src/components/HubTaskPathways.tsx`; `client/src/components/HubHeroTableOfContents.tsx`; `client/src/data/hubMagazineVisuals.ts`; `shared/hubPartnershipProfiles.ts`; `server/hubReorganization.test.ts`; `server/hubMagazinePreview.test.ts`; `server/medicalTourismBrowser.test.ts`; `server/hubPartnershipPages.test.ts`; `server/publicHubUsabilitySmokeBrowser.test.ts`; existing inventory `hub-reorg-reports/medical-tourism.md`; and the supplied sitewide brief.
