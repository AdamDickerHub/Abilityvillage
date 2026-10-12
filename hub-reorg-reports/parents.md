# Hub reorganization inventory — Parents & Families

**Scope:** one existing public hub only. Source reviewed locally; no application files changed.

## Structured record

```json
{
  "id": "parents",
  "label": "Parents & Families",
  "primary_href": "/parents",
  "existing_routes": [
    "/parents",
    "/parents/newly-diagnosed",
    "/parents/school-rights",
    "/parents/therapy",
    "/parents/financial",
    "/parents/emotional",
    "/parents/siblings",
    "/parents/single-parents",
    "/parents/international",
    "/parents/resource-pack",
    "/parents/top-50-goals",
    "/parents/stories",
    "/parents/crisis-support",
    "/parents/crisis-situations",
    "/parents/partner-with-us"
  ],
  "published_assets": [
    "Landing content and stable in-page topics: #parents-guides, #family-plan, #early-steps, #school-rights, #financial-help, #parent-support",
    "Eight Parent deep-dive guides: Newly Diagnosed; School & IEP Rights; Therapy; Financial Resources; Emotional Support; Sibling Support; Single Parents; International Resources",
    "Parents Resource Pack (/parents/resource-pack): printable via Print / Save as PDF",
    "Top 50 Family Goals (/parents/top-50-goals): 50 prompts across 11 categories; printable; choices and notes remain in the browser",
    "Caregiver Breathing Room Plan (/tools/caregiver-respite-planner): printable, browser-local private plan linked from this landing page",
    "Parent local discovery: published directory launcher for pediatric disability support, with country/state/province/city refinements",
    "Parents & Families Crisis Support & Safety Plan (/parents/crisis-support#crisis-guide), including the printable emergency quick reference",
    "Family & Self-Advocate Stories (/parents/stories): reviewed-before-publication submission form with explicit publication consent and identity choices",
    "Related published guides/tools linked by the hub: /guides/getting-started, /guides/puberty-support, /iep-prep, /resources/parent-library, /conditions, /directory"
  ],
  "proposed_shortcuts": [
    {
      "label": "New diagnosis or changing needs",
      "target": "/guides/getting-started",
      "status": "published",
      "reason": "This is the canonical published guide for a new diagnosis, a new concern, or a major change in support needs. It provides first steps and links to the existing Parent newly-diagnosed guide, directory, benefits guide, and Parent Resource Library."
    },
    {
      "label": "School support & family planning",
      "target": "/parents/top-50-goals",
      "status": "published",
      "reason": "The existing private Top 50 Family Goals tool includes Education & learning goals (evaluation request, IEP/504 preparation, school progress, accommodations) and Long-term planning goals, so one genuine Parent-hub destination covers both parts of this label."
    },
    {
      "label": "Parent support near me",
      "target": "/directory?q=pediatric+disability+support&region=usa",
      "status": "published",
      "reason": "This is the Parents landing page local-discovery launcher’s default generated destination. Its published UI lets a visitor change country and optionally add state/province or city; it does not claim availability or infer unpublished listing details."
    }
  ],
  "navigation_risks": [
    "The six condition cards on /parents use non-existent Conditions-index fragments: /conditions#autism, #adhd, #down-syndrome, #cerebral-palsy, #intellectual-disability, and #sensory-processing. The Conditions index only creates section IDs for broad categories, while condition detail pages use /conditions/:slug. These links can leave visitors at the wrong place; do not treat them as valid topic anchors.",
    "The Single Parents page links its Planning Ahead card to /plan-ahead, but App.tsx explicitly registers /planning-ahead and only redirects /after-parent-dies to it. /plan-ahead has no explicit route or redirect (only the CMS catch-all remains), so it is an unverified and potentially misleading route. Use /planning-ahead for future new links while preserving any legacy/CMS behavior until verified.",
    "The shared footer labels /education/504-plan as the 504 Plan Guide, while the explicit published route is /education/504. This affects Parent visitors seeking school support and should be corrected only as a link-target repair, not by removing the guide.",
    "The Resource Library marks the Parents Resource Pack as downloadable, but the pack page exposes Print / Save as PDF rather than a direct file-download endpoint. Preserve the printable pack; describe it as printable/save-as-PDF unless a verified download is supplied.",
    "Names are intentionally overlapping: the canonical shared registry/navigation label is Parents Resource Hub, the crisis guide and requested label use Parents & Families, and the page heading is Parents Resource Hub. Preserve these display aliases against the same canonical href /parents rather than creating a duplicate hub.",
    "Role/topic overlap is expected, not duplicate content to delete: Parent School & IEP Rights overlaps Education routes, Parent Financial Resources overlaps Funding, and the Parent hub links the caregiver planner. Keep the Parent-oriented entry points and cross-hub tools."
  ],
  "preservation_actions": [
    "Keep /parents as the canonical hub route and retain Parents Resource Hub as the registry, header, footer, and sidebar label; allow Parents & Families as the visitor-facing alias for the same route.",
    "Keep every routed Parent guide, the printable Parents Resource Pack, the Top 50 Family Goals tool, Parent Stories, the Puberty Support Guide link, local discovery, and the Parents crisis plan. Do not delete or replace a working guide/tool with a new shortcut.",
    "Preserve privacy behavior: Top 50 Family Goals saves choices only in the browser and warns against sensitive data; Caregiver Breathing Room Plan stays browser-local and printable; local discovery collects no profile/search history; Stories stay private until administrator review and require explicit publication consent.",
    "Preserve route aliases: /top-50-goals → /parents/top-50-goals; /start-here → /guides/getting-started; /after-parent-dies → /planning-ahead; /condition/:slug → /conditions/:slug; and /parents/crisis-situations remains an alternate hub-crisis route alongside /parents/crisis-support.",
    "Use the three direct published shortcut targets above. Do not add a new #topic-N anchor: each requested label already has a genuine route, and an invented landing-page anchor would be less specific or would bypass the published local-search controls.",
    "If repairing navigation, replace only the invalid condition fragments with verified condition-detail routes (for example, /conditions/autism-spectrum-disorder and /conditions/sensory-processing-disorder), repair /plan-ahead to /planning-ahead after CMS/analytics review, and repair the shared footer 504 target to /education/504."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/parents.md"
}
```

