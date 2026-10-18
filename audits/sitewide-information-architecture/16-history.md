# Accessible History & Storytelling — sitewide information-architecture audit

**Hub:** Accessible History & Storytelling  
**Canonical route:** [`/history`](/history)  
**Audit basis:** `shared/hubArchitecture.ts`, `client/src/pages/HistoryHub.tsx`, `History911.tsx`, `PageLayout.tsx`, `HubTaskPathways.tsx`, public route/source tests, sitemap and available Magazine/partnership routing.

## Executive assessment

The route and core learning content are real and safety-conscious, but the hub is **not yet a fit for the requested shared hub template**. The implementation currently mixes the shared automatic task-pathway block with a bespoke “Start here” feature, a books/product shelf, future-topic placeholders, and a grown-up support panel. It has one verified focused guide and three verified book links, but no published history story/activity collection, no hub-specific tools/checklists, no visible local-support pathway, no approved hub leader profile, and no hub-specific Magazine feature. Do not invent those sections: hide them or provide accurate, clearly labelled shared destinations.

## Existing sections and working destinations

| Current section / source | Working destination or evidence | Assessment |
|---|---|---|
| Shared hero | `PageLayout` adds Home → Community → History Resource Hub, crisis-support link, automatic `HubHeroTableOfContents`, secondary “On this hub” navigation, and `HubTaskPathways` for any top-level community hub. | Breadcrumb is structurally present, but “Community” resolves to `/community`; App has no explicit `/community` route, so this parent breadcrumb is unverified/potentially misleading. `HistoryHub` does not pass artwork (`heroImage`); retain only approved artwork if one is actually approved. |
| Shared task choices | `hubArchitecture.ts` defines exactly three topics: `/history#topic-1`, `/history#topic-2`, `/history#topic-3`; `HubTaskPathways` renders them as **Step 1–3** and adds “Browse all Support Hubs”, progress checklist, Start Here video, supporter badges, and all three related hubs. | Destinations are not backed by matching `topic-1/2/3` IDs in `HistoryHub.tsx`; they can land at the page top. Labels are partly generic/promissory (“Choose a learning guide”, “Stories, activities & books”), and the numbered “Step” treatment conflicts with the brief’s independent-choice requirement. |
| Bespoke learning introduction / promise | `#learning-promise`; explanatory text says history is honest, understandable and hopeful, avoids graphic detail, supports children with a trusted adult. | Useful, supportive introduction; merge its concise value proposition into the standard hub introduction rather than keeping a second intro block. |
| “Start here / The first learning guide” | `/history/what-was-9-11` | Working and appropriate as one task choice. Keep the guide as a focused child-friendly page, not duplicate its full content on the hub. |
| History books | Public alias `#history-books`; visible heading ID is `#history-book-shelf`; three cover images and sponsored Amazon search links. | Working optional product links with disclosure. Change “Buy Now” to “Browse/View options” if the destination remains a search page; keep books below free guidance and preserve both public anchors. This is not evidence of a stories/activity library. |
| Future topics | “People & places”, “Ideas & inventions”, “Rights & civic life” are explicitly marked “Coming next” and have no links. | Empty/promotional placeholder section. Hide from the public hub until actual guides exist; do not route task cards to it or describe these as published content. |
| Grown-ups panel | `/history/what-was-9-11#grown-ups` | Useful cross-link to parent/teacher guidance; retain as a concise supporting link, not a fourth primary path. |
| Focused guide | `/history/what-was-9-11` with anchors `#what-happened`, `#helpers`, `#what-changed`, `#remembering`, `#grown-ups`, `#learn-more`; back link to `/history`. | Verified working route. Includes non-graphic framing, trusted-adult guidance, age ranges, parent/teacher advice, external 9/11 Memorial & Museum links, and browser-local no-score knowledge check. Preserve safety framing and return-to-hub behavior. |
| Partnership | Existing public route `/history/partner-with-us` (maintained review-first partnership pathway per repository evidence). | Can be the optional post-support contribution route, but should not be presented as learning support or as a hub leader profile. |
| Magazine | Shared `/magazine` exists and accurately describes the publication/preview and contact route; no history-specific published feature was found in the hub implementation. | Add a Magazine card only when an actual history-relevant feature/preview is confirmed; otherwise hide the hub-specific Magazine section or use a plainly labelled shared preview link without claiming a history story. |
| Support / local discovery | No history-specific `Find Support` section or location-aware destination appears in `HistoryHub.tsx`. | No-invention gap. Do not imply that the 9/11 guide or external museum links are local support. Use the shared Find Local Support/Directory destination only if its route and labels are verified in the current build. |

## Template fit and duplication risks

