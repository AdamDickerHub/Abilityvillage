# Men’s Health hub reorganization inventory

**Scope:** existing public hub only; source review performed locally with no network access and no application-file changes.

## Structured inventory

```yaml
id: "mens-health"
label: "Men’s Health Resource Hub"
primary_href: "/mens-health"
existing_routes:
  - "/mens-health (canonical landing)"
  - "/health/mens → /mens-health (legacy alias; redirect)"
  - "/mens-health/crisis-support#crisis-guide (published via /:hub/crisis-support)"
  - "/mens-health/crisis-situations (published generic alias via /:hub/crisis-situations)"
  - "/mens-health/partner-with-us"
  - "/tools/appointment-preparation"
  - "/directory?type=Professional"
  - "/conditions/chronic-pain, /conditions/diabetes, /conditions/anxiety-disorders"
  - "/guides/community-health-centers, /benefits/appeal-readiness, /caregivers"
published_assets:
  - "Men’s Health landing page: accessible preventive care; mental wellbeing, connection, and substance-use support; work, relationships, and life transitions; health-visit questions; condition cards; official-source links; print/share controls."
  - "Appointment Preparation Worksheet (/tools/appointment-preparation): browser-local auto-save, print, clear-device controls, and sensitive-information warning."
  - "Men’s Health Crisis Support & Safety Plan (/mens-health/crisis-support#crisis-guide): emergency boundary, warning signs, response steps, support routes, scenario guidance, browser-local printable/clearable plan."
  - "Filtered professional discovery (/directory?type=Professional), Community Health Centers guide, Benefits & Appeal Planning, and Caregivers Resource Hub."
  - "Three condition destinations: Chronic Pain, Diabetes, and Anxiety Disorders."
  - "Men’s Health partnership-information page (/mens-health/partner-with-us); it links to Contact and tells contributors not to send private client, patient, student, or participant records."
proposed_shortcuts:
  - label: "Prepare for accessible care"
    target: "/tools/appointment-preparation"
    status: "published"
    reason: "Direct existing tool is the closest verified destination: it captures goals, questions, access/communication needs, records, medications, and follow-up, and the Men’s landing page already presents this CTA for a healthcare visit."
  - label: "Mental wellbeing & connection"
    target: "/mens-health#topic-mental-wellbeing-connection"
    status: "proposed-anchor"
    reason: "No dedicated non-crisis Men’s mental-wellbeing/connection route exists. The landing page has sufficient published material—peer connection, therapy, medication questions, recovery support, directory discovery, and 988 boundary—to support a stable landing-page anchor. Add this explicit anchor to the existing focus section; do not substitute the crisis page or the non-Men-specific Support Groups page."
  - label: "Life stages & health questions"
    target: "/mens-health#topic-life-stages-health-questions"
    status: "proposed-anchor"
    reason: "No dedicated Men’s life-stages route exists. The landing page already publishes the genuine destination content: work, relationships, sexual health, fertility, caregiving, pain, mental wellbeing, and transitions in work, Veteran life, caregiving, and independent living. Add this explicit anchor to that existing focus section rather than implying that a broader or youth-specific guide serves all Men’s life stages."
navigation_risks:
  - "The landing page has no authored topic IDs. Its automatic table-of-contents script derives heading IDs at runtime (for example, hub-mental-wellbeing-connection-and-substance-use-support); those generated identifiers are not the requested stable #topic-* anchors and can change with heading copy or order."
  - "The generic routes make both /mens-health/crisis-support and /mens-health/crisis-situations render the same Men’s crisis guide. Preserve both working URLs for bookmarks/legacy traffic, but expose crisis-support as the single canonical editorial destination to avoid duplicate navigation and potential duplicate indexing."
  - "/health/mens is a working redirect alias to the canonical landing page. Preserve it; do not relabel it as a separate hub or point new navigation to it."
  - "The Men’s crisis-guide resource array contains the same 211 destination twice (one literal Find local help: 211 item plus community211). Preserve access to 211, but present it once when the crisis-resource cards are next revised."
  - "Do not use /mens-health/crisis-support as the Mental wellbeing & connection shortcut: the route is an urgent safety/crisis plan and would collapse ordinary connection or care-navigation needs into a crisis pathway."
  - "Do not use /support-groups as a Men’s mental-wellbeing shortcut: it is a broad disability group directory, not a Men’s mental-health/connection pathway."
  - "Do not use /guides/puberty-support as the all-ages Men’s life-stages shortcut: it is a published young-person puberty/body-changes guide, not a general Men’s life-stage health destination."
preservation_actions:
  - "Keep /mens-health as the canonical registry, header, Resources, and related-resource destination; the shared community registry fixes both ID mens-health and label Men’s Health Resource Hub."
  - "Keep /health/mens, /mens-health/crisis-support, and /mens-health/crisis-situations reachable; retain crisis-support as the preferred visible route and retain its #crisis-guide deep link."
  - "Keep the Appointment Preparation Worksheet and its CTA. Preserve browser-local storage, no-submit/no-provider-contact boundary, sensitive-information warning, print styling, automatic save, and Clear device action."
  - "Keep the crisis guide and its browser-local plan, emergency/988 boundaries, print action, clear-device action, scenario guidance, 211 and SAMHSA links, and accessible after-visit/support language."
  - "Keep all working landing-page condition, directory, Community Health Centers, Benefits & Appeal Planning, Caregivers, official-source, product-collection, print/share, and partnership-information links. Do not delete or replace them to create the three shortcuts."
  - "Keep /mens-health/partner-with-us and its privacy safeguard against submitting private client, patient, student, or participant records; it is a public information/review page, not a care shortcut or an intake form."
  - "If the two proposed topic anchors are implemented, attach them only to the already-published relevant focus sections; do not create unsupported Men’s Health subpages, downloads, forms, or medical claims."
report_path: "/home/ubuntu/abilityhub/hub-reorg-reports/mens-health.md"
```

