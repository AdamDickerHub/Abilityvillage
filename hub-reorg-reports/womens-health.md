# Women’s Health Resource Hub — Reorganization Inventory

**Scope:** source-only inventory of the existing `/womens-health` hub. No application files were changed and no network request was made.

## Structured inventory

```json
{
  "id": "womens-health",
  "label": "Women’s Health Resource Hub",
  "primary_href": "/womens-health",
  "existing_routes": [
    "/womens-health",
    "/health/womens → /womens-health (redirect alias)",
    "/womens-health/postpartum",
    "/womens-health/postpartum-checklist",
    "/womens-health/crisis-support#crisis-guide",
    "/womens-health/crisis-situations (same generic crisis-guide component alias)",
    "/womens-health/partner-with-us",
    "/tools/appointment-preparation",
    "/conditions/chronic-pain, /conditions/postpartum-depression, /conditions/lupus",
    "/directory?type=Professional"
  ],
  "published_assets": [
    "Women’s Health landing content: accessible preventive/reproductive care; safety, relationships and autonomy; mental wellbeing across life stages; visit questions; official-source and condition links",
    "Postpartum & New Family Support Guide at /womens-health/postpartum: urgent maternal-warning, mental-health, recovery, feeding, newborn-safety, access and family-support content",
    "Postpartum Support & Emergency Contacts Checklist at /womens-health/postpartum-checklist: private, one-page printable contacts/checklist/notes tool",
    "Women’s Health Crisis Support & Safety Plan at /womens-health/crisis-support: scenario-specific guidance and printable private browser-saved plan",
    "Appointment Preparation private planning worksheet at /tools/appointment-preparation",
    "Linked published condition guides for chronic pain, postpartum depression and lupus"
  ],
  "proposed_shortcuts": [
    {
      "label": "Accessible & reproductive care",
      "target": "/womens-health#topic-1",
      "status": "proposed-anchor",
      "reason": "The landing page already publishes a substantive “Accessible preventive and reproductive health care” topic. There is no authored stable topic anchor; add a stable #topic-1 only to that existing topic rather than creating a new page or using the client-generated #hub-* ID."
    },
    {
      "label": "Pregnancy, postpartum & loss support",
      "target": "/womens-health/postpartum",
      "status": "partial-published—do-not-use-label-without-scope-note",
      "reason": "The direct guide is a genuine published postpartum destination and covers urgent maternal signs during pregnancy and up to a year after delivery; it also names grief/loss as a support question. Its stated scope is the days and months after birth, however, and it has no dedicated prenatal or pregnancy-loss pathway. Preserve and link the guide as “Postpartum & New Family Support”; publish dedicated pregnancy/loss content before using the requested combined label without qualification."
    },
    {
      "label": "Mental wellbeing, safety & life stages",
      "target": "/womens-health#topic-3",
      "status": "proposed-anchor",
      "reason": "The landing page has sufficient published content: the adjacent Safety, relationships and autonomy and Mental wellbeing and support across life stages topics. A stable #topic-3 may wrap/lead this existing two-topic block; no new content is required. Do not use an un-authored current #hub-* DOM ID as a durable shortcut."
    }
  ],
  "navigation_risks": [
    "The landing’s auto table of contents assigns client-side #hub-* heading IDs at runtime; focus-topic cards do not have authored, stable #topic-N IDs. Do not publish those generated IDs as permanent shortcut targets.",
    "The requested pregnancy/postpartum/loss label overstates the direct postpartum guide’s scope: pregnancy is present only in urgent-warning context and loss is only a family-support prompt, not a dedicated pathway.",
    "The public sitemap includes the canonical /womens-health hub through the shared registry but does not list the postpartum guide, checklist, or hub-specific crisis page in its static pages list, reducing independent discovery despite their published routes and metadata.",
    "Both /womens-health/crisis-support and /womens-health/crisis-situations resolve through generic hub crisis routes. They are functional aliases of the same safety-plan component; avoid presenting them as different guides.",
    "The broad fallback /:hub/crisis-support will render a “guide not found” state for unsupported hub slugs. Women’s Health is supported by shared crisis data, so links must retain the exact womens-health slug.",
    "External official-source links are intentionally source-linked, but this source-only, no-network inventory cannot revalidate their current availability or wording."
  ],
  "preservation_actions": [
    "Keep /womens-health as the canonical shared-registry route and preserve /health/womens as its redirect alias; do not replace the canonical hub with a shortcut anchor.",
    "Keep both direct postpartum routes and the bidirectional landing-guide-checklist links. Do not delete or collapse the source-linked postpartum guide, its emergency actions, PSI’s explicitly non-emergency boundary, or its clinician-first disclaimers.",
    "Keep the private checklist’s no-storage/no-upload/no-account behavior, one-page Letter print behavior, clear/reset action, and its 911, 988 and 1-833-TLC-MAMA actions.",
    "Keep the hub crisis CTA at /womens-health/crisis-support#crisis-guide, all immediate-safety routes, the private browser-saved crisis-plan warning/clear/print behavior, and the /crisis-situations alias.",
    "Keep the existing Appointment Preparation private browser tool, directory discovery link, linked condition guides, official-source links, print/share controls, and partner-with-us route.",
    "If shortcuts are implemented, add only explicit stable #topic-1 and #topic-3 anchors to the already-published landing content; preserve the existing runtime table-of-contents behavior rather than relying on it as the permanent URL contract.",
    "Retain the canonical label “Women’s Health Resource Hub” in the shared community registry and navigation; the naming test requires that exact id/label/href tuple."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/womens-health.md"
}
```