## Evidence notes

| Evidence | Finding |
|---|---|
| `shared/communityHubs.ts` | The single-source registry declares `id: "parents"`, canonical label **Parents Resource Hub**, and canonical href `/parents`. |
| `client/src/App.tsx` | Explicitly routes the landing page, all eleven Parents subpages, and generic `/:hub/crisis-support` / `/:hub/crisis-situations`; it also supplies the relevant direct routes used above. |
| `client/src/pages/Parents.tsx` | Publishes the eight guide cards, the six stable landing anchors, local discovery, the caregiver planner link, the printable resource-pack link, Top 50 goals link, and parent-support directory paths. |
| `client/src/components/StartWithSituation.tsx` and `pages/OriginalSiteMigrationGuides.tsx` | The existing phrase **“A new diagnosis or changing needs”** already maps to `/guides/getting-started`; that guide expressly covers a new diagnosis, new concern, or major change in support needs. |
| `shared/familyGoals.ts` and `pages/parents/TopFiftyGoals.tsx` | The tool is exactly 50 goals across 11 categories and contains both school and long-term planning pathways; its draft stays on the device and can be printed. |
| `components/HubLocalDiscovery.tsx` | With the Parents props, the default launcher serializes to `/directory?q=pediatric+disability+support&region=usa`; optional geographic narrowing is intentionally visitor-controlled. |
| `data/hubCrisisGuides.ts` and `communityCrisisGuidesBrowser.test.ts` | Parents & Families has a hub-specific safety plan at `/parents/crisis-support`, with a persisted local next step and printable quick-reference plan. |
| `pages/parents/Stories.tsx` and `server/version1Migration.test.ts` | Story submissions require publication consent and remain private until administrator approval; identity options and removal request behavior are published safeguards. |
| `server/caregiverFosterPlanning.test.ts`, `server/version1Migration.test.ts`, and `server/communityHubResourceNaming.test.ts` | Tests explicitly protect the caregiver-planner link/local storage/printing, the 50-goal inventory, the Parent Stories route/moderation language, and the canonical hub registry name/path. |

**No #topic-N shortcut is proposed.** The landing page has sufficient anchored material, but all three requested shortcuts have more precise existing destinations.