## Evidence trail

| Finding | Local source evidence |
|---|---|
| Canonical identity and path | `shared/communityHubs.ts` lines 7–29 defines `{ id: "mens-health", label: "Men’s Health Resource Hub", href: "/mens-health" }`; `client/src/data/communityHubs.ts` line 31 supplies its community card and existing links. |
| Route coverage and aliases | `client/src/App.tsx` lines 369, 511–513, and 544–545 register the partner page, `/health/mens` redirect, canonical landing, appointment tool, and generic crisis routes. |
| Landing content supports both proposed anchors | `client/src/pages/HealthHubs.tsx` lines 27–51 contains the Men’s description and its three focus areas: accessible preventive care, mental wellbeing/connection/substance-use support, and work/relationships/life transitions. Lines 127–139 add health-visit questions, crisis CTA, conditions, tool CTA, and continuation links. |
| Direct accessible-care tool and privacy behavior | `client/src/components/AppointmentPreparationCta.tsx` lines 13–17 points to `/tools/appointment-preparation`; `client/src/pages/tools/AppointmentPreparation.tsx` lines 10–23 provides browser-local saving, print, clear-device, and sensitive-data disclosure. `server/appointmentPreparation.test.ts` lines 14–35 verifies the canonical route, sitemap inclusion, privacy language, print behavior, and CTA. |
| Crisis route is published and safely scoped | `client/src/data/hubCrisisGuides.ts` lines 170–180 contains Men’s warning signs, response steps, scenarios, 988, 211, and SAMHSA. `client/src/pages/HubCrisisSupport.tsx` lines 12–61 renders the guide and local printable safety plan. `server/healthHubsBrowser.test.ts` lines 4–24 checks the Men’s landing, the `#crisis-guide` route, 988, warning signs, and print control on a phone viewport. |
| Stable-anchor risk | `client/src/components/HubHeroTableOfContents.tsx` lines 53–67 derives IDs from `h2` text at runtime rather than using authored topic IDs. |
| Published partnership page and data safeguard | `client/src/App.tsx` line 369 and `server/hubPartnershipPagesBrowser.test.ts` lines 6–43 cover the public route. `client/src/pages/HubPartnerWithUs.tsx` lines 136–176 says to share public information and not private client/patient/student/participant records. |
| Indexed public assets | `server/sitemap.ts` lines 42–105 includes community registry hub pages and `/tools/appointment-preparation`; condition slugs include chronic pain, diabetes, and anxiety disorders at lines 15–40. |

## Interpretation boundaries

- **No Men’s-only mental-wellbeing or life-stage subpage exists** in the route table. The two `proposed-anchor` targets are recommendations for explicit stable anchors on material that is already published; they are **not current active fragment IDs**.
- The landing page’s runtime TOC may create a heading-derived fragment today, but it does not satisfy the requested stable `#topic-*` convention.
- No Men’s-specific download or intake form was found. The two existing interactive planning assets are browser-local worksheets; their privacy, consent/safety boundaries, print, and clear behavior should remain unchanged.
