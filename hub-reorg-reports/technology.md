# Hub reorganization inventory — Assistive Technology & Communication

**Scope:** source-only inventory of the existing `/technology` hub. No network access and no application files were modified.

## Structured record

```json
{
  "id": "technology",
  "label": "Assistive Technology & Communication",
  "primary_href": "/technology",
  "existing_routes": [
    "/technology",
    "/technology/aac",
    "/technology/hearing",
    "/technology/vision",
    "/technology/mobility",
    "/technology/apps",
    "/technology/schools",
    "/technology/funding",
    "/tools/assistive-technology-needs-guide",
    "/technology/resource-pack",
    "/directory?category=assistive-technology",
    "/technology/partner-with-us"
  ],
  "published_assets": [
    "Functional-needs guide — private browser-local draft, clear control, and print workflow (/tools/assistive-technology-needs-guide)",
    "AAC communication guide — app and dedicated speech-generating-device lists (/technology/aac)",
    "Hearing, vision, mobility/daily-living, apps/software, school-AT, and AT-funding guides (/technology/{hearing,vision,mobility,apps,schools,funding})",
    "Landing-page category cards, four curated device-category collections, and nine everyday-access product cards (/technology; #everyday-access-tools)",
    "Printable Assistive Technology Resource Pack with action checklist (/technology/resource-pack)",
    "Local assistive-technology evaluation/services discovery launcher and dedicated AT-specialist directory CTA (/technology; /directory?category=assistive-technology)",
    "Technology partnership information (/technology/partner-with-us)"
  ],
  "proposed_shortcuts": [
    {
      "label": "Find tools for an everyday task",
      "target": "/tools/assistive-technology-needs-guide",
      "status": "published",
      "reason": "Dedicated, linked functional-needs guide starts with the task to make easier; it organizes up to three goals into existing guides and qualified-team questions without selecting or prescribing a device."
    },
    {
      "label": "Try, compare & choose supports",
      "target": "/technology#everyday-access-tools",
      "status": "published-anchor",
      "reason": "The landing page already publishes the explicit, stable everyday-access-tools anchor with nine everyday product examples and guidance to compare compatibility, accessibility features, return policies, and professional guidance. Keep the non-prescriptive framing; this is exploration, not a device recommendation."
    },
    {
      "label": "Funding & specialist help",
      "target": "",
      "status": "unpublished",
      "reason": "No one existing destination genuinely combines the two promises. Funding is published at /technology/funding; specialist discovery is separately published through the landing-page local launcher and /directory?category=assistive-technology. Do not collapse them into a misleading single shortcut or invent a combined page."
    }
  ],
  "navigation_risks": [
    "Broken internal link repeated in TechApps, TechFunding, and TechSchools navigation: /technology/smart-home has no App.tsx route. The working smart-home content is part of /technology/mobility; retain the content while repairing this target rather than deleting navigation.",
    "Speech Tracker pages link to /technology#aac, but Technology.tsx has no explicit aac element ID. This hash is a potentially misleading alias; preserve a communication/AAC route, preferably the working /technology/aac route, before retiring the old hash reference.",
    "The landing-page functional card titled ‘See or hear information’ describes both vision and hearing yet links only to /technology/vision. The shared Community card labelled ‘Hearing & Vision’ similarly links only to /technology/hearing. Preserve both guide routes and make the singular destination explicit if either label is retained.",
    "The landing-page ‘Learn, work, or fund technology’ card promises school AT, apps, specialist pathways, and funding guides but links only to /technology/schools. Do not treat that single route as the full multi-topic destination.",
    "The requested inventory label is an alias, not the current canonical shared-data label. The registry and naming test canonically use ‘Assistive Technology Resource Hub’ at /technology; preserve that label/path for shared navigation and sitemap parity.",
    "Summary lists intentionally overlap with the specialist subpages and the printable resource pack. They are discovery/print variants, not candidates for deletion. The landing page also repeats the resource-pack CTA in two locations intentionally.",
    "There is no published combined ‘funding plus specialist help’ page. The two working destinations must remain separately reachable until an actual combined, reviewed destination is published."
  ],
  "preservation_actions": [
    "Keep /technology as the canonical hub root and preserve every routed subpage, the functional-needs guide, printable resource pack, directory CTA, and partnership route listed above.",
    "Preserve the Functional Needs Guide’s local-only storage key, privacy notice, clear-local-draft control, print behavior, three-goal limit, and non-prescriptive/non-guarantee language. Its test explicitly protects these behaviors.",
    "Preserve the Resource Pack’s printable action checklist and Print / Save as PDF behavior; no standalone downloadable file was found in the inspected source, so do not claim or replace it with an invented download.",
    "Preserve landing-page product/category cards, managed representative-image alt context and lazy loading, affiliate disclosures, and sponsored-link rel values. These are covered by technologyProductImages.test.ts.",
    "Preserve the separate AAC, hearing, vision, mobility/daily-living, apps, schools, and funding guides; keep their cross-links to the existing funding guide and their qualified-professional, trial, safety, fit, and funding caveats.",
    "Preserve the canonical shared registry record technology → ‘Assistive Technology Resource Hub’ → /technology and the existing resource-pack backlinks from Resources and Parent Resource Library.",
    "Keep funding and specialist discovery as distinct, honest paths until a real combined service exists; do not redirect either to a generic contact form or imply recommendation, availability, eligibility, or funding approval."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/technology.md"
}
```

