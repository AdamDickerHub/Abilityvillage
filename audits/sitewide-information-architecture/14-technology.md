# Sitewide information-architecture audit: Assistive Technology & Communication

- **Hub ID:** `technology`
- **Canonical route:** [`/technology`](/technology)
- **Visitor-facing name requested:** Assistive Technology & Communication
- **Audited implementation:** `client/src/pages/Technology.tsx`, `shared/hubArchitecture.ts`, shared `PageLayout`/`HubTaskPathways`, technology child routes, and source tests.
- **Audit basis:** sitewide reorganization brief in `/home/ubuntu/upload/pasted_content_6.txt`. No application code was changed.

## Executive assessment

The hub has substantial useful content and preserved public routes, but it is not yet a concise landing page in the requested template. The shared layer injects a task-pathway block before the page body, while `Technology.tsx` adds another functional-goal “Start” block, a local-discovery block, seven guide cards, long product catalogs, funding cards, affiliate books/products, FAQ content, two help CTAs, and a second resource-pack CTA. This creates duplicate entry points, repeated guide/funding navigation, promotional density, and no clear Articles/Stories/Media, Magazine, approved people/feedback, or compact Related Hubs section.

The strongest reorganization is to retain the routes and focused child pages, make the landing page a short orientation layer, and move detailed device/product/funding copy into existing focused guides (without changing URLs).

## Existing sections and destinations

| Current section/component | Current destination(s) | Assessment |
|---|---|---|
| `PageLayout` hero | `/technology`; artwork `/manus-storage/section-technology_8c889e01.jpg`; breadcrumb supplied as “Assistive Technology Resource Hub” | Working shared breadcrumb and approved artwork path. `PageLayout` also adds `Home > Community > Assistive Technology Resource Hub > Assistive Technology Resource Hub`; verify the desired public breadcrumb is exactly `Home > Hubs > Assistive Technology & Communication`. |
| Shared `HubTaskPathways` (auto-injected by `PageLayout`) | Architecture tasks to `#topic-1`, `#topic-2`, `/technology/funding`; `/hubs`; four related hubs; optional Start Here video/progress/supporter badges | Provides exactly three architecture choices, but labels them `Step 1–3`, says “Choose…”, and adds related hubs plus Start Here/video/checklist content before the page. This conflicts with independent choices and risks duplication. Related IDs currently produce four links: Self-Advocacy, Education, Housing, Funding. |
| `Technology.tsx` “Start with a functional goal” | `/tools/assistive-technology-needs-guide`; four cards to `/technology/aac`, `/technology/vision`, `/technology/mobility`, `/technology/schools` | Useful, working safety/non-prescriptive entry, but duplicates the shared three-choice block and expands the primary choices to four. Keep the guide as the one Tools & Checklists destination; merge the functional cards into concise Explore Topics or the three approved task choices. |
| `HubLocalDiscovery` | Directory query `assistive technology evaluation`; also `/directory?category=assistive-technology` in CTA | Relevant local-support path, but it appears early and may duplicate shared/local-support patterns. Keep one clearly labelled **Find Support** block, distinguish directory search from general site search, and expose location/coverage limitations. |
| “Explore existing technology guides by need” | `/technology/aac`, `/hearing`, `/vision`, `/mobility`, `/apps`, `/schools`, `/funding` | Working public child routes. Seven cards are too many for the primary landing-page task area; retain as concise Explore Topics cards, with descriptions moved to child guides where detailed. Note `/technology/smart-home` is referenced in child navigation but was not found in `App.tsx` route registration; verify before exposing it. |
| “Top Assistive Technology by Category” | External product/vendor links for AAC, hearing, vision, mobility; representative managed images | Long catalog and product-ranking language (“most effective”, “widely-used”) is not a concise hub topic section. Contains specific prices, coverage, “industry-standard/most widely implanted” and similar claims that need authoritative review, date/region labels, and source links. Move to focused guides or review/remove unsupported claims. Preserve affiliate disclosure if retained. |
| “How to Fund Assistive Technology” | `/funding/waivers`, `/funding/federal`, `/funding/able-trusts`, `/technology/schools`, `/technology/funding`, external `ataporg.org` | Relevant but duplicates the architecture funding task and child funding page. Keep a short funding topic card and move eligibility/coverage assertions to the focused funding guide with U.S. labels and authoritative review dates. Do not imply universal coverage. |
| “Books on Assistive Technology” | Amazon affiliate product pages | Commercial/promotional section before support and without a requested hub-template role. Move below free guidance under Support This Hub/affiliate disclosure, or retain only if editorially approved. Verify ASIN/content accuracy; one ISBN/ASIN appears placeholder-like (`0987654321`). |
| “Explore common everyday access products” | Amazon search URLs with affiliate tag | Promotional shopping block duplicates the product catalog and should not be a primary hub destination. Move below free guidance, use “Browse options” language, and retain only with product/price/availability caveat and disclosure. |
| People Also Ask / FAQ | Inline FAQ answers and SEO `FAQPage` JSON-LD | Useful orientation only if fact-checked. Several answers make broad medical/legal/funding claims and repeat content already shown. Move detailed answers to focused guides; retain a small, sourced FAQ only if current and region-labelled. |
| “Need More Help?” | `/contact`, `/directory?category=assistive-technology`, `/technology/resource-pack` | Relevant destinations, but “Our team can help you find the right AT devices” is an unsupported service promise unless the team actually provides individualized advice. Reword to “Contact Ability Village” and keep directory/resource-pack links under Find Support/Tools. |
| Resource-pack CTA after `PageLayout` | `/technology/resource-pack` (also `/technology/resource-pack` inside help block) | Working public route and printable resource. Duplicate CTA; keep one concise Tools & Checklists card and preserve route. |
| Automatic podcast shelf from `PageLayout` | Hub-derived podcast shelf for `technology` | Shared layout mounts `PodcastHubShelf` for top-level community hubs. Confirm whether published technology media exists; hide the section when empty rather than leaving a heading. |
| Magazine / people / related / support | No explicit Magazine feature, people/leader profile, feedback route, or dedicated Support This Hub block found in `Technology.tsx` | Genuine no-invention gaps. Do not fabricate magazine feature, hub leader, feedback route, or endorsements. Partnership route exists at `/technology/partner-with-us` per `hubPartnershipPagesBrowser.test.ts`; place it after free support only if surfaced with approved copy. |

