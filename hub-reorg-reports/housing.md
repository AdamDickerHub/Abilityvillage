# Housing & Independent Living hub inventory

> **Scope and method:** Exactly one existing hub was inventoried locally: the published **Housing Resource Hub** at `/housing` (requested working label: **Housing & Independent Living**). Evidence was read from `client/src/App.tsx`, `client/src/pages/HousingHub.tsx`, all `client/src/pages/housing/*` subpages, `client/src/pages/HousingComparisonPlanner.tsx`, `client/src/data/communityHubs.ts`, `shared/communityHubs.ts`, `client/src/data/hubCrisisGuides.ts`, `client/src/pages/HubCrisisSupport.tsx`, and `server/educationHousingMvp.test.ts`. **No network was used and no application files, routes, tools, forms, downloads, or privacy/consent behavior were modified.**

## Structured inventory

```json
{
  "id": "housing",
  "label": "Housing & Independent Living (published registry label: Housing Resource Hub)",
  "primary_href": "/housing",
  "existing_routes": [
    "/housing",
    "/housing/section-8",
    "/housing/supported-living",
    "/housing/group-homes",
    "/housing/aging-out",
    "/housing/veterans",
    "/housing/senior",
    "/housing/modifications",
    "/housing/international",
    "/tools/housing-comparison-planner",
    "/housing/provider-checklist",
    "/housing/resource-pack",
    "/housing/crisis-support#crisis-guide (published through /:hub/crisis-support)",
    "/housing/partner-with-us"
  ],
  "published_assets": [
    "Housing landing page: explicit #housing-options, #housing-funding, #waitlist-planning, and #housing-rights sections; situation-guide cards; funding, state-agency, fair-housing, crisis, and action-plan content",
    "Housing Comparison Planner: private browser-local comparison of two or three options; print and clear-local-draft controls",
    "Eight Housing guides: Section 8 & HUD, Supported Living, Group Homes, Aging Out, Veterans Housing, Senior Housing, Home Modifications, and International Housing",
    "Housing Provider Checklist: compare up to three providers across 26 questions; browser-local save, print, comparison print, and share controls",
    "Housing Resource Pack: printable/save-as-PDF rights, programs, contacts, and action checklist",
    "Housing Crisis Support & Safety Plan: housing-specific safety guidance plus private browser-local, clearable, printable plan"
  ],
  "proposed_shortcuts": [
    {
      "label": "Compare living options",
      "target": "/tools/housing-comparison-planner",
      "status": "published",
      "reason": "Direct registered, hub-linked planning tool. It compares two or three options across setting, supports, access/fit, costs/funding questions, provider questions, and next steps; it is more actionable than a new landing-page anchor."
    },
    {
      "label": "Funding & housing waitlists",
      "target": "/housing#housing-funding",
      "status": "published",
      "reason": "Existing explicit landing-page anchor to the published Housing Funding Programs section (Section 8, HUD 811, HCBS waivers, VA grants, USDA, CDBG, and HUD-VASH). The immediately following explicit #waitlist-planning section publishes the eight waitlist strategies and the apply/update guidance. No invented content or new #topic-N anchor is needed."
    },
    {
      "label": "Plan an accessible home",
      "target": "/housing/modifications",
      "status": "published",
      "reason": "Direct registered Home Modifications guide covering entrances, bathrooms, kitchens, stair solutions, flooring, smart-home access, funding, OT assessment, CAPS contractors, universal design, and multiple bids."
    }
  ],
  "navigation_risks": [
    "Do not create a second Housing root. The shared canonical registry declares id housing, label Housing Resource Hub, and href /housing; client presentation data supplies the corresponding housing-options/access/planning description and three community-card links.",
    "The Housing Crisis Plan link (/housing/crisis-support#crisis-guide) is valid, despite not appearing as a literal /housing/* route in the route block: App.tsx registers /:hub/crisis-support before /housing, and hubCrisisGuides.ts includes the housing guide. Preserve the parameterized route, housing configuration, #crisis-guide anchor, and link together; do not classify it as broken or replace it with generic crisis content.",
    "Living-options material deliberately overlaps across landing-page #housing-options, /housing/supported-living, /housing/group-homes, /housing/senior, and /tools/housing-comparison-planner. These are complementary overview, situation-guide, and private worksheet destinations—not redundant content to delete or collapse.",
    "Funding/waitlist material deliberately spans /housing#housing-funding, /housing#waitlist-planning, /housing/section-8, /housing/supported-living, /funding/states, and /funding/waivers. Retain each role rather than treating the repeated HCBS/Section 8 references as duplicate pages. The requested funding-and-waitlists shortcut must retain its combined label so a user does not infer that a funding program guarantees an open list or placement.",
    "Preserve the two veteran-housing paths as distinct cross-hub routes: /housing/veterans is the Housing hub guide; /veterans/housing is the Veterans hub page. They overlap in subject matter but serve different navigation contexts and should not be silently redirected or merged.",
    "The Provider Checklist's Share action serializes the entered three-provider data—including names, location, notes, and answers—into a cmp URL parameter. Keep the working share feature, but do not surface it as a generic public shortcut or obscure that a copied link can carry entered content.",
    "No wrong internal Housing link was found after accounting for the parameterized crisis route. The generic landing-page heading IDs generated by HubHeroTableOfContents should not be treated as new permanent shortcut contracts; use the explicit existing IDs above or direct registered routes."
  ],
  "preservation_actions": [
    "Keep /housing as the canonical primary path and retain the shared registry record (housing, Housing Resource Hub, /housing) and the client community-card links to /housing/group-homes, /housing/section-8, and /housing/modifications.",
    "Preserve all eight direct Housing situation guides, /housing/partner-with-us, /housing/resource-pack, /housing/provider-checklist, /tools/housing-comparison-planner, and the valid housing crisis path. No guide, tool, form, printable asset, or download is proposed for deletion.",
    "Preserve the explicit published landing anchors #housing-options, #housing-funding, #waitlist-planning, and #housing-rights and their existing content. The requested shortcuts reuse /tools/housing-comparison-planner, /housing#housing-funding, and /housing/modifications; no new anchor or route is required.",
    "Preserve the Housing Comparison Planner's browser-only storage key av-housing-comparison-planner:v1, private-by-design message, warning not to enter addresses/full names/IDs, non-determinative disclaimer, two-to-three-option limit, clear-local-draft control, and print behavior. The MVP test explicitly protects this local, printable, informational contract.",
    "Preserve the Provider Checklist's three-provider workflow, 26 questions across six categories, browser-local persistence key av-housing-checklist-v1, compare/print/print-comparison controls, and working share behavior. Any future privacy presentation must retain the feature and clearly handle its URL-encoded shared data rather than removing it.",
    "Preserve the Resource Pack's Print / Save as PDF control, the published rights/program/action-checklist content, and its return route to /housing; it is a printable summary and not a replacement for detailed guides.",
    "Preserve the Housing Crisis Support & Safety Plan's housing-specific eviction/lockout/unsafe-home/abuse-relocation guidance, emergency framing, 211/HUD/domestic-violence/988 support routes, browser-local key av-hub-crisis-plan:housing:v1, sensitive-information warning, clear action, and print behavior.",
    "Preserve fair-housing complaint, state DD agency, HUD/Medicaid/VA/USDA/CDBG, crisis phone, and related-hub links as published support routes. They are informational/referral pathways and must not be represented as eligibility, waitlist-placement, availability, legal, or housing-placement guarantees."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/housing.md"
}
```

