# Women’s Health & Maternal Support (`womens-health`) IA audit

**Canonical route:** [`/womens-health`](https://abilityvillage.com/womens-health)  
**Audit basis:** source review of `shared/hubArchitecture.ts`, `client/src/pages/HealthHubs.tsx`, `PageLayout`, `HubTaskPathways`, magazine/supporter data, route registrations, focused guide pages, and existing hub/postpartum/reorganization tests. No application code was changed.

## Executive assessment

**Partially fits the requested template, but currently mixes two hub systems.** The shared architecture already defines the requested three independent topics and four related hubs, while the rendered page adds another numbered three-card “focus” set. Because `PageLayout` inserts `HubTaskPathways` before the page children, visitors encounter duplicate task navigation, duplicate “start” language, a progress/completion UI, supporter artwork, and related hubs before the actual page content. The route and safety pathways are usable and should be preserved; the landing page should be reorganized around the shared template rather than adding more content.

## Existing sections and working destinations

| Current section/component | Evidence and destination | Assessment |
|---|---|---|
| Breadcrumb + hero | `HealthHubs.tsx:107–108` passes `breadcrumb={[{ label: hub.title, href }]}`; `PageLayout.tsx:97–123` renders `Home > Women’s Health Resource Hub > Women’s Health Resource Hub`, plus H1, description and crisis link. | Working, but redundant: the hub is both the linked crumb and current title. It does not match the requested concise `Home > Hubs > [Hub Name]` trail. No explicit approved artwork is passed to this hero. |
| Shared task pathways | `shared/hubArchitecture.ts:225–239` defines three useful independent choices: accessible/reproductive care (`#topic-1`), postpartum/loss (`/womens-health/postpartum`), and wellbeing/safety/life stages (`#topic-3`). `PageLayout.tsx:126–128` inserts `HubTaskPathways`. | Best source for the required three choices, but component also adds progress, Start Here video, badges, and related hubs. |
| Page “focus” cards | `HealthHubs.tsx:117–125` renders three numbered cards from `hub.focus`. | Duplicate task choice set and visually implies sequence. Should become concise Explore Topics/cards or be merged into the shared three choices; do not retain both. |
| Postpartum callout | `HealthHubs.tsx:115` renders `PostpartumHubCallout`: `/womens-health/postpartum`, `/womens-health/postpartum-checklist`, `1-833-TLC-MAMA`, PSI HelpLine, and a “Start here” list. | Working and safety-positive, but repeats Start Here and the postpartum architecture topic. Move under Explore Topics/Tools or keep one focused feature with no competing task block. |
| Visit preparation | `HealthHubs.tsx:127–128` “Prepare for a health visit” question panel; `AppointmentPreparationCta` at `:135` links the private tool, `/tools/appointment-preparation`. | Real, relevant tool; place under **Tools & Checklists**, not as an unlabelled standalone task path. |
| Crisis/safety | `HealthHubs.tsx:127–130` links `/womens-health/crisis-support#crisis-guide`; `PageLayout.tsx:92–95` also puts a generic crisis link in the hero. | Working route and appropriate separation of routine vs urgent support, but duplicate entry points. Keep prominent urgent language and route; consolidate repeated CTA copy. |
| Related condition guides | `HealthHubs.tsx:132` renders three condition links from `hub.conditions`. | Useful topic/resource content; label as Explore Topics or Guides, with region/medical disclaimer retained. |
| Books/products | `HealthHubs.tsx:134` renders `HubProductCollection` (“Books and practical resources”). | Commercial/promotional block appears before official sources and main support; move below free guidance under Support This Hub/optional resources and use browse/view-options language. |
| Official starting points | `HealthHubs.tsx:137` renders external official links with “check them directly” disclaimer. | Useful, but currently a generic health-source block rather than a clearly scoped Find Support or guide section. Keep, label region where applicable, and avoid implying all links are globally applicable. |
| Continue with Ability Village | `HealthHubs.tsx:139` renders generic directory, community hubs, benefits and advocacy links. | Generic action language; overlaps global navigation and related hubs. Replace with specific Find Support destinations, then put partnership/sponsorship after it. |
| People/feedback | `contentOwner: null` in `shared/hubArchitecture.ts:233`; no approved leader profile is supplied by the reviewed hub implementation. | Hide **People Behind This Hub** rather than inventing a person or feedback claim. Keep `/womens-health/partner-with-us` as a contribution/partnership route, not as a leader profile. |
| Magazine | `hubMagazineVisuals.ts:79–84` accurately maps the hub label and approved supporter artwork; global `/magazine` is registered and tested. | No hub-specific published article/story/media section is rendered in `HealthHubs.tsx`. Add only an accurate Magazine preview/connection to `/magazine`; do not invent a feature, issue, price, or launch claim. |
| Approved artwork | `hubMagazineVisuals.ts:81–84` contains one approved supplied supporter badge at `/manus-storage/womens-health-supporter-artwork_b8af29ea.png`. | The badge is approved by existing tests, but `HubTaskPathways` places supporter badges inside the task panel. Move it to the artwork/support area or Support This Hub after primary support, with exact alt text. |

## Current template fit

- **A — Breadcrumb/introduction/artwork:** **Partial.** H1 and concise description work; breadcrumb is duplicated and uses the page title rather than an explicit Hubs parent. The reviewed hub has approved artwork metadata, but the page hero does not visibly present it.
- **B — Exactly three independent useful choices:** **No.** Shared architecture has the correct three, but the page also exposes three numbered focus cards, the postpartum “Start here” list, the hero crisis CTA, and the global crisis CTA. Remove numbering/progress semantics and use one authoritative three-choice block.
- **C — Explore Topics:** **Partial.** Focus cards, condition guides, and postpartum content are useful, but not grouped under a concise Explore Topics heading and are mixed with task navigation.
- **D — Tools & Checklists:** **Partial.** Appointment preparation, postpartum guide/checklist, and crisis plan are working; they are scattered and repeated rather than presented as one concise tool list.
- **E — Find Support:** **Partial.** Official sources, PSI, maternal hotline, 988/911, directory/related links exist; no clear dedicated Find Support section with location/region boundaries.
- **F — Articles/Stories/Media:** **Gap.** No hub-specific published material shelf is rendered; only the generic podcast shelf can be injected by `PageLayout` for community hubs. Do not fill with invented content.
- **G — Magazine:** **Partial.** `/magazine` and accurate hub visual mapping exist, but the Women’s Health landing page lacks a clear accurate Magazine connection.
- **H — People Behind This Hub:** **Unavailable.** Owner is null; hide rather than fabricate.
- **I — Related Hubs:** **Over limit/duplicated.** Architecture lists four (`mens-health`, `dentistry`, `caregivers`, `advocates`), and `HubTaskPathways` renders them before page content; the page’s generic “Continue with Ability Village” adds another related-link group. Keep 3–4 genuine connections in one section only.
- **J — Support This Hub:** **Partial/misordered.** Supporter badge and partner route exist, but badge is embedded in task navigation and books/products appear before primary support. Move sponsorship, partnership, artwork and optional products after Find Support and Magazine.

## Regional and safety notes

- Preserve the current `/womens-health/crisis-support#crisis-guide` pathway, the generic crisis aliases/guide behavior, and the explicit separation between immediate danger/medical emergency (911), U.S. emotional crisis (988), and non-emergency postpartum support (PSI). Existing tests require the PSI non-emergency boundary and official English/Spanish contacts.
- Preserve `/womens-health/postpartum` and `/womens-health/postpartum-checklist`, including maternal warning signs, 1-833-TLC-MAMA, clinician-first disclaimers, private/no-upload checklist behavior, print/reset controls, and 911/988 escalation routes.
- The postpartum guide is a focused **after-birth/new-family** guide; do not relabel it as complete prenatal, pregnancy-loss, or universal maternal care. The architecture itself notes pregnancy-loss content remains editorial-review material.
- Clearly label U.S.-specific numbers and official sources. A location/country selection must not imply that the hub’s medical, benefits, crisis, or directory content is localized everywhere. Keep general browsing available.
- Do not turn emergency links into routine “task choices,” and do not bury urgent routes beneath promotional or affiliate content.

## No-invention gaps

1. No approved hub leader/owner profile or feedback route is available (`contentOwner: null`); hide the people section.
2. No verified Women’s Health article/story/media collection is wired into the landing page; do not invent a feature or claim publication status.
3. No evidence in the reviewed implementation of a localized professional/support directory specifically filtered for this hub; use the existing directory only with explicit search/fit/current-availability language.
4. No complete pregnancy-loss or prenatal guide is evidenced; retain the gap/editorial-review boundary instead of creating a new promise or URL.
5. No new URLs are needed for the reorganization. Preserve `/womens-health`, `/health/womens` redirect, postpartum routes, checklist, crisis route/aliases, appointment tool, and partner route.

## Prioritized actions

### Retain

1. Retain canonical `/womens-health`, shared-registry ID/name, `/health/womens` redirect, and all existing postpartum/checklist/crisis/safety routes.
2. Retain the three architecture topics and their working destinations as the single task-choice set.
3. Retain source-linked postpartum content, official links, clinician/emergency disclaimers, PSI boundaries, private checklist behavior, and appointment-preparation tool.
4. Retain the approved Women’s Health supporter badge only on this hub and the accurate `/magazine` destination.

### Reorganize

1. Make the page order: `Home > Hubs > Women’s Health & Maternal Support` → concise intro + approved artwork → one unnumbered three-choice block → Explore Topics → Tools & Checklists → Find Support → Articles/Stories/Media (only if populated) → accurate Magazine preview → Related Hubs (3–4) → Support This Hub.
2. Use the shared architecture block as the only “What would help you today?” component. Remove the numbered page focus cards as a competing task set, or merge their substantive content into the three topic cards without adding choices.
3. Move postpartum guide/checklist, crisis-plan route, appointment preparation and any other working worksheets into one concise Tools & Checklists section. Keep urgent safety CTA visible but do not duplicate it in hero, task panel, and body.
4. Consolidate related links to one 3–4 item section; remove the generic “Continue with Ability Village” link cloud and replace generic “plan the next practical step” copy with specific destinations/actions.
5. Move books/products and supporter/partner CTAs after free support and Magazine. Use “Browse Books”/“View Options,” retain affiliate disclosure, and keep `/womens-health/partner-with-us` without implying sponsorship approval or response-time promises.

### Merge/review

1. Merge the two current Start Here experiences: `HubTaskPathways`’s Start Here video/progress treatment and `PostpartumHubCallout`’s Start here list. Keep only a useful, non-sequential orientation if content is actually available; remove completion trackers and editorial/development language.
2. Review the shared `PageLayout` insertion for every hub so it does not automatically add task/progress/related/promotional blocks that conflict with the page’s template. This is a shared-component fix, not a new Women’s Health URL.
3. Review hero breadcrumb semantics and add the requested Hubs parent without making the current hub name both a linked crumb and current heading.
4. Add only a verified Magazine preview link and any verified published article/story/media. If none exists, hide the empty section.
5. Run existing route/browser tests after reorganization, especially `healthHubsBrowser.test.ts`, `hubReorganization*.test.ts`, `hubMagazinePreview*.test.ts`, `womensPostpartumSupport*.test.ts`, `postpartumSupportChecklist*.test.ts`, and public hub smoke tests. Verify desktop/mobile focus order, keyboard focus, print behavior, crisis visibility, and route preservation.

## Source references

- `shared/hubArchitecture.ts:225–239` — canonical name, description, four related hubs, and three architecture topics.
- `client/src/pages/HealthHubs.tsx:107–140` — rendered hub sections, postpartum callout, focus cards, crisis, condition guides, products, official sources and generic continuation block.
- `client/src/components/PageLayout.tsx:92–128` — automatic crisis link, breadcrumb, TOC, `HubTaskPathways` insertion and podcast shelf.
- `client/src/components/HubTaskPathways.tsx:53–105` — task cards, progress checklist, Start Here video, supporter badges and related hubs.
- `client/src/data/hubMagazineVisuals.ts:79–84` — Women’s Health Magazine label and approved artwork.
- `client/src/App.tsx:377,523–526` — partner route, legacy redirect, postpartum/checklist routes and canonical hub route.
- Existing tests: `server/healthHubsBrowser.test.ts`, `server/hubReorganization.test.ts`, `server/hubReorganizationBrowser.test.ts`, `server/hubMagazinePreview.test.ts`, `server/womensPostpartumSupport.test.ts`, `server/womensPostpartumSupportBrowser.test.ts`, `server/postpartumSupportChecklist*.test.ts`, and `server/publicHubUsabilitySmokeBrowser.test.ts`.
