# Men’s Health (`mens-health`) — sitewide information-architecture audit

**Canonical route:** `/mens-health`  
**Audit scope:** shared architecture, actual landing implementation, shared layout/pathway/related components, linked public routes, and source tests. No application code was changed.

## Executive assessment

The hub is reachable and has a sound safety baseline, but it is **only a partial fit** for the requested hub template. The shared shell supplies breadcrumb, introduction, three task cards, related hubs, Start Here video, approved supporter artwork, and a podcast shelf. The page implementation then adds a long health-navigation article with repeated/competing navigation patterns, condition cards, a crisis panel, product-search promotion, appointment worksheet CTA, official external links, and a generic “Continue with Ability Village” block. The requested explicit sections—**Explore Topics, Tools & Checklists, Find Support, Articles/Stories/Media, From Ability Village Magazine, People Behind This Hub, Related Hubs, Support This Hub**—are not presented as one clear, ordered template.

## Existing sections and working destinations

| Current section/component | Evidence and destination | Assessment |
|---|---|---|
| Shared hero | `HealthHubs.tsx` passes `PageLayout` title “Men’s Health Resource Hub”, subtitle, `section="community"`, auto TOC and breadcrumb. `PageLayout` renders Home → Men’s Health and a crisis-support banner for community hubs. | Breadcrumb and concise introduction work. No `heroImage` is passed, so there is no approved hub artwork in the hero. |
| “What would help you today?” equivalent | `HubTaskPathways` reads `shared/hubArchitecture.ts` and renders exactly three cards: `/mens-health#topic-1`, `#topic-2`, `#topic-3` after stripping the fragment for navigation. Labels are “Prepare for accessible care”, “Mental wellbeing & connection”, and “Life stages & health questions”. | Three useful choices exist, but the UI labels each card **Step 1/2/3** and calls the area “Choose the part…”, implying sequence despite the brief requiring independent choices. The current architecture anchors are not authored stable `id="topic-*"` targets; the existing TOC derives heading IDs at runtime. |
| Shared duplicate navigation inside pathways | The same component adds “Browse all Support Hubs”, `HubProgressChecklist`, `HubStartHereVideo`, `HubSupporterBadges`, and four related-hub pills. | This is a second navigation/Start Here layer before the page’s substantive content. Progress/checklist language is especially mismatched to independent choices. Related hubs are also repeated elsewhere conceptually. |
| Focus topics / “Explore Topics” equivalent | The long article renders three focus areas: “Accessible preventive care”; “Mental wellbeing, connection, and substance-use support”; and “Work, relationships, and life transitions”. | Relevant content exists, but it is prose and bullet guidance rather than concise topic cards leading to focused guides. No Men’s-specific topic guide routes are available; do not invent them. Move long instructions to focused guides only if/when editorial content exists, preserving current routes. |
| Visit preparation | “Prepare for a health visit” questions plus `AppointmentPreparationCta` to `/tools/appointment-preparation`. The worksheet is browser-local, printable, clearable, and warns about sensitive information (covered by existing appointment-preparation tests). | Working tool and appropriate privacy/safety boundary. It should be promoted under a clearly named **Tools & Checklists** section, not buried between product links and official sources. |
| Crisis and safety | Landing panel links to `/mens-health/crisis-support#crisis-guide`; the shared health browser test checks this route, “Call or text 988”, warning signs, and mobile access. The guide has emergency/988 boundaries, printable local plan, 211/SAMHSA links, and clear-device behavior. | Retain prominently. Current copy is U.S.-specific for 988 and 911; label this clearly and keep local emergency alternatives. Do not merge routine topic cards with urgent support. |
| Condition guides | `/conditions/chronic-pain` and `/conditions/diabetes` are linked in the Men’s configuration; the source notes also identify anxiety as an indexed condition route. | Working routes, but these are generic condition library destinations rather than Men’s-specific guides. Keep as optional topic/resource links and avoid implying diagnosis or personalized screening. |
| Books / practical resources | `HubProductCollection` renders searches for accessible wellness guides, daily living aids, and comfort/mobility items. | Promotional/product-search content is not a core task choice. Keep below free guidance with accurate “Browse/View options” language and disclosures; do not use “Buy Now” unless checkout is confirmed. |
| Official starting points | External links: CDC disability health-care access, 988, and Job Accommodation Network (JAN). | Useful and working as external links, but current heading “Official starting points” risks conflating a small source list with comprehensive support. Label source country/scope (CDC and JAN are U.S.-oriented; 988 coverage is not global). |
| Find Support equivalent | “Continue with Ability Village” links to `/directory?type=Professional`, `/guides/community-health-centers`, `/benefits/appeal-readiness`, and `/caregivers`. | Destinations are useful, but the section is generic and does not explain location controls, professional-directory limitations, eligibility, or regional coverage. Rename/reframe as **Find Support** and keep directory use optional; preserve the crisis route separately. |
| Articles, Stories & Media | `PageLayout` derives `podcastHub="mens-health"` for a top-level community hub and renders `PodcastHubShelf`; `PodcastLibrary` recognizes the hub. | A media shelf may be present, but no Men’s-specific article/story inventory was evidenced in the landing implementation. Hide empty shelves and do not imply published media without confirmed items. |
| Magazine | `HUB_MAGAZINE_VISUALS` has an entry for `mens-health` with label “Men’s Health” and an approved supporter badge asset at `/manus-storage/nutrition-supporter-artwork_fc3aa134.png`. | The data mapping and global Magazine route are covered by magazine tests, but the landing page has no explicit “From Ability Village Magazine” section or confirmed feature/preview. The badge is supporter artwork, not proof of an editorial connection. Use only an accurate preview or published feature; never invent issue, price, or purchase details. |
| People / feedback | `shared/hubArchitecture.ts` has `contentOwner: null`; no Men’s leader/profile or hub-specific feedback route was found. | Correctly absent. Do not create a person, testimonial, or feedback claim. |
| Related hubs | Architecture lists `womens-health`, `veterans`, `caregivers`, `dentistry` (four), and `HubTaskPathways` renders them. | Meets the 3–4 limit. Validate each as genuinely useful; avoid adding another related-hub list elsewhere. |
| Support / partnership | `/mens-health/partner-with-us` is registered and the public partnership page includes a safeguard not to submit private client/patient/student/participant records. | Keep partnership/sponsorship after main support content. Current landing implementation does not visibly provide a focused “Support This Hub” section; add only to the shared template when the route and disclosure are clear. |

