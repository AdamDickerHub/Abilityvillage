# Education & School Support — sitewide information-architecture audit

- **Hub:** Education & School Support (`education`)
- **Canonical route:** [`/education`](/education)
- **Audit basis:** `shared/hubArchitecture.ts`, `client/src/pages/EducationHub.tsx`, shared hub components, route registrations, public linked destinations, and existing source tests. No application code was changed.

## Existing sections and working destinations

| Current area | Evidence and destinations | Assessment |
|---|---|---|
| Hero / introduction | H1 “Every Child Deserves the Right Education”; description covers early intervention through college/vocational training. `HubHeroTableOfContents` is present. | Concise enough, but no `Home > Hubs > Education & School Support` breadcrumb and no explicit approved hero artwork. It uses a GraduationCap icon only. The `education-planning-desk_03479c96.png` poster exists for the optional video, and approved Education supporter artwork is registered in `hubMagazineVisuals.ts`, but neither is the hero artwork. |
| Primary task choices | Hero row: “My child is struggling at school,” “Prepare for a school meeting” → `/iep-prep`, “School Safety Plan” → `/education/school-safety-emergency-guide`. Shared `HubTaskPathways` follows with the architecture’s three topics: `/education/evaluations-assessments`, `/education#topic-2` (stripped to `/education` by component), and `/education/school-options-guide`. | Six competing choices before/around content, not one set of exactly three. The shared cards are visibly labeled `Step 1/2/3` and the optional progress checklist repeats them as “steps,” contrary to the brief’s independent-choice requirement. The second architecture action intentionally loses its `#topic-2` destination and returns to the same hub route, a navigation loop/weak action. |
| School-support long-form start | `#school-support-start` has a US-labeled four-step guide, written evaluation request, IEP/504 links, IDEA Prior Written Notice, Parent Center link, safety/personal-care guidance, and state-variation disclaimer. | Valuable, safety-aware content; too much landing-page detail. Move the full “my child is struggling” guide into a focused guide without changing its existing anchor/route pathway, leaving a short summary and direct action on the hub. Existing test `server/educationSchoolSupport.test.ts` verifies this content and caveats. |
| Duplicate Start Here / pathway blocks | `HubTaskPathways` injects Education Start Here video/transcript, progress checklist, supporter badges and related hubs. EducationHub separately renders `#start-here` “Choose an existing education pathway” with five cards, plus the hero three-choice row and the long-form start guide. | Clear duplication of Start Here/task navigation and a completion tracker for non-sequential browsing. Retain one three-choice task block; make video optional below it or hide it if it adds no distinct value; remove/merge the five-card pathway block and generic progress checklist. |
| Tools & checklists | `EducationSchoolSupportTools` provides browser-local six-step checklist, printable PDF `/manus-storage/education-school-support-checklist_2175c572.pdf`, searchable/filterable resource finder, links to evaluation, IEP, 504, `/iep-prep`, education planning template, AAC, IDEA sources, Parent Center, and `/directory?category=Special%20Education`. Tests verify local-only storage, filters, no-match state, and PDF. | Strong working Tools & Checklists content. Keep as one clearly titled section; avoid repeating its links in the long guide, five pathway cards, related-resource grid, and footer. |
| Find Support | `HubLocalDiscovery` renders “Find education and school support near you,” defaults to US, carries country/region/city into `/directory`, and warns that coverage varies and results are not recommendations. | Working discovery route with honest coverage disclaimer. It is placed immediately after hero/secondary navigation and before task choices, so it interrupts the intended hub flow. Move after tools/topics as the single Find Support section. Country selector is useful, but most legal/process content remains US-specific and needs visible labels. |
| Explore Topics / guide library | No concise `Explore Topics` section. Instead, 11-card “Explore the existing guide library” (`SUB_PAGES`) covers early intervention, IEP, 504, college, vocational, homeschooling, international, school options, safety, medical-vs-educational disability, and school checklist. | The destinations are useful and route-registered (`/education/early-intervention`, `/education/iep`, `/education/504`, `/education/college`, `/education/vocational`, `/education/homeschooling`, `/education/international`, `/education/school-options-guide`, `/education/school-safety-emergency-guide`, `/education/school-questions-checklist`, `/guides/medical-vs-educational-disability`). Reorganize into concise topic cards, with detailed instructions only on child pages. |
| Articles / stories / media | No explicit “Articles, Stories & Media” section on EducationHub. `PeopleAlsoAsk` is an FAQ block, not a published editorial collection. Shared `PageLayout` can add `PodcastHubShelf`, but this custom page does not use it. | Hide the section unless published Education-associated records exist. Do not relabel FAQs or unverified material as articles/stories/media. |
| Magazine connection | No Education-specific “From Ability Village Magazine” block. `/magazine` is a real preview page with concept cover, planned November 2026 status, newsletter/update CTA, and all 16 hub cards; Education appears via generic directory card. | Add only an accurate generic/selected feature or preview link if an Education feature actually exists. Current page supports “planned preview,” not issue sales or confirmed Education editorial content. Do not invent an article, price, issue, or subscription. |
| People / feedback | No “People Behind This Hub” profile or Education-specific feedback route on EducationHub. Partnership profile exists at `/education/partner-with-us` in `shared/hubPartnershipProfiles.ts`, but that is a contributor/partnership pathway, not an approved leader profile. | Hide People Behind This Hub unless an approved leader and suitable feedback route are actually available. Keep partnership under Support This Hub after core support. |
| Related hubs | Shared architecture declares four? For Education it declares three: Parents, Rights & Advocacy, Self Advocacy & Adult Neurodiversity. `HubTaskPathways` renders all three. EducationHub separately renders 14 “Related Resources” cards including Funding, Technology, Playbooks, Parents, Self-Advocates college, tools, Conditions, IEP prep, analyzer, transition, school options, safety, and medical-vs-educational guide. | Keep the architecture’s three genuinely relevant related hubs (or a reviewed 3–4 set). Merge/remove the 14-card duplicate; tools/guides belong in Tools/Explore Topics, not Related Hubs. Check visitor-facing naming: architecture title is “Self Advocacy & Adult Neurodiversity,” while brief requests inclusive “Self-Advocacy & Adult Neurodiversity.” |
| Commercial/support | EducationHub places `HubProductCollection` (three Amazon searches) before guide library; CTA says “Buy Now” and affiliate disclosure is present. No Support This Hub section on the page itself. | Move below main support, guides, tools, Find Support, media, magazine, and related hubs. Replace “Buy Now” with “Browse Books”/“View Options” per brief because links open searches. Preserve disclosure. Partnership route `/education/partner-with-us` can be the explicit support/contribution action. |
| Footer/global | Shared Footer includes an Education column, but `"504 Plan Guide"` points to `/education/504-plan` while the hub uses `/education/504`; verify/fix destination without changing public route. Footer also has duplicated broad sitemap/promotional content and placeholder social links (`#`). | Outside this hub’s core implementation but affects sitewide IA and Education discoverability. |

