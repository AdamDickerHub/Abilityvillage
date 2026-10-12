# Accessible History & Storytelling — Hub inventory

**Scope:** `Accessible History & Storytelling` / **canonical product label:** `History Resource Hub`  
**Primary href:** `/history`  
**Method:** source-only inventory of `/home/ubuntu/abilityhub`; no network used; no application files changed.

## Structured fields

```json
{
  "id": "history",
  "label": "History Resource Hub",
  "primary_href": "/history",
  "existing_routes": [
    "/history",
    "/history/what-was-9-11",
    "/history/what-was-9-11#grown-ups",
    "/history/what-was-9-11#learning-check",
    "/history#learning-promise",
    "/history#history-books",
    "/history/partner-with-us"
  ],
  "published_assets": [
    "History landing page: /history",
    "One child-friendly learning guide: /history/what-was-9-11 (six published guide sections, including parent/teacher guidance)",
    "Browser-local, no-score gentle knowledge check: /history/what-was-9-11#learning-check",
    "Landing-page History Books shelf: /history#history-books (three book cards, cover images, Amazon sponsored outbound links, and affiliate disclosure)",
    "Landing-page learning promise: /history#learning-promise",
    "History partnership/review information: /history/partner-with-us",
    "Two external 9/11 Memorial & Museum learning links from the guide: family conversation guidance and lesson plans"
  ],
  "proposed_shortcuts": [
    {
      "label": "Choose a learning guide",
      "target": "/history/what-was-9-11",
      "status": "published",
      "reason": "This is the only published History learning guide. The landing page calls it the first learning guide, and App.tsx registers its direct public route."
    },
    {
      "label": "Learn with a child or class",
      "target": "/history/what-was-9-11#grown-ups",
      "status": "published",
      "reason": "The existing guide has a stable published #grown-ups section for parents and teachers, with age-aware pacing and classroom/family-use guidance."
    },
    {
      "label": "Stories, activities & books",
      "target": "",
      "status": "unpublished",
      "reason": "No published destination genuinely provides a stories-and-activities-and-books collection. The landing page has a three-book shelf and the 9/11 guide has one local knowledge check, but it does not publish a story collection or an activities collection. Do not relabel /history#history-books as this broader promise."
    }
  ],
  "navigation_risks": [
    "The current History hero-label override is semantically mismatched to auto-discovered landing headings: in source order, ‘Choose a story to explore’ maps to #learning-promise, ‘Start a simple learning activity’ maps to #start-here (the 9/11 guide card), and ‘Explore history resources’ maps to #history-book-shelf (book shelf only). Admin-saved pathway order/recommendations can also alter the runtime ordering.",
    "The shared Community menu preserves three established History aliases: ‘What Was 9/11?’ → /history/what-was-9-11; ‘History Books’ → /history#history-books; and ‘Learning Together’ → /history#learning-promise. #history-books is the externally used section anchor; #history-book-shelf is a separate internal h2 ID and should not silently replace it.",
    "The landing page’s PageLayout and SEO breadcrumb use /community, but App.tsx has no explicit /community route; its final /:slug CMS catch-all may handle it only if CMS content exists. Treat the Community breadcrumb as an unverified/potentially misleading link, not as a History shortcut target.",
    "server/sitemap.ts emits /history through COMMUNITY_HUB_REGISTRY (priority 0.8) and again as a literal entry (priority 0.7), creating a duplicate sitemap URL. This is a crawler/canonicalization risk, separate from shortcut work.",
    "The ‘More ways to make sense of the past’ cards are explicitly marked ‘Coming next’; do not route a shortcut to them or represent People & places, Ideas & inventions, or Rights & civic life as published guides."
  ],
  "preservation_actions": [
    "Keep /history as the canonical hub route, its shared-registry id/label, its Resources-page card, and its Header Community-menu entry; community-hub tests assert this canonical architecture.",
    "Keep the working What Was 9/11? guide, all six section anchors, non-graphic and non-discriminatory framing, parent/teacher guidance, both 9/11 Memorial & Museum links, and the back-to-hub link.",
    "Keep the gentle knowledge check browser-local and no-score. It uses React component state only; do not add child-data collection, accounts, scoring, tracking, or consent changes as part of a navigation reorganization.",
    "Keep the three History Books cards, cover-image references, sponsored Amazon outbound links, and affiliate/general-advice disclosure. Preserve the public /history#history-books alias even though the visible h2 also has #history-book-shelf.",
    "Keep /history#learning-promise and its ‘Learning Together’ shared-menu alias; it is published landing content, though it is not a substitute for a child/class activity collection.",
    "Keep /history/partner-with-us and its review-first, source/accessibility, child-safety, privacy/permissions, safeguarding, urgent-boundary, and contact-routing behavior. It is a maintained public partnership path, not a learning-guide shortcut.",
    "Do not remove the duplicate sitemap entry or change the /community breadcrumb in this shortcut scope. Audit each separately with their relevant tests/CMS routing before any follow-up change."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/history.md"
}
```

## Evidence

| Evidence area | Source findings |
|---|---|
| Canonical hub | `shared/communityHubs.ts` registers `{ id: "history", label: "History Resource Hub", href: "/history" }`. `client/src/data/communityHubs.ts` supplies the public description and the three Header-menu links. |
| Public routing | `client/src/App.tsx` registers `/history`, `/history/what-was-9-11`, and `/history/partner-with-us`. `server/sitemap.ts` includes the hub and guide. |
| Published learning content | `HistoryHub.tsx` calls the 9/11 page “The first learning guide.” `History911.tsx` publishes facts, helpers, changes, remembrance, parent/teacher guidance, learn-more links, and the local knowledge check. |
| Stable anchors | Landing: `#learning-promise`, `#start-here`, `#history-books`, `#history-book-shelf`, `#coming-next`. Guide: `#what-happened`, `#helpers`, `#what-changed`, `#remembering`, `#grown-ups`, `#learn-more`; the knowledge-check section supplies `#learning-check`. |
| Books versus broader resource claim | The landing shelf has exactly three recommended books. It is sufficient for the existing **History Books** anchor, but not evidence of a published stories/activity library. |
| Current hero behavior | `PageLayout` automatically supplies `HubHeroTableOfContents` for a top-level community hub. The component takes the first three discovered headings, applies History-specific labels, and can use persisted editor ordering/recommendations. It should not be used to imply content that is not published. |
| Tests run | `npx vitest run server/historyHub.test.ts server/historyKnowledgeCheck.test.ts --reporter=verbose` passed: **2 files, 6 tests**. |

## Shortcut decision

Use direct published destinations for the first two labels. Leave **Stories, activities & books** visibly **unpublished** until a real collection exists; a book-shelf anchor alone would be a misleading substitute. This preserves the current working guide, local interaction, published book links, partner pathway, and child-safety/privacy posture.