## Current template fit

- **Breadcrumb + concise introduction + artwork: Partial.** Shared hero/artwork work, but the title is “Assistive Technology Resource Hub,” the supplied breadcrumb repeats the title, and the subtitle claims “across 100+ countries” without an evident source/coverage qualifier. Align the visitor-facing title with the approved hub name and shorten the introduction.
- **Exactly three independent useful task choices: Fail/duplicate.** `shared/hubArchitecture.ts` defines three good task choices, but `HubTaskPathways` renders them as numbered Steps and the page adds a separate four-card functional-goal chooser plus a prominent needs-guide CTA. Keep one set of three, remove step/completion framing, and use descriptive action labels.
- **Concise Explore Topics: Partial.** Seven child-guide cards are valid destinations, but the page also repeats four functional cards, category catalogs, and funding cards. Consolidate to concise topic cards.
- **Tools & Checklists: Partial.** `/tools/assistive-technology-needs-guide` and `/technology/resource-pack` are working routes; they are repeated in multiple blocks and should be one clear section.
- **Find Support: Partial.** `HubLocalDiscovery` and directory/contact links exist, but they are distributed and the team-help wording may overpromise. Keep one support section with location controls and clear directory semantics.
- **Articles/Stories/Media: Missing/unclear.** No explicit published article/story collection is present in the page. Shared podcast shelf may be empty; verify published records and hide empty output.
- **Magazine connection: Missing.** No accurate technology-relevant Magazine feature or preview is linked from this hub. Add only a confirmed published feature/preview; otherwise hide the section.
- **People/feedback: Missing.** No approved leader profile or suitable feedback path found. Hide rather than invent.
- **3–4 related hubs: Partial but misplaced/overbroad.** Architecture supplies four: Self-Advocacy, Education, Housing, Funding. They render inside the task-pathway block, not as a final Related Hubs section. Keep only genuinely useful connections (likely Education, Self-Advocacy, Funding; Housing only when access/home controls are in scope), with concise labels.
- **Support/partnership after main support: Partial.** `/technology/partner-with-us` is tested as a public route, but the landing page does not clearly place partnership after main support. Surface approved partnership/sponsorship copy only after Find Support and free tools.

## Regional and safety notes

- The page mixes global framing (“100+ countries”) with U.S.-specific Medicaid, AT Act, IDEA/IEP/504, ABLE, vocational rehabilitation, Medicare/Medicaid and state-program language. Label U.S.-specific content prominently; do not let location selection imply global applicability.
- “Children … are entitled to AT as part of a free appropriate public education,” “district must conduct the evaluation at no cost,” Medicaid coverage, ABLE/SSI/Medicaid effects, and device funding statements require legal/program review and jurisdiction labels. Use “may,” “ask the relevant program,” and authoritative sources where appropriate.
- Product claims and prices (including $249.99, $90/year, “up to 60×,” coverage and “most widely” claims) are time-sensitive. Add source/review dates or move them out of the hub; avoid product rankings and clinical recommendations.
- Preserve the non-prescriptive functional-needs guide safety language: its source test requires private-by-design storage, print support, and that it does not select, prescribe, or guarantee funding. Do not turn the hub into a device recommender.
- Keep urgent/crisis access in shared pathways. The hub currently inherits the shared community “Crisis support” link; do not remove or bury that safety path.
- Confirm accessibility of all external product/vendor links, captions/transcript for the Start Here video, keyboard focus, mobile width, and print controls on the resource pack/needs guide.

