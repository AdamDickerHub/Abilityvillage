# Funding & Benefits — sitewide information-architecture audit

- **Hub ID:** `funding`
- **Canonical route:** [`/funding`](/funding)
- **Requested visitor name:** Funding & Benefits
- **Published/source name still in several places:** Funding & Grants Resource Hub / Funding & Grants
- **Scope:** Source audit only. No application code was edited.

## Existing sections and working destinations

| Current area | Evidence and destination | Assessment |
|---|---|---|
| Hero/introduction | Custom hero in `client/src/pages/FundingHub.tsx`; H1 “Explore Funding and Benefits Pathways”; description says resources do not determine eligibility. | Useful concise orientation, but no visible `Home > Hubs > Funding & Benefits` breadcrumb and no approved artwork; the DollarSign icon is not artwork. |
| Hero actions | `/tools/funding-pathway-finder`, `/tools/funding-meeting-checklist`, `/funding/federal`, `/funding/states`, `/funding/grants`, `/funding/crisis-support#crisis-guide`. | Routes are registered and useful, but six hero actions compete with the required three task choices. “Find My State” is U.S.-specific while the hero otherwise presents international coverage. |
| Shared task pathways | `HubTaskPathways rootPath="/funding"` reads the three architecture topics: `/funding#topic-1`, `#topic-2`, `#topic-3`; rendered links strip those generated anchors and resolve to `/funding`. | The shared architecture has exactly three choices, but cards are labelled **Step 1/2/3**, include progress/checklist and a Start Here video, and do not behave as three independent task choices. The stripped destination makes the cards broad/self-referential rather than direct. |
| Primary pathways | Four additional cards: `/funding/federal`, `/funding/states`, `/funding/able-trusts`, `/funding/international`. | Useful destinations, but duplicates the task cards, hero actions, and category grid. This is an extra navigation layer rather than one clear set of three. |
| Prepare/tools section | Explicit stable anchor `/funding#prepare`; `GuidedStartCta`, `AppealReadinessCta`, `AppointmentPreparationCta`, and `HubProductCollection`. Canonical tools include `/tools/funding-meeting-checklist` and `/benefits/appeal-readiness`. | Working preparation content and safety framing. It mixes three preparation CTAs with books/products and a generic guided-start component; make this the single Tools & Checklists section and place it after Explore Topics. |
| Explore/category content | Eight cards: `/funding/federal`, `/funding/states`, `/funding/waivers`, `/funding/able-trusts`, `/funding/grants`, `/funding/canada`, `/funding/uk-europe`, `/funding/international`. | Strong published coverage and preserved URLs, but heading is “Explore existing funding resources by category,” not concise **Explore Topics**. Cards use promotional badges (“Most Visited,” “Free Money,” “Tax-Free Savings,” “100+ Countries,” “All 50 States”) that require verification or should be replaced with neutral descriptions. |
| Local support | `HubLocalDiscovery` for “funding and benefits,” category “Disability Services,” query “disability benefits funding grants.” | A working directory entry point, but it appears before task pathways and is not presented as the template’s **Find Support** section. Confirm directory filters/results and distinguish local listings from official benefit agencies. |
| Crisis/safety | `/funding/crisis-support#crisis-guide`; source inventory and browser coverage identify private browser-local plan, print/clear behavior, 911/211 and immediate-essentials framing. | Retain as a prominent secondary safety route. Do not merge it into eligibility or routine funding guidance. |
| Related links | Eight-card “Related Hubs & Resources” block: `/veterans/benefits`, `/financial-benefits`, `/grants`, `/future-care-plan`, `/parents/financial`, `/caregivers/legal-financial`, `/self-advocates/rights`, `/conditions`. Shared pathway component also renders architecture related hubs: Parents, Caregivers, Housing. | All tested destination routes are registered, but this is 8+3 connections, not the requested 3–4 genuinely useful related hubs. It mixes hubs, guides, a resource library route, and overlapping benefits/grants pages under one heading. |
| FAQ/People also ask | Five inline FAQ answers are rendered by `PeopleAlsoAsk`; JSON-LD repeats several of them. | Useful only if each claim is reviewed and dated; not an Articles/Stories/Media collection. Some wording is U.S.-specific and one ABLE contribution figure is explicitly 2024. |
| Sponsorship/products | `SponsorPlacement` appears before the Quick Start block; `HubProductCollection` appears in the preparation section. | Commercial/promotional content is above or interleaved with the complete free-information journey. Move partnership/sponsorship and optional products after main support, with disclosures. |
| Magazine | `hubMagazineVisuals.ts` has a Funding presentation entry (`funding`, “Funding & Benefits”), and `/magazine` is registered. FundingHub itself has no “From Ability Village Magazine” section or accurate feature/preview link. | Connection exists in shared data but is not surfaced on this hub. Do not invent a story, issue, price, or launch status; use an approved preview/feature only when available. |
| People/feedback | No Funding-specific “People Behind This Hub” or approved leader/feedback route appears in FundingHub. | Hide the section rather than inventing a profile or feedback claim. Partnership is not a substitute for an approved people profile. |