## Evidence and route interpretation

| Evidence | Source finding | Reorganization implication |
|---|---|---|
| Canonical community metadata | `shared/communityHubs.ts` lines 8–29 defines `technology`, **Assistive Technology Resource Hub**, `/technology`; `server/communityHubResourceNaming.test.ts` lines 8–33 locks the same label/path. | Treat **Assistive Technology & Communication** as this inventory’s requested alias, while retaining the canonical shared label and path. |
| Router | `client/src/App.tsx` lines 386, 622, 646–652, 682 and 367 route the root, guide, seven topic pages, resource pack, and partnership page. | All listed routes are published internal destinations. `/technology/smart-home` is absent. |
| Everyday-task path | `Technology.tsx` lines 217–233 links the functional-needs guide; `AssistiveTechnologyNeedsGuide.tsx` lines 52–95 starts with a task, retains drafts locally, offers print/clear, and says it does not select/prescribe/guarantee funding. | Use the direct functional-needs-guide route for the first requested label. Do not replace it with a product grid. |
| Comparison content | `Technology.tsx` lines 381–420 supplies the explicit `everyday-access-tools` ID, nine product cards, comparison guidance, disclosure, and non-clinical framing. | The second requested label may safely use the existing anchor; no new topic/anchor is needed. |
| Funding and specialist paths | `Technology.tsx` lines 318–347 publish funding sources and `/technology/funding`; lines 434–450 separately publish `Find AT Specialists` at `/directory?category=assistive-technology`. `HubLocalDiscovery.tsx` lines 18–48 generates another directory search for `assistive technology evaluation`. | These are two valid but distinct paths. No source page combines them, so the third requested combined label remains **unpublished**. |
| Directory target validity | `client/src/data/listings.ts` lines 26–61 includes `Assistive Technology`; `Directory.tsx` lines 725–847 normalizes URL category case and applies category filtering. | The lower-case landing CTA category value resolves to the published category; retain it. Directory results remain a discovery aid, not a recommendation or availability guarantee. |
| Printable asset | `TechResourcePack.tsx` lines 9–33 and 154–214 provide a printable pack and action checklist via `window.print()`. | Preserve it as a print/save-PDF workflow rather than calling it a file download. |
| Product/disclosure safeguards | `server/technologyProductImages.test.ts` lines 8–31 protects managed images, representative-image context, lazy loading, affiliate disclosure, sponsored rel values, and the everyday-access section. | Keep working product lists, disclosures, images, and link behavior. |
| Hub-specific safeguards | `shared/hubPartnershipProfiles.ts` lines 281–306 requires real-world fit, accessibility, privacy, compatibility, support/repair, costs, trials/loans, and qualified-professional boundaries. | Any future navigation must retain informed choice and not imply an endorsement, diagnosis, fitting, availability, or outcome. |

## Link/alias audit

| Item | Status | Evidence-based handling |
|---|---|---|
| `/technology/smart-home` | **Broken internal target** | Listed in `TECH_NAV` in `TechApps.tsx`, `TechFunding.tsx`, and `TechSchools.tsx`, but no matching `App.tsx` route exists. Keep the mobility page’s published Smart Home Technology content; repair the navigation target rather than removing it. |
| `/technology#aac` | **Nonexistent hash alias** | Referenced by Speech Tracker pages; Technology landing does not declare `id="aac"`. Preserve the AAC content at `/technology/aac`; do not make visitors rely on the unsupported hash. |
| “See or hear information” → `/technology/vision` | **Potentially misleading singular destination** | Its copy names vision **and hearing**, but only the vision guide opens. Preserve both `/technology/vision` and `/technology/hearing`; revise destination/label only when navigation work is authorized. |
| “Hearing & Vision” → `/technology/hearing` | **Potentially misleading shared-card alias** | `client/src/data/communityHubs.ts` line 29 uses the joint label with a hearing-only target. Preserve both subject guides and avoid silently dropping vision. |
| “Learn, work, or fund technology” → `/technology/schools` | **Potentially misleading broad label** | Its description promises apps, specialists, and funding in addition to school AT. Keep all named guides; do not claim the school page covers all four. |
| Resource Pack CTAs | **Intentional duplicate/backlinks** | The landing page has both an in-page and bottom CTA; Resources and Parent Resource Library also retain the same route. Preserve these entry points. |
| Landing category summaries vs. full guides | **Intentional discovery duplication** | The landing page exposes device/product summaries while dedicated pages provide fuller topic content. Preserve both layers rather than deleting working guides or cards. |

## Explicit non-removal boundary

No deletion is proposed for working guides, tools, print/save workflows, resource-pack content, product cards, local discovery, directory behavior, affiliate disclosures, privacy/local-draft controls, consent-related behavior, or the qualified-professional and non-prescriptive warnings. The inventory identifies only navigation accuracy and alias risks for a later authorized implementation.
