# Care Travel Planning hub inventory

**Inventory scope:** exactly one existing Ability Village hub at **`/medical-tourism`**. The requested shortcut-facing label is **Care Travel Planning**; the canonical published registry label is **Medical Tourism Resource Hub** and is preserved below.  
**Method:** local source review only; **no network used**.  
**Change record:** no application source, routes, tests, shared data, forms, tools, guides, downloads, or privacy/consent behavior was modified. This report is the requested output.

## Structured inventory

```json
{
  "id": "medical-tourism",
  "label": "Care Travel Planning",
  "primary_href": "/medical-tourism",
  "existing_routes": [
    "/medical-tourism; /medical-tourism/partner-with-us",
    "/medical-tourism/crisis-support#crisis-guide; /medical-tourism/crisis-situations (shared crisis-support compatibility alias)",
    "/tools/appointment-preparation",
    "/directory?q=specialist; local launcher default: /directory?q=specialty+care+travel+disability+support&region=usa",
    "/dentistry; /technology/mobility; /advocates"
  ],
  "published_assets": [
    "Care Travel Planning landing content at /medical-tourism: non-emergency boundary; reasons to consider care travel; U.S. versus international planning; five-step path; provider, records, cost/coverage, access, and follow-up questions; accessibility booking guidance; and travel-health references.",
    "Automatic hub topic navigation over the landing page's published h2 content. Current runtime anchors are title-derived #hub-... values; there is no explicit published #topic-2 or #topic-3 anchor contract yet.",
    "Appointment Preparation Worksheet at /tools/appointment-preparation: private browser-local, printable visit planner for goals, questions, access needs, records, and follow-up, with Clear device control.",
    "Medical Tourism crisis support and safety plan at /medical-tourism/crisis-support#crisis-guide: hub-specific warning signs and scenarios, phone/support routes, a browser-local printable plan, and Clear this device control.",
    "Client-only local-support directory launcher and direct cross-hub discovery links to specialty-provider search, Dentistry, mobility/equipment support, and advocacy guidance.",
    "Print Guide, Share, and Save Guide controls on the landing page; optional general-product collection with its sponsored/affiliate disclosure; and the review-first partner page at /medical-tourism/partner-with-us."
  ],
  "proposed_shortcuts": [
    {
      "label": "Decide whether care travel fits",
      "target": "/medical-tourism",
      "status": "published-existing-route",
      "reason": "The existing landing page is the direct purpose-fit destination: its first substantive sections explain when specialty travel can make sense, distinguish U.S. and international planning, and state that travel requires access, records, cost, and aftercare planning. No new guide or route is needed."
    },
    {
      "label": "Verify care, costs & accessibility",
      "target": "/medical-tourism#topic-2",
      "status": "proposed-stable-anchor-on-published-content",
      "reason": "No narrower published route covers clinician/facility verification, coverage, total cost, and access together. The landing page already has sufficient published material in steps 2–4 and the Provider and facility, Cost and coverage, and Access and travel support checklists. Add only a stable #topic-2 anchor around those existing blocks; do not create content, replace the Appointment Preparation Worksheet, or use a directory search as a verification substitute."
    },
    {
      "label": "Plan aftercare & the return home",
      "target": "/medical-tourism#topic-3",
      "status": "proposed-stable-anchor-on-published-content",
      "reason": "There is no dedicated aftercare subpage, but the landing page explicitly publishes step 5, Protect continuity after the trip, records-transfer questions, local follow-up questions, and return-home accessibility planning. Add only a stable #topic-3 anchor around that existing continuity/aftercare material; do not invent an aftercare guide, form, or download."
    }
  ],
  "navigation_risks": [
    "Canonical naming is split: the shared registry, menus, SEO, crisis data, and tests call the hub Medical Tourism Resource Hub, while the requested shortcut-facing label is Care Travel Planning. Preserve the canonical id and /medical-tourism route; do not create an unregistered /care-travel-planning route or silently relabel only one navigation surface. If Care Travel Planning is displayed, pair it with the established scope (specialty care travel within the U.S. or internationally).",
    "The generic /:hub/crisis-situations route renders the same HubCrisisSupport component as /:hub/crisis-support. For this hub, /medical-tourism/crisis-situations is a compatibility alias, not a distinct crisis guide; preserve it and present /medical-tourism/crisis-support#crisis-guide as the canonical urgent destination.",
    "The landing page's directory links and client-only local launcher are discovery aids, not verified clinician/facility credentialing, availability, insurance, accessibility, or care-quality referrals. Retain the links and their no-guarantee language; do not label them Verify care or treat search results as endorsements.",
    "The optional product cards are general Amazon searches with a sponsored relationship disclosure, not medical-travel recommendations. Preserve the disclosure and the landing-page sequencing that places them after the planning path; do not remove the working collection or imply that a purchase verifies care or accessibility.",
    "The current automatic landing-page table of contents creates runtime title-derived #hub-... ids, but #topic-2 and #topic-3 are not currently explicit stable routes. Do not publish either proposed shortcut until the corresponding static anchors are implemented and regression-tested against the already published content.",
    "A stale test risk exists: server/medicalTourismBrowser.test.ts waits for a heading named Medical Tourism & Specialty Care Travel, while that string is currently only the PrintShareBar title in MedicalTourism.tsx; the page h1 is Medical Tourism Resource Hub. Reconcile the assertion with the published heading during future test maintenance without changing the hub's scope or destinations."
  ],
  "preservation_actions": [
    "Keep the shared canonical registry record unchanged for this inventory: id medical-tourism, label Medical Tourism Resource Hub, href /medical-tourism; preserve its unique place in the 16-hub Community registry and the client card's Plan Care Travel, Crisis Support, and Find Professionals links.",
    "Keep /medical-tourism, /medical-tourism/partner-with-us, /medical-tourism/crisis-support#crisis-guide, and the /medical-tourism/crisis-situations compatibility alias. Retain all landing-page cross-links, inbound hub links, SEO/breadcrumb identity, automatic topic navigation, and tested desktop/mobile public access.",
    "Preserve all existing planning material: emergency boundary; U.S./international distinction; five-step path; clinician/facility, records, cost/coverage, and accessibility questions; continuity-after-trip guidance; reliability/reference links; and the non-provider-recommendation, non-medical/legal/insurance-advice limits.",
    "Preserve the Appointment Preparation Worksheet as a companion tool, including browser-only storage, sensitive-information warning, automatic local save, Print, and Clear device behavior. It must not be deleted or converted into a server-submitted medical-travel form.",
    "Preserve the hub crisis guide's emergency-first boundary, local emergency direction, Medical Tourism-specific cancellation/travel-disruption/post-care scenarios, print flow, browser-local storage key, sensitive-data warning, and Clear this device behavior. Do not expose a private crisis-plan entry as public hub data or remove the support routes.",
    "Keep HubLocalDiscovery client-only and preserve its statement that it collects no profile data or search history; retain the directory's published-coverage/no-recommendation limitation and every existing discovery cross-link.",
    "Retain Print Guide, Share, and Save Guide behavior; the optional product collection and its sponsored disclosure; and the partner page's review-first, no-endorsement, privacy, safety, records, access, and accountability boundaries. Do not delete any working guide, tool, print/share control, external reference, or partner pathway during shortcut reorganization.",
    "If implemented, #topic-2 and #topic-3 must be additive static anchors attached to the currently published landing-page content, with regression coverage; they are not new routes, aliases, guides, downloads, or forms."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/medical-tourism.md"
}
```

