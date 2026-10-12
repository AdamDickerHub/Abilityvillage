# Veterans & Military Families hub inventory

> **Scope:** exactly one existing hub: **Veterans & Military Families** at `/veterans`. The canonical shared-registry label currently published in source is **Veterans Resource Hub**. This inventory was made from local source only; **no network was used**. No application source, routes, tests, guides, tools, downloads, forms, or privacy/consent behavior was changed.

## Structured inventory

```json
{
  "id": "veterans",
  "label": "Veterans & Military Families (published registry label: Veterans Resource Hub)",
  "primary_href": "/veterans",
  "existing_routes": [
    "/veterans",
    "/veterans/before-discharge, /veterans/after-discharge, /veterans/dd214, /veterans/first-va-claim, /veterans/va-healthcare, /veterans/benefits-review",
    "/veterans/state-benefits",
    "/veterans/civilian-transition, /veterans/civilian-transition/:slug",
    "/veterans/family-reintegration, /veterans/family-reintegration/:slug",
    "/veterans/everyday-support, /veterans/everyday-support/:slug",
    "/veterans/benefits, /veterans/benefits-guide, /veterans/benefits-back-pay",
    "/veterans/mental-health, /veterans/housing, /veterans/transportation, /veterans/employment, /veterans/legal, /veterans/women, /veterans/caregivers, /veterans/international",
    "/veterans/crisis-situations, /veterans/resource-pack",
    "/veterans/directory/submit, /veterans/partner-with-us",
    "/guides/medical-vs-educational-disability and /directory?type=Organization (published related pathways, not alternate Veterans roots)"
  ],
  "published_assets": [
    "Veterans landing hub: cross-library guide finder; stage-of-service transition navigator; 49-guide health, stability and advocacy pathway; 18-guide civilian-transition pathway; 21-guide family/reintegration pathway; priority actions; topic cards; Top 50 crisis list; local discovery and organization links",
    "Six direct transition/VA-start guides: Before You Leave the Military, After Discharge, DD-214, First VA Disability Claim, VA Health Care, and Benefits Veterans Often Miss",
    "Civilian-transition library with 18 online guides, source links, search/path filters, and a Download original control for each supplied DOCX",
    "Family/reintegration library with 21 Veteran or spouse/family guides, audience/path filters, immediate-help separation, source links where supplied, and a Download original control for every supplied DOCX",
    "Health, stability and advocacy library with 49 guides, including 26 Veteran/family health pairs, 10 stability guides, 9 advocacy guides, orientation/urgent guides, a survivor-first safety guide, source links, and original DOCX downloads",
    "50-State Veterans Benefits Navigator with official state-agency and documented local-service links, filters, state comparison, review date, and scope/eligibility disclaimer",
    "Top 50 Crisis Situations guide with explicit 911/988/housing actions, 50 issue anchors, print/share controls, printable emergency card, and a private browser-only crisis-plan worksheet with clear and print actions",
    "Veterans Resource Pack with print/save-as-PDF action and benefits/contact checklist",
    "Veterans Resource Directory private review-first submission flow; partner/review-standards page; supporter badge asset; and published directory-discovery links"
  ],
  "proposed_shortcuts": [
    {
      "label": "Leaving service or starting with VA",
      "target": "/veterans#topic-1",
      "status": "proposed-anchor",
      "reason": "No single existing route truthfully combines pre-separation, newly separated, DD-214, first-claim, health-enrollment, and benefits-review tasks. The landing page already publishes a substantive six-guide ‘Start with the stage you are in’ block. Add stable #topic-1 only to that existing block; do not substitute an individual guide or a generated/test-only identifier."
    },
    {
      "label": "Benefits, health & everyday needs",
      "target": "/veterans#topic-2",
      "status": "proposed-anchor",
      "reason": "No one direct route covers the whole combined label: /veterans/benefits and /veterans/benefits-review are benefits-specific, while /veterans/everyday-support is the 49-guide health, stability, advocacy, money, housing, basic-needs and VA-navigation library. The landing page has sufficient published ‘everyday life, care, money, housing, or a system problem’ content to receive a stable #topic-2 anchor. Keep the dedicated benefits routes linked within that existing pathway; do not imply the everyday library determines VA eligibility."
    },
    {
      "label": "Family life & civilian transition",
      "target": "/veterans#topic-3",
      "status": "proposed-anchor",
      "reason": "The civilian-transition and family/reintegration libraries are both genuine but separate direct routes; neither alone covers the combined label. Their adjacent, substantive landing sections publish 18 career/civilian-transition and 21 Veteran/family coming-home guides. Add stable #topic-3 to the existing combined sequence, retaining the distinct library routes, audience filters, urgent-family separation, online guides, and original downloads."
    }
  ],
  "navigation_risks": [
    "Wrong/stale internal link: Home.tsx sends the September suicide-prevention calendar entries to /veterans/crisis, but App.tsx registers no such Veterans route. The dedicated, tested Veterans crisis destination is /veterans/crisis-situations. Preserve compatibility before changing any public URL, but do not use /veterans/crisis as a shortcut target.",
    "Potentially misleading generic aliases: App.tsx has /:hub/crisis-support and /:hub/crisis-situations, but hubCrisisGuides.ts has no veterans entry. Therefore /veterans/crisis-support resolves to the generic component’s unsupported-guide state, while the specific /veterans/crisis-situations route resolves first to the dedicated Top 50 guide. Do not present the generic Veterans-looking paths as equivalent aliases.",
    "No authored stable topic anchors currently exist on /veterans. The landing sections have data-testid values, and library cards have guide-slug IDs, but neither is a durable shortcut contract for the three composite labels. If implemented, add only explicit #topic-1, #topic-2, and #topic-3 IDs to existing published sections; do not expose test IDs or generated/card IDs as new contracts.",
    "Benefits content is intentionally overlapping, not disposable duplication: /veterans/benefits, /veterans/benefits-guide, /veterans/first-va-claim, /veterans/benefits-review, /veterans/benefits-back-pay, and /veterans/resource-pack serve different roles (general information, detailed guide, claim preparation, cross-program review, child/family planning, and printable summary). Keep each and clarify labels rather than collapsing them.",
    "Family-guide title pairs are intentional Veteran versus spouse/family alternatives (for example, the same topic has separate audience-specific slugs and DOCX files). Preserve audience labels, filters, and separate routes; do not deduplicate by title alone.",
    "The Resource Pack CTA says the full hub has ‘9 comprehensive guides,’ but the live hub now also publishes six transition guides plus libraries of 18 civilian, 21 family, and 49 extended-support guides. This is a potentially misleading stale count, not grounds to remove the working pack or any library.",
    "The Medical vs. Educational Disability card is a valid cross-hub parent guide for Veteran families at /guides/medical-vs-educational-disability, not a Veterans subroute. Preserve it as a clearly labeled parent-guide cross-link rather than treating it as a Veterans benefits destination.",
    "External official-source links are deliberately source-linked and generally open in a new tab. This source-only review did not revalidate external availability or current program wording."
  ],
  "preservation_actions": [
    "Keep /veterans as the canonical hub route and retain the shared-registry tuple id veterans, published label Veterans Resource Hub, href /veterans; do not create a competing Veterans root.",
    "Preserve all direct and parameterized Veterans routes above, including all six transition guides, all three library roots, every existing dynamic guide page, the benefits variants, specialty guides, state navigator, resource pack, directory submission, and partner page. No guide, tool, download, form, or working route is proposed for deletion.",
    "Preserve every original supplied DOCX download and the paired online-guide route: 18 civilian-transition, 21 family/reintegration, and 49 extended-support guides. Retain library search, filters, pathways, audience distinctions, source links, and clear ‘original supplied guide’ language.",
    "Preserve the guide finder’s cross-library search/categories and its safety behavior: Need Help Now remains directly reachable, and urgent/safety-aware results remain separated from ordinary planning results.",
    "Preserve all 911, 988 then press 1, text 838255, Veterans Crisis Line chat, VA homelessness, survivor-first, MST/IPV, and immediate-danger wording. Keep the urgent family and extended-support pathways visually and semantically separate from ordinary planning; do not route an urgent user through a general shortcut first.",
    "Preserve the dedicated Top 50 crisis guide, its /veterans/crisis-situations#top-50-issues and #issue-1 through #issue-50 anchors, the exact shared ordering, crisis plan’s browser-only localStorage key, clear-device action, sensitive-information warning, print action, and print-only emergency reference page.",
    "Preserve the 50-state navigator’s official-state and documented-local links, filter/search/comparison controls, reviewed-date disclosure, and statement that it does not determine eligibility, amounts, wait times, or availability.",
    "Preserve the printable Resource Pack and Print/Save as PDF action. Correct any stale guide-count wording separately without deleting or minimizing its benefits, crisis, housing, contact, and checklist content.",
    "Preserve the Veterans Resource Directory review-first form: local device-only draft/clear behavior, honeypot, required accuracy/listing-permission/non-endorsement/update acknowledgments, private record before review, and its not-monitored-for-emergencies alternative. Do not make submissions public automatically.",
    "Preserve admin conversion safeguards: only approved submissions may become live listings; the exact numbered address must be confirmed against a public source before geocoding; private contact details and reviewer notes stay private; and a badge remains a participation indicator rather than endorsement, certification, or guarantee.",
    "Preserve the partner page’s review-first transparency, safety/informed-consent review areas, no-automatic-listing or endorsement language, private-submission CTA, and urgent-support boundary.",
    "If implementing the three shortcuts, add only the proposed explicit stable anchors to already published landing content. Retain current direct library routes behind/alongside those shortcut entry points rather than replacing them with anchors."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/veterans.md"
}
```

