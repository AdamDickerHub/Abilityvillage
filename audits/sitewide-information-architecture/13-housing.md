# Housing & Independent Living — sitewide information-architecture audit

**Hub ID:** `housing`  
**Canonical route:** [`/housing`](/housing)  
**Audited:** 2026-10-18  
**Scope:** `shared/hubArchitecture.ts`, `client/src/pages/HousingHub.tsx`, shared hub/navigation components, linked housing guides/tools, and source tests. No application code was changed.

## Executive assessment

The hub has strong, working housing-specific material and safety pathways, but it is not yet the requested concise three-choice template. `shared/hubArchitecture.ts:276-290` defines the right identity and exactly three intended tasks, while the custom landing page independently renders a four-card “Start with the housing question” block, a second shared `HubTaskPathways` block, eight guide cards, long instructional sections, a large related-resource list, People Also Ask, product promotion, local discovery, and crisis content. The result is a useful but overgrown landing page with duplicated starting/navigation patterns, mixed audiences and regions, and several unsupported or over-generalized claims that should move to reviewed focused guides.

## Existing sections and working destinations

| Existing area | Evidence / destination | Audit finding |
|---|---|---|
| Breadcrumb, H1, intro, artwork | Custom hero in `HousingHub.tsx`; the shared `PageLayout` also supports Home > hub breadcrumbs and approved hero imagery. | Retain the breadcrumb/intro/artwork contract, but make the intro concise and use one consistent shared presentation. Verify the approved artwork rather than adding new art. |
| Shared task pathways | `HubTaskPathways rootPath="/housing"` (`HousingHub.tsx:199`), driven by `shared/hubArchitecture.ts:287-289`: Compare living options, Funding & housing waitlists, Plan an accessible home. | Working and test-covered, but duplicated by the custom four-card `#start-here` block (`:201-216`). Keep one set only; remove the generic “A clear next step / Choose the part…” wrapper and “Browse all Support Hubs” from the primary task choice area. |
| Custom Start Here | `#start-here` has four pathways, including `Housing Crisis Plan`, `Compare Housing Options`, and local/program routes. | Duplicate Start Here; not exactly three; mixes urgent safety with routine tasks. Crisis should remain prominent but separate from the three independent choices. |
| Compare options tool | [`/tools/housing-comparison-planner`](/tools/housing-comparison-planner), linked at `:189-190`; route registered in `App.tsx:609`. | Working, private/local, printable, and explicitly non-determinative. Retain as the first task/tool destination. Preserve its warning not to enter address/full name/IDs and its “does not predict availability, eligibility, cost, placement, or legal outcomes” language. |
| Topic guides | Eight existing routes registered in `App.tsx:610-616,625`: `/housing/section-8`, `/housing/supported-living`, `/housing/group-homes`, `/housing/aging-out`, `/housing/veterans`, `/housing/senior`, `/housing/modifications`, `/housing/international`. | Working route family should be preserved. The landing page should summarize these as concise Explore Topics cards; detailed steps belong on the focused guide pages. |
| Explore Topics / “Housing Guides by Situation” | `HousingHub.tsx:240-~300`, `SUB_PAGES` cards with generic “Explore” labels. | Useful inventory, but too many cards and mixed regional/audience scopes for a landing summary. Use descriptive actions (e.g., “Read Section 8 questions”, “Plan home modifications”), retain URLs, and move long copy to child guides. |
| Funding, rights and waitlists | `#housing-funding` and `#waitlist-planning` (`:333-421`), including HUD complaint route, state DD agency links, and waitlist tips. | Important support content, but too long and partly presented as universal. Keep concise hub summaries and link to focused guides/official sources. Do not imply eligibility, priority, placement, availability, or guaranteed timelines. |
| Tools & checklists | [`/housing/resource-pack`](/housing/resource-pack), [`/housing/provider-checklist`](/housing/provider-checklist), and comparison planner. `App.tsx:692,699`; resource pack has Print/Save as PDF; provider checklist supports local comparison/print/share. | Meets the working-tools requirement. Give this one concise section with clear descriptions. Preserve local-storage/privacy and share behavior; explain that tools are informational, not placement or eligibility determinations. |
| Local support | `HubLocalDiscovery` (`HousingHub.tsx:198`) searches the published directory for housing/funding/rights organizations; state DD agency links and NASDDDS member-agency directory at `:423-448`. | Retain as Find Support, with location controls and region labels. Avoid “gateway” or “contact them first” as a universal promise; state agencies and programs vary. |
| Urgent safety | Red crisis banner (`:218-236`) and full Housing Crisis Resources (`:479-491`) with 211 plus crisis/abuse/unsafe-home pathways. | Retain and keep easy to find. Do not bury it in routine task cards or route visitors through Start Here. Clearly distinguish U.S.-specific numbers and advise local emergency services where relevant. |
| Articles / stories / media | No dedicated Housing articles/stories/media shelf is rendered in `HousingHub.tsx`; `PeopleAlsoAsk` (`:519-529`) is FAQ copy, not published editorial/media. | No-invention gap: hide the section until approved, published housing material exists. Do not relabel FAQs as stories or media. |
| Ability Village Magazine | Shared `HubTaskPathways` renders `HubSupporterBadges` and approved hub-specific magazine artwork; `hubMagazinePreview` tests require one Housing supporter artwork. | Accurate connection is currently an artwork/badge-level connection, not a clearly labeled “From Ability Village Magazine” feature/story preview on this custom page. Add only a confirmed preview or published feature; otherwise use an accurate launch/preview link and distinguish free updates from paid subscription. |
| People behind this hub | `contentOwner: null` in `shared/hubArchitecture.ts:283`; no Housing leader profile/feedback route found in the landing composition. | Correctly do not invent a leader. Hide the section until an approved profile and genuine feedback route exist. |
| Related hubs | Architecture lists `self-advocates`, `funding`, `caregivers` (`:282`), while custom Related Resources renders eight links (`:493-516`), including Funding twice (hub plus state/waivers), Veterans, Foster Care, Advocates, and cross-hub housing pages. | Reduce to 3–4 genuinely useful hub connections. Recommended: Funding, Self-Advocates, Caregivers, and Veterans (or Advocates, depending on the primary audience). Keep focused cross-links in relevant topic cards, not a second related-hub directory. |
| Support / partnership / products | `HubProductCollection` appears before local discovery and task pathways (`:197`); custom landing ends with Resource Pack CTA (`:531-540`). Shared pathway includes supporter badges. | Commercial/product promotion currently precedes core support and tools. Move books/products, sponsorship/partnership and supporter material after Find Support and any editorial/media sections. Keep free guidance first and disclosures visible. |