## Evidence and destination rationale

| Area | Local evidence | Inventory conclusion |
|---|---|---|
| Canonical identity | `shared/communityHubs.ts:18` defines `{ id: "housing", label: "Housing Resource Hub", href: "/housing" }`; `client/src/data/communityHubs.ts:24` gives the same hub its housing-options/access/planning description and links. | The requested label describes the existing **Housing Resource Hub**. `/housing` is the one canonical hub root. |
| Direct routes | `client/src/App.tsx:599-607,616,683,690` registers the hub, planner, eight subpages, resource pack, and provider checklist; `App.tsx:363` registers the partner page. | The compact list in the structured inventory contains published routes, not proposed pages. |
| Compare living options | `HousingHub.tsx:188-190` links the hub directly to the comparison planner. `HousingComparisonPlanner.tsx:15-22,44-52` provides comparison fields for setting, support, access/fit, cost/funding questions, provider questions, and next steps. | **Compare living options → `/tools/housing-comparison-planner`** is a direct, purpose-fit existing tool; no landing anchor is preferable. |
| Funding and waitlists | `HousingHub.tsx:333-354` publishes the explicit `#housing-funding` section; `HousingHub.tsx:393-418` immediately follows with explicit `#waitlist-planning`; `HousingHub.tsx:136-140` already recognizes funding and waitlists as separate published pathways. | **Funding & housing waitlists → `/housing#housing-funding`** uses existing landing content. It deliberately lands on the funding section before the published waitlist planning immediately below it; it does not invent a combined guide or claim program availability. |
| Accessible home | `HousingHub.tsx:125,179-180` exposes Home Modifications; `HousingModifications.tsx:30-116` supplies the direct guide’s modifications, funding, and contractor/planning sections. | **Plan an accessible home → `/housing/modifications`** is a direct published route, not an anchor candidate. |
| Private planner safeguards | `HousingComparisonPlanner.tsx:25-37,44-52` uses `useLocalDraft`, warns against sensitive identifiers, supports local clear and print, and states it does not predict availability, eligibility, cost, placement, or legal outcomes. `server/educationHousingMvp.test.ts:17-32` verifies the privacy, print, disclaimer, and hub-link strings. | Preserve this tool and its privacy/consent boundary; it must not become a public data-collection or placement recommendation form. |
| Provider comparison safeguards | `HousingProviderChecklist.tsx:108-175,202-241,394-403` persists locally, compares up to three providers, supports printing, and has a URL-sharing control. | Preserve the useful form and print/share flows. Its URL serialization is a navigation/privacy risk to explain, not a reason to delete the working tool. |
| Printable assets | `HousingResourcePack.tsx:27-32` exposes Print / Save as PDF and `HousingHub.tsx:529-537` links the pack from the landing page. | Preserve the printable pack and link; neither is an unpublished asset. |
| Housing safety route | `App.tsx:544` registers `/:hub/crisis-support`; `hubCrisisGuides.ts:105-115` configures the Housing guide; `HubCrisisSupport.tsx:15-28,43-61` implements the anchor, browser-local worksheet, sensitive-data warning, clearing, and printing. | `/housing/crisis-support#crisis-guide` is a published dynamic destination with an actual housing guide. The literal-route-only audit finding is not a broken-link finding. |

## Published content retained outside the three shortcut targets

- **Landing-page options and rights:** six option summaries (independent, supported, group, family care, assisted/memory care, accessible/modified home); fair-housing rights and HUD complaint route; state DD agency guidance; action steps; crisis phone information; and related Funding, Veterans, Foster Care, Caregivers, Self-Advocates, and Advocates pathways.
- **Eight situation guides:** Section 8/HUD, supported living, group homes, foster-care aging out, veterans, senior housing, home modifications, and international housing. Their shared Housing navigation is deliberate and must remain intact.
- **Cross-hub complements:** `/funding`, `/funding/states`, `/funding/waivers`, `/self-advocates/housing`, `/advocates/housing`, and `/veterans/housing` are relevant support destinations but do not replace the Housing hub’s canonical guides.

## Shortcut outcome

All three requested labels have **genuine published destinations**. Therefore none is marked `unpublished`, and no new content, route, or `#topic-N` anchor is proposed.
