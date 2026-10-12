# Caregivers hub inventory

**Inventory scope:** exactly one existing hub: **Caregivers Resource Hub** (`/caregivers`).  
**Method:** source-only review of the local repository; **no network access used**.  
**Change record:** no application source, tests, routes, data, forms, or tools were modified. This report is the only requested output.

## Structured inventory

```json
{
  "id": "caregivers",
  "label": "Caregivers Resource Hub",
  "primary_href": "/caregivers",
  "existing_routes": [
    "/caregivers",
    "/caregivers/family",
    "/caregivers/professional",
    "/caregivers/burnout",
    "/caregivers/respite",
    "/caregivers/legal-financial",
    "/caregivers/paid-programs",
    "/caregivers/end-of-life",
    "/caregivers/international",
    "/caregivers/resource-pack",
    "/caregivers/benefits-guide",
    "/caregivers/partner-with-us",
    "/tools/appointment-preparation",
    "/tools/care-information-sheet",
    "/tools/care-team-question-builder",
    "/tools/medication-change-tracker",
    "/tools/caregiver-respite-planner",
    "/caregivers/plan/sharing",
    "/caregivers/plan/shared/:token"
  ],
  "published_assets": [
    "Hub landing page with eight deep-dive guides, start guide, quick actions, local directory discovery, crisis contacts, organizations, and financial-assistance content",
    "Family Caregiver Guide with a first-two-weeks action plan",
    "Respite Care Guide",
    "Paid Caregiver Programs guide",
    "Caregiver Benefits Guide",
    "Caregivers Resource Pack (print / save as PDF)",
    "Private browser-local Caregiver Breathing Room / Respite Planner (printable)",
    "Private printable/downloadable Care Information Sheet",
    "Private printable/downloadable Care-Team Question Builder",
    "Signed-in private Medication-Change Tracker",
    "Private starting-plan save and expiring/revocable read-only sharing flow"
  ],
  "proposed_shortcuts": [
    {
      "label": "New to caregiving",
      "target": "/caregivers/family",
      "status": "published",
      "reason": "Direct published Family Caregiver Guide; its first-two-weeks action plan covers care snapshots, care-team coordination, benefits, respite backup, and legal/financial next steps."
    },
    {
      "label": "Respite & backup care",
      "target": "/caregivers/respite",
      "status": "published",
      "reason": "Direct published Respite Care Guide covering planned, emergency, in-home, and out-of-home respite plus funding; preserve the companion private backup/respite planner at /tools/caregiver-respite-planner."
    },
    {
      "label": "Caregiver pay & benefits",
      "target": "/caregivers/benefits-guide",
      "status": "published",
      "reason": "Direct published guide that combines FMLA, Medicaid self-direction pay, respite funding, tax benefits, VA caregiver support, and national caregiver support programs."
    }
  ],
  "navigation_risks": [
    "Do not create an alternate Caregivers root: the shared canonical registry defines id caregivers, label Caregivers Resource Hub, and href /caregivers; the client presentation data and tests require one unique public hub route.",
    "Benefits/paying content intentionally overlaps across /caregivers/paid-programs, /caregivers/legal-financial, /caregivers/benefits-guide, and /caregivers/resource-pack. Keep all four; distinguish their labels and roles rather than treating them as duplicates: paid-program eligibility overview, legal/financial planning, detailed benefits guide, and printable summary.",
    "Respite content intentionally spans /caregivers/respite, /tools/caregiver-respite-planner, the landing-page #respite-care section, and the Family Guide backup-plan step. Keep each: information guide, private planning tool, landing-page overview, and action pathway are complementary.",
    "Potentially misleading source typo: /caregivers/respite and /caregivers/resource-pack display plain-text 'archrrespite.org', while the landing page, Family Guide, Benefits Guide, and Resource Pack contact link use 'archrespite.org'. Treat the extra 'r' text as a correction candidate; it is not a new internal route.",
    "Do not surface /caregivers/plan/shared/:token as a normal navigation destination or shortcut. It is a parameterized, temporary read-only private-share route and is expressly not publicly indexed, searchable, or linked.",
    "The landing-page deep-dive cards and the shared community-hub menu already expose Family Caregiver Guide, Respite Care, and Getting Paid. New shortcut labels should reuse their selected direct destinations rather than create aliases or competing pages."
  ],
  "preservation_actions": [
    "Preserve the CaregiverStartGuide at /caregivers#start-here: its plain-language uncertainty choices, safety/crisis framing, browser-local default state, optional signed-in private save, and existing recommendation routes.",
    "Preserve the CaregiverQuickActions links to appointment preparation, care-information sheet, respite planner, question builder, medication tracker, and secure plan sharing.",
    "Preserve the Respite Planner's browser-local storage key, clear action, print action, non-diagnostic/eligibility disclaimer, and emergency framing.",
    "Preserve the Care Information Sheet and Care-Team Question Builder as browser-generated, private, printable, and downloadable artifacts; do not remove their privacy reminders or exports.",
    "Preserve signed-in owner scoping for saved starting plans and medication changes. Preserve plan-share token hashing, 1–30-day expiry bounds, limited shared fields, revocation, and non-indexing behavior.",
    "Preserve the printable Caregivers Resource Pack and its print/save-as-PDF action; it is a summary, not a replacement for the detailed guides.",
    "Preserve Family Guide action scripts, preparation prompts, crisis/unsafe-situation guidance, the published ARCH/Caregiver Action Network/Family Caregiver Alliance resources, and its no-medical/legal/eligibility-determination framing.",
    "Preserve all nine direct Caregivers guide/resource routes and the existing /caregivers/partner-with-us route; no deletion or consolidation is proposed.",
    "Keep directory, funding, education, conditions, crisis-support, and veteran-caregiver cross-links as existing supporting pathways; do not replace them with invented hub content."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/caregivers.md"
}
```