## Current template fit

**Overall: partial fit, with substantial reorganization needed.** The hub preserves a useful body of public routes and a non-determinative introduction, but it is a custom long landing page layered on top of the shared hub system rather than a clean implementation of the requested order.

1. **Breadcrumb + introduction + approved artwork — not met.** The custom hero has a title and concise introduction, but no breadcrumb and no approved hub artwork. `PageLayout` can supply breadcrumbs and artwork for shared hubs, but FundingHub does not use it.
2. **Exactly three independent useful choices — not met in the rendered experience.** `shared/hubArchitecture.ts` supplies exactly three records, but the shared component labels them Step 1–3 and adds progress/start-video/supporter/related-hub UI. FundingHub then adds four primary pathway cards, six hero actions, and a six-person-situation Quick Start grid.
3. **Concise Explore Topics — partial.** The eight child guides are substantial and valuable, but the section is long, badge-heavy, and duplicated by the primary pathways and Quick Start links. Keep the eight routes, shorten the landing cards, and move detailed explanations to their existing focused guides.
4. **Tools & Checklists — partial.** `/funding#prepare`, `/tools/funding-meeting-checklist`, `/benefits/appeal-readiness`, and appointment preparation are real tools/routes with appropriate non-filing and sensitive-data warnings. They are not grouped under the requested label/order and are mixed with a guided-start block and products.
5. **Find Support — partial.** Local discovery exists and should remain, but it is placed before the task choices and lacks an explicit section role. Verify loading/no-results/limited-coverage/error states and active location/filter behavior before promoting it.
6. **Articles, Stories & Media — not met.** No published article/story/media shelf is rendered by FundingHub. Do not fill this with FAQ copy or invented editorial material; hide it until associated published records exist.
7. **From Ability Village Magazine — not met on page.** Shared magazine metadata exists and `/magazine` works, but no accurate magazine connection is shown in the hub. Add only approved preview/feature material and a clear reader action.
8. **People Behind This Hub — not available.** No approved leader profile or feedback route was found; keep hidden.
9. **Related Hubs — not met.** The page shows eight mixed related resources and the shared component adds three architecture hubs. Reduce to 3–4 genuine hub connections, likely Parents & Families, Caregivers, Housing & Independent Living, and Rights & Advocacy (subject to editorial relevance), while linking guides in Explore Topics or related resources instead.
10. **Support This Hub — partial/misordered.** Sponsor placement exists, but appears before Quick Start and is not a clearly named final support section. Put sponsorship/partnership/products after Find Support and editorial content, retain disclosures, and avoid making paid options look like benefits guidance.

## Duplicate blocks, loops, misleading actions, and claims