## Current template fit

- **A Breadcrumb + introduction + artwork: Partial/Fail.** Intro exists; breadcrumb is absent; only an icon is used in the custom hero. Approved Education supporter artwork and video poster are available in data, but no approved hero artwork is rendered.
- **B Exactly three independent useful choices: Fail.** Hero three choices, five pathway cards, and shared three task cards coexist. Shared cards say “Step,” include a progress tracker, and the second action returns to `/education`.
- **C Explore Topics: Partial.** Eleven guide cards exist, but the heading is “Explore the existing guide library,” not concise topic grouping; the long guide and duplicate resource grids repeat destinations.
- **D Tools & Checklists: Pass with consolidation.** Checklist, printable, finder, filters, local privacy statement, and tested routes are substantive and working.
- **E Find Support: Pass with placement/label review.** Directory launcher carries location and coverage caveats; move it after main content and keep it as the one support-search block.
- **F Articles, Stories & Media: Gap.** No verified hub-specific editorial/media shelf is present; hide rather than invent.
- **G Magazine: Partial.** Accurate generic preview exists at `/magazine`; no Education-specific feature is established.
- **H People/feedback: Gap.** No approved hub leader profile/feedback route found; do not render a placeholder.
- **I Related Hubs: Partial.** Shared set is three and appropriate; custom 14-item related-resource grid violates the concise 3–4 limit.
- **J Support This Hub: Review/reorganize.** Affiliate products are above core content and use misleading “Buy Now”; partnership exists but should follow core support.

## Regional and safety notes