## Evidence and route rationale

| Area | Local source | Finding |
|---|---|---|
| Canonical identity and duplicate navigation surfaces | `shared/communityHubs.ts:8-29`; `client/src/data/communityHubs.ts:18-45`; `client/src/components/Header.tsx:539-575,757,793` | The shared registry is the source of truth and registers `medical-tourism` as **Medical Tourism Resource Hub** at `/medical-tourism`. The Community card calls its work “Plan specialty-care travel safely” and exposes Plan Care Travel, Crisis Support, and Find Professionals. The header deliberately exposes the same canonical hub in Resources and community/mobile navigation; these are discovery duplicates, not duplicate hubs or routes. |
| Routing and aliases | `client/src/App.tsx:368,513,544-545,612,651` | The root, partner page, appointment tool, generic crisis-support route, generic crisis-situations route, and linked mobility route are all registered. `/:hub/crisis-situations` and `/:hub/crisis-support` map to the same component; no separate Medical Tourism subpage exists. |
| Decision shortcut | `client/src/pages/MedicalTourism.tsx:14-29,85-145` | The root already explains care-travel fit through six common needs, U.S./international distinctions, and a five-step planning path. **Decide whether care travel fits → `/medical-tourism`** therefore uses an existing direct route. |
| Verification shortcut | `client/src/pages/MedicalTourism.tsx:23-28,31-52,133-165,167-181` | Published content directly covers verifying clinician/facility credentials, experience, accreditation, access and emergency protocols; full estimate and coverage; and booking/access support. It lacks a discrete verification route, so a future **`#topic-2`** may target this existing material only. |
| Return-home shortcut | `client/src/pages/MedicalTourism.tsx:28,39-41,121-130,149-165` | Step 5 requires records, medication/therapy/complication planning, and home follow-up; the checklist asks who owns follow-up after return. It has no distinct route, so a future **`#topic-3`** may target this published continuity content only. |
| Topic-anchor status | `client/src/pages/MedicalTourism.tsx:78,85-189`; `client/src/components/HubHeroTableOfContents.tsx:52-82` | The landing page requests automatic topic navigation. The component adds generated `#hub-...` ids to h2 elements at runtime, but neither requested numbered topic anchor is an explicit existing contract. The proposed anchors are additive navigation hooks, not invented subject matter. |
| Private planning tool | `client/src/components/AppointmentPreparationCta.tsx:13-18`; `client/src/pages/tools/AppointmentPreparation.tsx:10-24`; `client/src/hooks/useLocalDraft.ts:9-45` | The hub links the purpose-fit worksheet. Entries stay in the browser, the tool warns against sensitive identifiers and provider submission, and print/clear behavior is intentional. It supports visit preparation but does not replace the hub's cost/coverage verification content. |
| Crisis path and privacy | `client/src/data/hubCrisisGuides.ts:157-168`; `client/src/pages/HubCrisisSupport.tsx:12-61`; `server/communityCrisisGuidesBrowser.test.ts:28-34,48-49` | The Medical Tourism guide is published with direct emergency framing, three travel-specific scenarios, `#crisis-guide`, records/medication/offline-plan guidance, and a private printable browser-local plan. Tests protect both the deep link and a scenario anchor. |
| Existing tests and public behavior | `server/medicalTourismBrowser.test.ts:4-49`; `server/publicHubUsabilitySmokeBrowser.test.ts:4-49`; `server/hubPartnershipPagesBrowser.test.ts:6-63` | Tests cover public root loading, inbound discovery links, selected cross-hub links, desktop/mobile rendering, and the partner-page entry. Preserve the routes and public/no-sign-in behavior while correcting only the stale heading assertion if test maintenance is in scope. |
| Scope and commercial/access boundaries | `medical-tourism-source-notes.md:3-17`; `client/src/components/HubProductCollection.tsx:3-25`; `client/src/components/HubLocalDiscovery.tsx:18-19,30-48,92` | Local source notes prohibit provider recommendation/ranking and require local emergency response. Product links disclose sponsorship; local discovery is client-only and not a recommendation or availability guarantee. |