## Evidence and route rationale

| Area | Evidence from local source | Inventory conclusion |
|---|---|---|
| Canonical hub identity | `shared/communityHubs.ts:12-29` registers `{ id: "caregivers", label: "Caregivers Resource Hub", href: "/caregivers" }`; `client/src/data/communityHubs.ts:20` supplies its Caregivers presentation and three menu links. | `/caregivers` is the canonical root. There is no root alias to add. |
| Public hub and guide routes | `client/src/App.tsx:359,379,573-581,695` declares the partner page, root, eight subguides, resource pack, and benefits guide. | The compact Caregivers route set above is directly registered, not proposed. |
| New-caregiver destination | `client/src/pages/caregivers/CaregiversFamily.tsx:20-27,63-70` publishes the actionable first-two-weeks plan, including benefits and respite backup. The start guide's default path also sends general/new visitors to `/caregivers/family` (`CaregiverStartGuide.tsx:24`). | **New to caregiving → `/caregivers/family`** uses a direct, purpose-fit page; no anchor is needed. |
| Respite and backup destination | `CaregiversRespite.tsx:30-112` publishes respite definitions, emergency/planned options, funding, and provider preparation. `CaregiverQuickActions.tsx:7` publishes a distinct backup-help action to `/tools/caregiver-respite-planner`. | **Respite & backup care → `/caregivers/respite`** is the primary information destination; the planner remains an important companion tool, not a duplicate. |
| Caregiver pay and benefits destination | `CaregiverBenefitsGuide.tsx:19-134,222-269` publishes detailed FMLA, self-direction pay, respite funding, tax, VA, and national-program sections. `CaregiversPaidPrograms.tsx:30-100` is a narrower paid-program guide. | **Caregiver pay & benefits → `/caregivers/benefits-guide`** is the most complete direct route. Keep `/caregivers/paid-programs` for its specific self-direction/VA/state-program role. |
| Landing-page anchors | `Caregivers.tsx:339-348` lists `#start-here`, `#caregiver-practical`, `#caregiver-guides`, `#respite-care`, `#caregiver-support`, `#caregiver-financial`, `#caregiver-wellbeing`, and `#caregiver-crisis`; the matching content is published on the landing page. | These are stable, published in-page anchors, but none is needed for the three requested shortcuts because purpose-fit direct routes exist. |
| Published print/download tools | `CaregiversResourcePack.tsx:37-43` prints/saves; `CaregiverRespitePlanner.tsx:31-45,59-76` keeps entries browser-local and printable; `CareInformationSheet.tsx:14-25` creates a browser download and print; `CareTeamQuestionBuilder.tsx:10-14` downloads and prints. | Working guides, printable assets, browser-local tools, and downloads must remain. |
| Private data, sharing, and consent boundary | `CaregiverStartGuide.tsx:50-60` says answers remain in-browser unless the visitor elects a private save. `server/routers/caregiverToolkit.ts:31-112` scopes records by owner, hashes tokens, limits share expiry to 1–30 days, and excludes revoked/expired links. `CaregiverPlanSharing.tsx:21-22` limits the share to selected plan data and exposes revocation. | Preserve all private-by-default, account-scoped, limited-share, expiry, revocation, and non-indexing behavior. Do not turn private tools or shared links into public hub navigation. |
| Tests protecting behavior | `server/caregiverStartGuide.test.ts`, `server/caregiverFosterPlanning.test.ts`, `server/caregiverToolkit.test.ts`, `server/caregiverFamilyActions.test.ts`, and `server/directoryNavigationCaregivers.test.ts` assert routes, privacy, print/downloads, planning language, and direct support sources. | Reorganization must retain the behavior these tests document; no removal is proposed. |

## Published landing-page support that remains in scope

The landing page also publishes the following established support paths, which should remain intact even though they are not the three shortcut targets:

- **Guide cards:** Family, Professional, Burnout & Self-Care, Respite, Legal & Financial, Paid Programs, End of Life, and International.
- **In-page content:** six respite modalities; caregiver support organizations; six financial-program cards; wellbeing guidance; crisis telephone links; directory searches for respite, support groups, mental health, and financial assistance.
- **Cross-hub/direct routes:** `/funding`, `/tools/funding-pathway-finder`, `/education`, `/education/evaluations-assessments`, `/conditions`, `/directory`, `/crisis-support`, `/technology/mobility`, and veteran-specific caregiver support where relevant.
- **Forms/planning controls:** the optional signed-in starting-plan save; the private medication form; private time-limited sharing; care information, care-team questions, and respite planning tools.

## No unpublished shortcut outcome

All three requested labels have genuine, purpose-fit published direct routes. Therefore **none** is marked `unpublished`, and no new landing-page content or fabricated destination is proposed.