- **Breadcrumb + introduction:** Partial. `PageLayout` supplies a breadcrumb and H1/subtitle, but the auto-inserted `/community` parent is unverified. The bespoke “A gentle place to learn” section duplicates the introduction role. No `heroImage` is supplied, so approved artwork is not demonstrated.
- **Exactly three independent useful choices:** Not fit. The shared component does render three cards, but labels are backed by absent `#topic-1/2/3` anchors, cards say “Step 1/2/3”, and the shared block also includes non-choice material (all-hubs link, progress checklist, Start Here video, badges, related hubs). The bespoke “Start here” guide then duplicates the first choice.
- **Explore Topics:** Not fit. The three “Coming next” cards are placeholders rather than concise linked topic cards. Move any future-topic copy to editorial planning; publish only after focused guides exist.
- **Tools & Checklists:** Absent. The guide’s local knowledge check is a useful learning interaction, but it is not a sitewide tool/checklist and should remain on the focused guide.
- **Find Support:** Absent. No local organization/professional discovery or location controls are provided on this hub.
- **Articles, Stories & Media:** Absent as a published collection. Do not relabel the three book recommendations as articles/stories/media.
- **Magazine:** No accurate hub-specific connection currently demonstrated. Use `/magazine` only as a clearly labelled general preview unless a history feature is confirmed.
- **People Behind This Hub:** No approved history leader/profile or feedback route found. Hide this section; do not infer a person from generic contact or partnership routes.
- **Related Hubs:** Architecture has exactly three: Education & School Support (`/education`), Volunteering & Contributing (`/volunteers`), and Parents & Families (`/parents`). This is within the requested 3–4 limit, but they currently appear inside the task-pathway panel rather than a distinct late-page Related Hubs section. Confirm visitor-facing names and usefulness after the shared naming update.
- **Support This Hub:** Partnership exists at `/history/partner-with-us`; it belongs after main support and related resources, with sponsorship/partnership language kept separate from free learning. No invented product or sponsorship claims.

## Regional and safety notes

- The 9/11 guide is explicitly U.S.-focused in subject matter and references Patriot Day, TSA, Department of Homeland Security, Afghanistan/Iraq, and the 9/11 Memorial & Museum. Label it as U.S.-specific historical content where regional labelling is shown; do not imply it is localized for every country.
- Preserve the guide’s “without graphic details” framing, trusted-adult recommendation, take-a-break advice, non-discriminatory clarification that Muslims/Islam/an entire country are not to blame, and parent/teacher escalation suggestion to a pediatrician or school counselor when worry affects sleep, eating, or school.
- Preserve urgent-support access supplied globally by `PageLayout`; do not replace crisis/safety pathways with generic hub navigation.
- The knowledge check is browser-local, no-score, and does not collect child data; retain that behavior.

## No-invention gaps

1. No published People & places, Ideas & inventions, or Rights & civic life guides; current cards are explicitly “Coming next”.
2. No verified history article/story/video/podcast collection.
3. No verified history-specific tool/checklist beyond the guide-local knowledge check.
4. No approved history hub leader or feedback route.
5. No confirmed history-specific Magazine feature/preview.
6. No visible history-specific local support organizations/professional discovery.
7. No evidence that `/history#topic-1`, `#topic-2`, or `#topic-3` are implemented anchors.

## Prioritized actions

### Retain

1. Retain `/history`, registry membership, Resources card, Header Community-menu access, sitemap discoverability, and the existing `/history/what-was-9-11` URL.
2. Retain the focused guide’s sections, external 9/11 Memorial & Museum links, back-to-hub link, child-safety/privacy posture, non-graphic/non-discriminatory framing, and browser-local no-score check.
3. Retain the three book covers and affiliate disclosure; preserve public `#history-books` compatibility and do not silently replace it with `#history-book-shelf`.
4. Retain `/history/partner-with-us` as a review-first partnership route, placed after free support content.

### Reorganize

1. Make the shared hub top area one concise introduction plus approved artwork, and separately expose exactly three independent, descriptive choices (no Step numbering or completion/progress language).
2. Make the first choice point directly to `/history/what-was-9-11`; do not keep both a shared “choose a learning guide” card and a second “Start here” block that perform the same job.
3. Replace absent `#topic-1/2/3` anchors with real published destinations or stable section anchors; never leave cards landing at an unlabelled page top.
4. Split late-page content into the requested order: only real Explore Topics, real Tools & Checklists, shared/local Find Support, published Articles/Stories/Media, accurate Magazine link, Related Hubs, then Support This Hub.
5. Move detailed 9/11 instruction and age-specific guidance only on the focused guide; keep the hub as a summary/organizer.
6. Keep books below free guidance and relabel outbound search actions from “Buy Now” to “Browse books”/“View options” if appropriate.

### Merge / hide

1. Merge the bespoke introduction/value promise with the standard hub introduction.
2. Merge the bespoke first-guide promotion with the first independent task choice.
3. Remove or hide the “Growing collection / Coming next” section until at least one real guide exists; do not populate it with invented content.
4. Consolidate Related Hubs into one late-page section rather than repeating them inside the primary task block.
5. Avoid adding a duplicate Start Here video, progress checklist, supporter badge, or generic all-hubs link to the three-choice area unless each has a distinct, verified role and is outside the primary choices.

### Review / verify

1. Verify or correct the `/community` breadcrumb before treating the breadcrumb as compliant; preserve `/history` as canonical.
2. Review the duplicate `/history` sitemap entry (registry-generated priority 0.8 plus literal priority 0.7) separately for crawler/canonicalization risk; do not change it as part of content reorganization without sitemap tests.
3. Confirm the actual shared Find Local Support/Directory route and location behaviour before adding it.
4. Confirm whether a history Magazine feature, approved leader, feedback route, or published media records exist before exposing those sections.
5. Run link/anchor, desktop/mobile, keyboard, crisis-link, external-link, and representative first-time-reader checks after reorganization.

## Verification run

`npx vitest run server/historyHub.test.ts server/historyKnowledgeCheck.test.ts --reporter=verbose` passed: **2 files, 6 tests**. These tests verify canonical route/registry exposure, book artwork/anchor ordering, supportive 9/11 framing, public child route/sitemap entries, and browser-local no-score knowledge-check placement. They do **not** establish compliance with the requested full hub template, local support availability, Magazine relevance, approved people/feedback, or the missing topic anchors.