## Current template fit

- **A — Breadcrumb/introduction/artwork:** **Partial.** Breadcrumb and intro exist, and shared layout supports approved artwork, but the custom page’s hero plus shared navigation creates a heavier opening than the requested concise introduction.
- **B — Exactly three independent useful choices:** **Fail.** Architecture has the correct three, but the page also renders a four-choice custom Start Here and shared pathway chrome. Remove the duplicate and keep three unnumbered, task-specific choices.
- **C — Concise Explore Topics:** **Partial/fail.** Eight situation cards are useful, but the landing page continues into long funding, waitlist, state, action-plan, FAQ, and related-resource content. Make the topic summary scannable and move full instructions to child routes.
- **D — Tools & Checklists:** **Pass with reordering.** Comparison planner, provider checklist, and printable resource pack are real, working destinations; consolidate their presentation and preserve safeguards.
- **E — Find Support:** **Partial.** Directory discovery, state agencies, HUD, and crisis routes exist, but local support is split across repeated blocks and some copy overstates agency roles.
- **F — Articles/Stories/Media:** **Gap.** No verified Housing editorial/media shelf is present; FAQs are not a substitute.
- **G — Magazine:** **Partial.** Approved Housing artwork/badges are test-covered, but there is no clear accurate magazine feature/preview section on the landing page.
- **H — People behind the hub:** **Correctly absent.** `contentOwner: null`; do not invent.
- **I — Related hubs:** **Fail.** Architecture has three, but the custom list has eight links and duplicates Funding concepts.
- **J — Support this hub:** **Needs reorder.** Product collection appears before core pathways; partnership/supporter material should follow support and editorial content.

## Regional and safety notes