## No-invention gaps and route verification

1. **No confirmed magazine feature/preview** tied to technology was found. Do not invent an issue, feature, price, or purchase action.
2. **No approved hub leader/profile or feedback route** was found. Hide People Behind This Hub until an approved profile and genuine route exist.
3. **No explicit technology article/story collection** was found on this landing page. Query published records before adding Articles, Stories & Media; use a useful empty state or hide.
4. **`/technology/smart-home` appears in the technology child navigation output but was not present among registered Technology routes inspected.** Verify whether it is a valid legacy/public route before linking; preserve any existing URL, otherwise remove the broken destination from navigation.
5. **Partnership route is available:** `/technology/partner-with-us` is included in the browser source test. Confirm the route’s approved content before surfacing it as a Support This Hub action.
6. **No evidence that Ability Village staff provide individualized device selection.** Replace “find the right AT devices” with a neutral contact/support description unless service ownership is documented.

## Prioritized actions

### Retain
1. Preserve `/technology` and all confirmed public child routes: `/technology/aac`, `/hearing`, `/vision`, `/mobility`, `/apps`, `/schools`, `/funding`, `/resource-pack`, and `/tools/assistive-technology-needs-guide`.
2. Retain the approved hero artwork, concise functional-needs guide, non-prescriptive language, affiliate disclosures, urgent-support link, and working local directory path.
3. Retain the three architecture topics in `shared/hubArchitecture.ts` as the source of truth, but render them as independent choices with descriptive actions rather than Steps.

### Reorganize
1. Make the landing page order: breadcrumb/introduction/artwork → exactly three task choices → concise Explore Topics → Tools & Checklists → Find Support → Articles, Stories & Media (only when populated) → confirmed Magazine feature/preview (only when available) → approved People/feedback (only when available) → Related Hubs → Support This Hub.
2. Collapse the page-level “Start with a functional goal” and shared `HubTaskPathways` into one three-choice block. Keep the needs guide as a tool card, not a second primary path.
3. Convert the seven child routes into concise Explore Topics cards; move long device lists, detailed funding explanations, and FAQs to the existing focused guides without URL changes.
4. Keep one resource-pack link and one local-support/directory block. Remove the duplicate bottom resource-pack CTA and avoid a second generic search/local block.
5. Move affiliate books/products after free support under clearly labelled optional commercial content, or remove from the hub. Use “Browse options/View options,” not purchase-oriented primary CTAs.
6. Put the tested partnership route after main support, with hub context passed into the enquiry flow if supported.

### Merge/remove/review
1. Remove “Step 1/2/3,” progress/completion framing, “Need More Help?” generic promises, and repeated “Learn more/Explore” labels where a specific action is available.
2. Review every legal, medical, coverage, entitlement, price, popularity, and outcome claim; add region/source/review dates or relocate to reviewed detail pages.
3. Review `HubStartHereVideo`, `HubProgressChecklist`, `HubSupporterBadges`, and automatic podcast shelf for duplication/empty output. Hide empty sections and avoid adding another Start Here block.
4. Verify `/technology/smart-home` before publication and run representative journeys for first-time self-help, school AT, funding, local support, print/save, and return-to-hub behavior.

## Source/test evidence reviewed

- `shared/hubArchitecture.ts` technology record (three tasks; four related IDs; editorial-review-needed status).
- `client/src/pages/Technology.tsx` (landing sections, links, claims, artwork, product/affiliate blocks, duplicate CTAs).
- `client/src/components/PageLayout.tsx` (breadcrumb, artwork, automatic task pathways, podcast shelf, crisis link).
- `client/src/components/HubTaskPathways.tsx` (numbered steps, Start Here video/checklist/supporter badges, related-hub rendering).
- `client/src/pages/technology/*.tsx`, `client/src/pages/AssistiveTechnologyNeedsGuide.tsx`, and `client/src/App.tsx` route registrations.
- `server/assistiveTechnologyNeedsGuide.test.ts`, `server/technologyProductImages.test.ts`, `server/hubStartHereVideosBrowser.test.ts`, `server/hubPartnershipPagesBrowser.test.ts`, and hub reorganization/source tests.