- The `#school-support-start` block is explicitly a **United States school-support guide** and correctly says state procedures/timelines differ, does not determine eligibility/legal rights, and points to IDEA/Parent Center sources. Keep that boundary on the focused guide and do not present IDEA, IEP, 504, or the “60 days/30 days” FAQ language as worldwide.
- `HubLocalDiscovery` defaults to United States while offering Canada, UK, Australia, and other-country choices. A selected country does not localize the hub’s legal content; label child guides by country/region and explain coverage gaps.
- Preserve urgent safety content: immediate safety, health, personal-care, wandering/communication-device/feeding/mobility concerns, school emergency planning, safeguarding, and local emergency/safeguarding referral language. Do not collapse urgent safety into routine school-choice content.
- Directory copy correctly says coverage varies and listings are discovery aids, not recommendations or availability guarantees. Retain this wording and avoid hard-coded counts or implied service availability.

## No-invention gaps

1. No evidence of a published Education-specific article/story/media collection or magazine feature; keep those sections hidden until records exist.
2. No approved Education hub leader profile plus feedback route; keep People Behind This Hub hidden.
3. No approved hero artwork is wired into `EducationHub.tsx`; confirm asset approval before adding one. Existing video poster/supporter artworks are not automatically hero art.
4. Do not claim global applicability for US IDEA/IEP/504 guidance, deadlines, or rights. International guide exists, but regional scope and currency require editorial verification.
5. Do not add magazine pricing, subscription, issue contents, launch commitments, or checkout claims; `/magazine` is a preview/update journey.

## Prioritized actions

### Retain

1. Preserve `/education` and all child/public routes; retain the tested checklist, printable PDF, searchable/filterable finder, evaluation/IEP/504/meeting/safety resources, directory safety disclaimer, Parent Center and authoritative IDEA links.
2. Retain the school-safety and school-support pathways, including emergency/personal-care boundaries and US/state-variation caveats.
3. Retain the shared architecture record’s three core destinations and three related hubs after correcting labels/targets as needed.

### Reorganize

1. Add `Home > Hubs > Education & School Support`, concise intro, and an approved artwork asset only after approval is confirmed.
2. Choose one exact three-choice block, using descriptive independent labels: request support/evaluation; prepare for an IEP/504 meeting; compare school options/plan the next life stage. Remove “Step” labels and completion tracking from the landing-page choice model.
3. Order the page as: hero → three choices → concise Explore Topics → Tools & Checklists → Find Support → Articles/Stories/Media (only if populated) → Magazine (accurate preview/feature only) → Related Hubs → Support This Hub.
4. Move the detailed “My child is struggling…” material to a focused guide while preserving the current route/anchor and linking back to the hub; keep a short landing summary.
5. Put the working tools component in one Tools & Checklists section and remove repeated IEP/504/meeting links from pathway/resource grids.

### Merge/remove

1. Merge the hero three-choice row, `HubTaskPathways`, five-card `EDUCATION_PATHWAYS`, and Start Here video/progress UI into one non-sequential task entry point; retain video only as clearly optional supplemental media.
2. Replace the 14-card “Related Resources” grid with the three architecture related hubs. Move `/iep-prep`, `/iep-analyzer`, `/transition-timeline`, conditions, and school-safety links into the appropriate topic/tool sections.
3. Move affiliate books below support and change CTA wording from “Buy Now” to “Browse Books”/“View Options.”

### Review / verify

1. Verify every child route and footer route (especially `/education/504-plan` vs `/education/504`) and run representative desktop/mobile, keyboard, breadcrumb, filter, print/PDF, and return-to-hub checks.
2. Verify magazine/editorial records before rendering Articles/Stories/Media or an Education-specific magazine feature.
3. Verify artwork approval and any leader/feedback approval before rendering those sections.
4. Audit duplicated global navigation/search blocks and placeholder social links as part of the sitewide cleanup; this hub should not add another Start Here/search surface.

**Source-test evidence:** `server/educationSchoolSupport.test.ts`, `server/educationSchoolSupportTools.test.ts`, `server/hubReorganization.test.ts`, and `server/publicHubUsabilitySmokeBrowser.test.ts` cover the current school-support content, working tools, three architecture topics, public route preservation, and hub rendering. These tests validate retained behavior, not full compliance with the requested final template.