## Alias, overlap, and wrong-link register

| URL or surface | Status | Preserve or correction rationale |
|---|---|---|
| `/medical-tourism` | **Canonical hub** | Shared registry, header/resources navigation, SEO, community card, and public-hub tests all depend on this canonical route. Do not replace it with a new root for Care Travel Planning. |
| `/medical-tourism/crisis-support#crisis-guide` | **Canonical urgent path** | Explicit landing-page link, published anchor, and browser-test contract. It provides safety support—not a replacement for routine care-travel planning. |
| `/medical-tourism/crisis-situations` | **Compatibility alias** | The generic route selects the same Medical Tourism crisis guide. Keep it for inbound links but do not duplicate it as an independent guide in shortcut navigation. |
| `/tools/appointment-preparation` | **Distinct private companion tool** | It is directly linked from the hub and covers visit preparation, access needs, records, and follow-up. Keep it rather than collapsing it into landing content; it is not a full cost/coverage-verification destination. |
| `/directory?q=specialist` and the local launcher | **Discovery, not verification** | Keep both working searches, but labels must not imply credential verification, availability, endorsement, insurance coverage, or accessibility confirmation. |
| Header Community and Resources entries for `/medical-tourism` | **Intentional navigation duplication** | The same canonical hub appears in multiple discovery contexts. Preserve rather than treating them as competing routes. |
| Product collection | **Distinct optional resource surface** | Retain its general-resource positioning and sponsored disclosure; do not turn it into a care recommendation or delete it during reorganization. |
| `#hub-...` auto anchors vs. proposed `#topic-2`/`#topic-3` | **Related, not aliases** | Existing h2-generated anchors remain valid in-page navigation behavior. Add numbered stable anchors only after implementation/testing; do not claim the requested numbered URLs are live now. |

## No-invention decision

- **One requested shortcut has a purpose-fit direct published route:** **Decide whether care travel fits → `/medical-tourism`**.
- **Two requested shortcut labels have no narrower genuine page, but do have sufficient substantive landing-page content:** propose only **`/medical-tourism#topic-2`** and **`/medical-tourism#topic-3`** as additive stable anchors around the identified existing blocks.
- **No shortcut is marked unpublished.** No new care-travel guide, subpage, tool, form, download, provider list, or route is proposed.