## Evidence and route rationale

| Area | Local source evidence | Inventory conclusion |
| --- | --- | --- |
| Canonical identity | `shared/communityHubs.ts:12-29` declares `{ id: "veterans", label: "Veterans Resource Hub", href: "/veterans" }`; `client/src/data/communityHubs.ts:28` adds the published Veterans presentation and three existing hub-menu links. | `/veterans` is the one canonical public root. **Veterans & Military Families** is the requested inventory name; **Veterans Resource Hub** is the current registry/navigation label to preserve unless a separate naming change is approved. |
| Router | `client/src/App.tsx:382-384, 518-545, 696-697` registers the root, directory/partner pages, specialty content, crisis guide, six transition routes, state navigator, three library roots and their parameterized guide pages, benefits guide, and Medical vs. Educational Disability guide. | The route list is source-registered. The guide-library `:slug` entries are public templates for published guide records, not proposed URLs. |
| Landing content | `client/src/pages/Veterans.tsx:102-226` publishes the finder, transition, everyday, civilian, family, and priority-action sections. Lines 228-314 add guide cards, the Top 50 cross-links, first-claim orientation, and VA-decision content; lines 391-482 add organizations, state/directory discovery, resource pack, and contact pathways. | The landing page has enough substantive, already published content for the three **proposed stable anchors**. No new topical content is needed. |
| Shortcut 1 | `Veterans.tsx:121-144` maps the six `VETERANS_TRANSITION_GUIDES`; `VeteransTransitionGuide.tsx:20-114` defines the six distinct stage routes. | No single stage guide is broad enough for **Leaving service or starting with VA**. `#topic-1` should lead the existing selector, from which every direct guide remains available. |
| Shortcut 2 | `Veterans.tsx:146-167` is the existing health/household-stability/VA-navigation block; `veteransExtendedSupportGuides.ts:180-393` defines the 49-guide library. | `#topic-2` can lead the existing everyday-support block. The individual benefits and first-claim routes remain necessary complementary destinations, not duplicates to delete. |
| Shortcut 3 | `Veterans.tsx:169-210` publishes adjacent civilian and family blocks; `veteransCivilianGuides.ts:19-164` has 18 supplied guides; `veteransFamilyReintegrationGuides.ts:28-239` has 21. | `#topic-3` can lead the existing combined sequence without fabricating a merged library or forcing family users into career content (or vice versa). |
| Original documents | `VeteransCivilianTransitionLibrary.tsx:53-57`, `VeteransFamilyReintegrationLibrary.tsx:16-33`, and `VeteransExtendedSupportLibrary.tsx:16-33` expose online reads plus `download` links. The matching individual-guide components repeat their original-document controls. | All 88 original guide downloads are published working assets and must remain. |
| Safety and crisis tool | `VeteransCrisisSituations.tsx:187-221, 224-280` publishes browser-only saved crisis planning, sensitive-data caution, clear/print actions, print reference, hotline content, Top 50 anchors, and the dedicated page. `server/veteransCrisisGuideBrowser.test.ts` asserts 50 issue cards, the route/anchors, local retention, and print behavior. | Preserve the crisis content and private-by-device planning behavior exactly; it is neither an ordinary library card nor a generic hub-crisis alias. |
| Directory consent/privacy | `VeteransDirectorySubmission.tsx:27-180` stores drafts only in localStorage, validates consent acknowledgments, uses a honeypot, submits a private review record, and displays a non-emergency boundary. `VeteransListingConversionPanel.tsx:37-60` requires approved status, public-source address confirmation, geocoding, and keeps private details private. `server/veteransDirectory.test.ts` asserts the review/consent/no-auto-publication safeguards. | Preserve private-by-default submission and admin-only publication/conversion behavior. Neither the submit route nor an approved badge is an endorsement shortcut. |
| State and partner paths | `VeteransStateBenefitsNavigator.tsx:15-150` publishes the official/local two-door navigator and comparison limits. `VeteransPartnerWithUs.tsx:25-31, 140-216` retains the review-first, safety, consent, transparency, badge, and no-endorsement framing. | Both are published assets with distinct goals and should remain linked independently of visitor-facing shortcuts. |
| Bad links/aliases | `Home.tsx:84-85` uses `/veterans/crisis`; router registrations show `/veterans/crisis-situations` but no `/veterans/crisis`. `App.tsx:544-545` supplies generic crisis patterns, while `hubCrisisGuides.ts:25-195` lacks a Veterans entry. | Treat `/veterans/crisis` as a correction/compatibility item and do not add it to navigation. Do not advertise generic `/veterans/crisis-support` or `/veterans/crisis-situations` as aliases for the dedicated guide. |

## Implementation boundary

All three requested labels have **sufficient existing landing-page content**, but each is a combined concept that crosses more than one direct, specialized route. The preservation-safe outcome is therefore an explicit **proposed stable `#topic-N` anchor** for each existing landing cluster—not an invented guide, not a generated/test ID, and not a replacement for direct routes. No label is marked `unpublished`.