## Evidence basis

| Evidence | Finding used in the inventory |
| --- | --- |
| `shared/communityHubs.ts` lines 12–29; `server/communityHubResourceNaming.test.ts` lines 8–33 | `womens-health` is the canonical shared-registry id with label **Women’s Health Resource Hub** and href `/womens-health`; the registry test fixes that tuple. |
| `client/src/App.tsx` lines 369–370 and 511–517 | Registers the partner route, legacy `/health/womens` redirect, canonical hub, direct postpartum guide, and direct checklist route. Lines 544–545 register both generic hub crisis paths; lines 668–670 register canonical condition pages. |
| `client/src/pages/HealthHubs.tsx` lines 53–80 and 84–147 | Establishes the three landing topics, Postpartum callout, condition cards, direct crisis CTA, official-source links, related links, and Appointment Preparation CTA. The landing content is sufficient for anchor-only shortcuts 1 and 3. |
| `client/src/components/HubHeroTableOfContents.tsx` lines 52–68 | Auto-generates `#hub-*` IDs after render. Because these are not authored topic identifiers, they should not be a permanent reorganization URL contract. |
| `client/src/pages/womens/PostpartumSupport.tsx` lines 82–150; `server/womensPostpartumSupport.test.ts` | Confirms the published guide, emergency/988/maternal-hotline routes, PSI non-emergency path, recovery/feeding/safe-sleep/access/family-support content, and direct hub linkage. The guide’s own subtitle limits it to after birth, which creates the label-scope caveat. |
| `client/src/pages/womens/PostpartumSupportChecklist.tsx` lines 39–112; `server/postpartumSupportChecklist.test.ts` and browser test | Confirms the printable checklist, one-page print rules, reset/print controls, contacts and urgent options, no local/session storage, and explicit private-not-uploaded notice. |
| `client/src/pages/HubCrisisSupport.tsx` lines 12–63; `client/src/data/hubCrisisGuides.ts` lines 183–194 | Confirms the exact Women’s Health crisis data, `#crisis-guide` deep link, relationship/autonomy safety content, support routes, print plan, and browser-local plan behavior. |
| `server/sitemap.ts` lines 42–105 | Includes registry hubs, including `/womens-health`, but does not enumerate the postpartum, checklist, or hub crisis routes as static sitemap pages. |
| `client/src/components/AppointmentPreparationCta.tsx` lines 4–18; `client/src/pages/PubertySupportGuide.tsx` | Confirms existing private appointment worksheet. The puberty guide is a real life-stage resource but is a cross-hub guide and is not currently linked from Women’s Health; it is not substituted for the requested Women’s Health shortcut. |

## Interpretation notes

- **No shortcut is proposed as a new page.** The two anchor proposals are limited to substantive content already published on the landing page.
- **The postpartum guide is preserved, not rejected.** Its route is the correct direct route for postpartum support. The `partial-published` result is only a warning against labeling it as if it already provided complete prenatal and pregnancy-loss support.
- **Aliases are preservation items, not competing navigation.** `/health/womens` redirects to the canonical hub; the two generic crisis paths share one guide implementation.