## Current template fit

- **Breadcrumb + introduction:** **Pass**, via `PageLayout`; title remains “Men’s Health Resource Hub” while architecture’s visitor-facing title is “Men’s Health”. Standardize the visible naming without changing the route.
- **Approved artwork:** **Partial/Review.** The approved supporter badge is mapped to the hub, but the hero receives no artwork. Confirm whether the nutrition artwork is approved for this hub’s Support This Hub area; do not repurpose it as editorial hero art.
- **Exactly three independent useful choices:** **Partial.** Exactly three cards work, but “Step 1/2/3” and progress/checklist language create a sequential-program impression. Remove numbering/completion framing in the shared component.
- **Explore Topics:** **Partial.** Three relevant focus areas exist, but lack concise cards and focused Men’s destinations.
- **Tools & Checklists:** **Partial.** `/tools/appointment-preparation` works; the crisis guide is printable and working, but both are buried among unrelated sections.
- **Find Support:** **Partial.** Directory, Community Health Centers, benefits/appeal planning, and Caregivers routes work; they need explicit location/scope language and a dedicated section.
- **Articles/Stories/Media:** **Review.** Podcast shelf is shared/conditional; no confirmed Men’s article/story set was found.
- **Magazine:** **Gap.** Global magazine route and visual mapping exist, but no accurate hub-level magazine feature/preview connection is rendered.
- **People/feedback:** **Correctly empty.** Owner is null; hide the section.
- **Related hubs:** **Pass with de-duplication.** Four architecture relationships are within the limit; keep one presentation only.
- **Support/partnership after support:** **Partial.** Partnership route works, but the landing page’s generic continuation/product areas need reordering so partnership and optional products follow primary support.

## Duplicate, loop, misleading, and empty-content risks

1. **Duplicate Start Here/navigation:** the shared pathway block contains `HubStartHereVideo`, related hubs, and a Support Hubs return link; the page then adds its own long “next resource” and continuation surfaces. Keep one Start Here treatment and one related-hub treatment.
2. **Sequential framing:** “Step {position}”, “A clear next step”, progress checklist, and “choose the next practical step” conflict with the brief’s three independent choices.
3. **Generic action language:** “Continue with Ability Village” and “plan the next practical step” do not tell visitors whether they are searching professionals, reading a guide, or reviewing benefits. Replace with destination-specific labels.
4. **Navigation loops:** every hub task points back to the same `/mens-health` content via fragments, and the shared pathway returns to `/hubs`; this is not a broken loop, but it can feel circular because topic fragments are not stable authored targets and no focused Men’s guide follows the choices.
5. **Promotional/empty risks:** product collection is not free guidance; media/magazine/people sections must be hidden when no confirmed content exists. The supporter badge must not be presented as an endorsement or magazine editorial.
6. **Unsupported scope claims:** 988, 911, CDC, and JAN are not universal/global pathways. The page’s disclaimer is good; retain the health-navigation-not-diagnosis boundary and add clear regional labels rather than broadening claims.