- Housing programs, waitlists, funding, rights enforcement and agency responsibilities are jurisdiction-specific. The page mixes U.S. HUD/Section 8, Medicaid/HCBS, VA and state DD material with an `/housing/international` guide. Every focused guide should carry a country/region label; U.S.-specific sections should not read as universal.
- Avoid unsupported generalizations currently embedded in FAQ/action-plan copy: “people with disabilities receive priority on many waitlists,” waitlist averages of “1–3 years” or “5–10/15 years,” “the gateway” wording for DD agencies, “apply ... immediately,” and the specific VA grant amount. These are time-sensitive and program-specific; verify against authoritative sources before publishing or qualify them explicitly.
- Preserve the urgent route: homelessness tonight, unsafe housing, eviction/lockout, abuse relocation, 211, domestic-violence support, 988 where appropriate, and local emergency services. Do not make users traverse generic Start Here or a directory before urgent help.
- The comparison planner is explicitly informational and local-only. Preserve its privacy warning and non-determinative disclaimer. The provider checklist’s URL-encoded share flow is useful but should receive a clear privacy explanation; never imply that sharing submits an application or guarantees placement.
- Fair Housing/HUD complaint links are referral paths, not legal advice or guaranteed enforcement outcomes. Keep this distinction in the focused rights content.

## No-invention gaps

1. No approved Housing-specific articles, stories, podcast/media items, or confirmed magazine feature was found in the custom landing composition. Hide empty sections; do not manufacture editorial content.
2. No approved Housing hub leader/profile or feedback route exists (`contentOwner: null`). Keep “People Behind This Hub” absent until both are available.
3. No basis was found for new housing routes, new topic anchors, program availability claims, waitlist placement claims, eligibility outcomes, or universal timelines. Preserve current URLs and use existing anchors/routes.
4. The brief’s desired “Find Support” may use the existing directory/state-agency destinations, but its geographic coverage and organization approval status should be verified before promising local results.

## Prioritized actions

### Retain

1. Preserve `/housing` and every registered child/tool URL, including the eight guide routes, comparison planner, provider checklist, and resource pack.
2. Retain exactly the three architecture tasks and their safe destinations: comparison planner, existing funding/waitlist content, and `/housing/modifications`.
3. Retain crisis/safety pathways, official HUD/fair-housing links, state/DD agency discovery, printable resource pack, and the working privacy/print safeguards.
4. Retain approved Housing magazine/supporter artwork only as an accurate visual connection; keep disclosures.

### Reorganize

1. Rebuild the landing order as: breadcrumb/concise intro/artwork → one three-choice “What would help you today?” → concise Explore Topics → Tools & Checklists → Find Support (including urgent safety) → Articles/Stories/Media only if populated → accurate Magazine preview → Related Hubs (3–4) → Support This Hub/products.
2. Remove the custom four-card `#start-here` block or merge its genuinely unique crisis action into the safety area; do not retain two Start Here systems.
3. Replace generic “Explore” labels and long action-plan cards with descriptive labels and one useful next action per guide. Move detailed waitlist, rights, and modification instructions to focused guides without changing URLs.
4. Consolidate local discovery, state resources, HUD/rights and crisis routes under Find Support; add region labels and location controls.
5. Move `HubProductCollection` after free tools/support and move sponsorship/partnership/supporter promotion after the main support journey.

### Merge / review

1. Merge the custom related-resource list into one 3–4-card Related Hubs section; keep `/funding/states`, `/funding/waivers`, and self-advocate/advocate housing links contextually inside funding/rights topics rather than as eight peer hubs.
2. Review every numerical/eligibility/timeline claim against authoritative current sources before retaining; remove claims that cannot be sourced.
3. Review the Magazine connection for an approved, published Housing feature or accurate preview status. Do not invent issue contents, prices, launch dates, or checkout.
4. Run source/browser checks for breadcrumb, keyboard focus, mobile overflow, task destinations, print/save controls, return-to-hub links, crisis links, and provider-share privacy. Existing relevant tests include `educationHousingMvp.test.ts`, `hubReorganization.test.ts`, `hubMagazinePreview.test.ts`, `hubMagazinePreviewBrowser.test.ts`, `hubStartHereVideosBrowser.test.ts`, and `publicHubUsabilitySmokeBrowser.test.ts`.

**Bottom line:** Preserve the routes, tools, crisis pathways, and approved visuals; make the hub a short orientation layer. The highest-value change is eliminating the duplicate Start Here/task systems and reducing the eight-link related-resource block and long instructional sections into the requested template without deleting or renaming public URLs.