- **Duplicate Start Here/navigation:** `GuidedStartCta` in `#prepare`, `HubStartHereVideo` inside `HubTaskPathways`, the shared “Choose the part…” task panel, the six-card “Quick Start: Where Should I Begin?” block, and the hero’s many starting buttons all compete to be the starting point. Consolidate to one three-choice task section; retain “Not sure? Visit Start Here” only as secondary navigation.
- **Duplicate guide lists:** Federal, state, grants, and international routes recur in hero actions, four primary pathways, eight Explore cards, Quick Start cards, FAQ copy, and related links. Keep each route discoverable once in the appropriate section and cross-link it where genuinely relevant.
- **Navigation loop/self-reference:** Architecture choices use `/funding#topic-N`, but `HubTaskPathways` strips the hash and links to `/funding`; clicking a task can simply return to the same landing page. Generated TOC hashes are not stable shortcut contracts. Use direct child routes or the explicit stable `#prepare` anchor only.
- **Generic labels:** Repeated “Explore” card CTAs and the shared “Choose the part…” copy are less descriptive than requested. Replace with task labels such as “Compare U.S. benefits,” “Find state waiver pathways,” “Prepare for an appeal,” and “Explore grants and savings.”
- **Overlapping but distinct routes:** Preserve `/funding/grants` (cross-disability grants database) and `/grants` (separate autism-family grant experience); preserve `/funding/federal`, `/financial-benefits`, and `/benefits-guide` because their scope/interactions differ. Clarify labels instead of merging or deleting URLs.
- **Broken canonical appeal target:** `FundingPathwayFinder.tsx` contains `/benefits-appeal-readiness`, while the registered canonical route is `/benefits/appeal-readiness`; no alias is registered. The source test currently asserts the incorrect alias, so that passing assertion is not route verification. Repair the surfaced target in a future code change without altering the canonical toolkit/privacy behavior.
- **Unsupported/promotional wording:** “Most Visited,” “All 50 States,” “Free Money,” “Tax-Free Savings,” “100+ Countries,” and detailed eligibility/payment statements need authoritative verification and regional qualifiers. Do not present grants as free money or imply eligibility. FAQ/JSON-LD includes a 2024 ABLE contribution amount and U.S.-specific SSI/SNT/Medicaid language; date, label, or remove stale claims.

## Regional and safety notes

- The Funding Pathway Finder is the safest primary country choice: it asks broad region/goal/audience questions, does not ask for names, income, diagnoses, or account details, does not determine eligibility, and routes to established U.S., Canada, UK/Europe, or international guides. Preserve its print alternative and signed-in-only email-to-self consent/no-storage behavior.
- Label U.S.-specific content clearly: `/funding/federal`, `/funding/states`, Medicaid/HCBS waiver guidance, SSI/SSDI, and 211 references should not imply applicability elsewhere. Keep Canada overview separate from `/guides/canada-benefits` province/territory official links; retain UK/Europe and international routes with coverage caveats.
- Keep the meeting checklist and appeal-readiness tool’s boundaries: they do not submit applications, determine eligibility, guarantee funding, file an appeal, or preserve deadlines; they advise avoiding Social Security, account, medical-record, income, and other sensitive details.
- Preserve `/funding/crisis-support#crisis-guide`, its direct urgent path, 911/211 framing, print/clear controls, and browser-local plan. Do not route urgent financial-safety visitors through a generic Start Here loop.
- The U.S. state guide has a documented Tennessee URL-construction defect (`https://https://...` for values already prefixed with `https://`). Preserve Tennessee and all state content; correct normalization separately.

## No-invention gaps

- No approved Funding hub artwork was found in the FundingHub implementation; do not invent or select replacement artwork during IA work.
- No Funding-specific published Articles/Stories/Media shelf was found. Hide the section or use only confirmed published records.
- No approved Funding leader profile or feedback route was found. Do not create a person, testimonial, review claim, or “community voice.”
- No verified Funding magazine feature/preview was found on the hub itself. Shared `hubMagazineVisuals` metadata alone is not evidence of an issue, feature, price, or launch status.
- Do not create new topic pages or change URLs merely to make the three task cards look direct. Reorganize links to existing routes and retain the explicit `/funding#prepare` anchor.