## Regional and safety notes

- Keep immediate danger/medical emergency instructions separate from routine health navigation. Retain `/mens-health/crisis-support#crisis-guide`, local emergency services wording, warning signs, printable plan, 211/SAMHSA links, and no-submit/browser-local privacy behavior.
- “Call or text 988” is currently framed for the U.S.; do not present it as worldwide. The source test verifies the 988 text, not international coverage.
- CDC, JAN, benefits/appeal planning, and professional directory results need country/location framing. General browsing must remain available without mandatory location entry.
- Preserve the existing routes and safety pathways, including `/health/mens` → `/mens-health`, `/mens-health/crisis-support`, `/mens-health/partner-with-us`, `/tools/appointment-preparation`, condition routes, and directory/Community Health Centers links.

## No-invention gaps

- No Men’s-specific mental-wellbeing or life-stage guide route was found; current architecture fragments are not proof of published focused guides.
- No confirmed Men’s-specific Magazine feature, issue content, subscription/purchase flow, or launch commitment was found.
- No approved Men’s hub leader, people profile, testimonial, or feedback route is available (`contentOwner: null`).
- No Men’s-specific download or intake form was found. Do not invent a form, local provider coverage, screening recommendation, benefits eligibility, or regional availability.
- No confirmed Men’s-specific article/story inventory was evidenced; only shared podcast infrastructure is present.

## Prioritized actions

### Retain

1. Keep `/mens-health` canonical identity, `/health/mens` redirect, shared breadcrumb, health-navigation disclaimer, and exact three topical choices.
2. Retain appointment worksheet privacy/print/clear behavior and crisis guide safety pathways unchanged.
3. Retain condition links, CDC/JAN/988 source links, directory, Community Health Centers, benefits/appeal planning, Caregivers, and partnership route; verify each destination periodically.
4. Retain four related hubs only if analytics/editorial review confirms relevance: Women’s Health, Veterans, Caregivers, and Accessible Dental Care.

### Reorganize

1. Change task cards from Step 1/2/3 to three unnumbered independent choices; use stable authored `#topic-*` targets only if implemented on existing published material. Do not create unsupported guides.
2. Rebuild the landing order as: hero → three choices → concise Explore Topics → Tools & Checklists → Find Support → confirmed Articles/Stories/Media → accurate Magazine connection → optional People → Related Hubs → Support This Hub.
3. Move appointment preparation and crisis-plan/checklist links into Tools & Checklists; keep the urgent crisis callout visible and separate.
4. Convert the three focus areas into concise topic cards; move detailed instructions to focused guides when editorially available, preserving current URLs.
5. Replace “Continue with Ability Village” with explicit Find Support labels and regional/location caveats. Put partnership and optional products after this main support content.

### Merge / remove duplication

1. Use one shared Start Here treatment; remove progress/completion presentation from this hub unless a genuine sequential program exists.
2. Render Related Hubs once, with no more than four links; do not repeat them in the directory card, pathway block, and lower continuation block.
3. Hide empty People, Magazine, or media sections rather than filling them with badges, generic copy, or promotional placeholders.
4. Keep product/affiliate exploration below free guidance and label it as optional; retain disclosures.

### Review

1. Confirm approved artwork assignment and whether the nutrition supporter badge belongs only in Support This Hub rather than hero/editorial contexts.
2. Inventory and verify any Men’s articles, podcasts, and Magazine material before publishing a media or magazine shelf.
3. Review country-sensitive emergency, benefits, directory, CDC, JAN, and 988 wording with authoritative sources; keep U.S.-specific labels explicit.
4. Add source tests for `/mens-health` asserting independent (not numbered) choices, stable destination behavior, no duplicate Start Here/Related Hubs, crisis-route visibility, and hidden empty sections. Existing tests currently verify mobile reachability, three shared pathway cards for representative hubs, 988/warning signs, canonical routes, and magazine visual mappings, but do not enforce the full requested template.

**Bottom line:** Preserve the working routes and safety assets, but simplify the landing page into a single hub template. The highest-value fixes are removing sequential/duplicate framing, making Tools & Checklists and Find Support explicit, hiding unsupported empty sections, and refusing to invent Men’s-specific guides, people, articles, or magazine claims.