## Prioritized actions

### Retain

1. Retain `/funding` and all eight category routes, both Funding tools, `/benefits/appeal-readiness`, `/funding/crisis-support#crisis-guide`, and complementary planning routes.
2. Retain the Finder’s broad-region, non-determinative, no-sensitive-input design; the meeting checklist’s print/privacy warnings; appeal toolkit browser-local/print/clear behavior; and urgent 911/211 safety pathways.
3. Retain official-agency links and country/state/province distinctions. Preserve both distinct grant experiences and their save/filter/application-link behavior.
4. Retain the useful introduction and current content, but neutralize unverified promotional badges and date-sensitive claims.

### Reorganize

1. Add the standard breadcrumb and approved artwork only when the asset is confirmed; align the visitor-facing H1/metadata to “Funding & Benefits” while preserving `/funding` and compatibility labels where needed.
2. Make one first-class **What would help you today?** section with three independent, descriptive choices: (a) Find benefits in my country → `/tools/funding-pathway-finder`; (b) Prepare an application or appeal → `/funding#prepare`; (c) Explore grants and future savings → `/funding` only as the genuine common landing, or split the label into direct existing destinations if the template requires direct actions.
3. Remove “Step” labels, completion/progress UI, repeated Start Here content, and the extra four-card primary pathway strip from the public landing; keep any genuine sequential checklist behavior inside the tool itself.
4. Rename and order sections as **Explore Topics**, **Tools & Checklists**, **Find Support**, **Articles, Stories & Media**, **From Ability Village Magazine**, **Related Hubs**, then **Support This Hub**. Keep detailed instructions on focused guide pages.
5. Reduce related hubs to 3–4 architecture hubs; move `/financial-benefits`, `/grants`, `/future-care-plan`, `/conditions`, and audience-specific guides into clearly labelled related resources or relevant topic cards.
6. Move SponsorPlacement, books/products, partnership prompts, and optional paid resources below free guidance and support, with clear disclosures and no “Buy Now” implication.

### Merge / de-duplicate

1. Merge the hero action cluster, shared three-card task panel, four primary pathways, and Quick Start grid into one three-choice task area plus concise Explore Topics cards; do not merge or delete the underlying routes.
2. Merge repeated Federal/State/Grants/International link lists into one canonical Explore Topics presentation, with cross-links from focused guides rather than repeated landing-page copies.
3. Consolidate preparation CTAs into one Tools & Checklists block while retaining the distinct meeting checklist, appeal toolkit, and appointment-preparation destinations.

### Review / verify

1. Correct the Finder’s `/benefits-appeal-readiness` target to canonical `/benefits/appeal-readiness` in a future application change and update the stale source test; do not add an unreviewed alias.
2. Resolve the current `fundingPathwayFinder.test.ts` drift: current focused run had `hubReorganization.test.ts` passing and `fundingPathwayFinder.test.ts` with 11 passing/1 failing test because the expected `aria-label="Jump to a section of this hub"` is absent from `HubHeroTableOfContents`.
3. Verify directory state distinctions (loading, no matches, limited coverage, system error), location carry-through, reset controls, and no silent geographic broadening before calling the local-discovery block “Find Support.”
4. Verify current benefit amounts, deadlines, eligibility language, ABLE rules, waitlists, and country-specific legal/benefit claims against authoritative sources; label review dates and regions.
5. Verify whether a published Funding magazine preview/story, approved hub leader, feedback form, and relevant articles/media are actually available before exposing those optional sections.
6. Verify all landing-page links in browser journeys, including crisis deep link, Finder routes, checklist print controls, appeal toolkit privacy behavior, Canada/UK/international routing, and Tennessee state links after any separately approved fix.
