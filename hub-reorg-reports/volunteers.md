# Hub inventory — Volunteering & Contributing

**Scope:** existing Ability Village hub only; source review performed locally with **no network access**. Application source was not modified.

## Structured inventory

```json
{
  "id": "volunteers",
  "label": "Volunteers Resource Hub",
  "primary_href": "/volunteers",
  "existing_routes": [
    "/volunteers (canonical published landing)",
    "/volunteers#volunteer-roles (explicit published landing anchor)",
    "/volunteers#volunteer-application (explicit published landing anchor)",
    "/volunteers/partner-with-us (published partnership subpage)",
    "/directory?q=volunteer+disability (published landing CTA discovery target)",
    "/directory?q=special+olympics | buddy+program+disability | respite+care+volunteer | adaptive+sports+volunteer (published role-specific discovery targets)",
    "/:hub/crisis-support and /:hub/crisis-situations (registered generic patterns; Volunteers has no guide record, so neither is a published Volunteers destination)"
  ],
  "published_assets": [
    "Landing content: six role cards — Buddy / Companion, Sports Coach / Referee, Respite Care Provider, Tutor / Academic Support, Transportation Volunteer, Professional Skills Volunteer.",
    "How to Start Volunteering: four published steps plus Print Guide, Share, and Save Guide controls; this is an in-page guide, not a separate download route.",
    "Private volunteer application form: explicit #volunteer-application target, validation, honeypot, privacy acknowledgement, pending review, confirmation email, and private admin review workflow.",
    "Local discovery launcher and five directory pathways (generic volunteer-disability CTA plus four role-specific searches); directory copy states results vary by published coverage and are not a recommendation or availability guarantee.",
    "Six externally linked organization cards: Special Olympics, Best Buddies International, Volunteers of America, Mencap, L’Arche International, and Disability Rights Advocates (Volunteer).",
    "Three sponsored external product-search cards with the qualifying-purchase disclosure; they are general resources, not volunteer guides or required preparation.",
    "Related Resources module and canonical shared-navigation presentation: Inclusive ways to contribute locally; Find Opportunities /volunteers, Get Involved /get-involved, Events /events.",
    "Dedicated /volunteers/partner-with-us page: review-first, accessible-volunteering, supervision, safeguarding, consent, and accountability guidance."
  ],
  "proposed_shortcuts": [
    {
      "label": "Choose a role that fits",
      "target": "/volunteers#volunteer-roles",
      "status": "published",
      "reason": "The landing page has an explicit, tested #volunteer-roles section containing six role and time-commitment options. Use this existing stable anchor; do not create a new topic anchor."
    },
    {
      "label": "Find an opportunity",
      "target": "/directory?q=volunteer+disability",
      "status": "published",
      "reason": "This is the existing Find Opportunities CTA destination. It is the broadest direct discovery route; retain the landing page’s role-specific query links as complementary routes rather than replacing them."
    },
    {
      "label": "Apply & prepare safely",
      "target": "/volunteers#volunteer-application",
      "status": "published",
      "reason": "The explicit application anchor opens the private, review-first form and its required acknowledgement that no role is automatically assigned. It is the only genuine application destination; preserve its privacy and screening boundaries in the shortcut description."
    }
  ],
  "navigation_risks": [
    "PageLayout constructs /volunteers/crisis-support#crisis-guide for every top-level Community hub, but hubCrisisGuides.ts has no volunteers entry. The generic route resolves to ‘Crisis support guide not found’; do not expose it as a Volunteers shortcut or claim it is published. /volunteers/crisis-situations has the same missing-guide outcome.",
    "‘Find Opportunities’ directory queries are discovery aids, not verified open volunteer placements. Preserve the current coverage/availability disclaimer and avoid language that promises a match, opening, endorsement, or accessibility confirmation.",
    "The six ‘Organizations Seeking Volunteers’ cards leave Ability Village for externally managed opportunities. Their availability, screening, safeguarding, access, and application requirements can change; preserve their direct links and avoid implying Ability Village has verified a current opening.",
    "The Ability Village form is an interest application, not placement, role assignment, or an external organization application. ‘Apply & prepare safely’ must retain the existing private-review and no-automatic-placement qualification.",
    "The hero table of contents creates IDs dynamically from headings. Do not base a durable shortcut on a generated #hub-* heading or invent #topic-N while the landing page already supplies the explicit #volunteer-roles and #volunteer-application anchors."
  ],
  "preservation_actions": [
    "Keep /volunteers as the canonical shared-registry route and preserve its canonical label, metadata, sitemap inclusion, header/community-card path, and the shared-data links to /volunteers, /get-involved, and /events.",
    "Keep both explicit anchors exactly: #volunteer-roles is the tested GuidedStart destination; #volunteer-application is an inbound target from /get-involved and the landing CTA.",
    "Keep the full private application behavior: required privacy confirmation, honeypot, optional accessibility notes, server validation, private volunteer_applications storage, pending state, owner-review notification, admin-only review actions, rejection-note rule, decision email, and no automatic role assignment.",
    "Keep the complete published role guide, Print/Share/Save controls, local discovery launcher, generic and four role-specific directory routes, organization cards, related-resource module, and sponsored-product disclosure. Do not delete a working guide, tool/control, form, or external destination as part of shortcut work.",
    "Keep /volunteers/partner-with-us and its review-first accessibility, supervision, safeguarding, consent, reporting, and urgent-safety boundaries. It is a genuine subpage but is not a substitute for the volunteer application form.",
    "Preserve the generic crisis route patterns for router compatibility, but mark the Volunteers instances unpublished until a real Volunteers crisis-guide data record exists; do not redirect a shortcut there."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/volunteers.md"
}
```

## Evidence ledger

| Evidence | Finding | Source |
|---|---|---|
| Canonical community architecture | `volunteers` has the canonical label **Volunteers Resource Hub** and `href` `/volunteers`; public hub registry is the source of truth for navigation, metadata, and sitemap parity. | `shared/communityHubs.ts:7-31`; `client/src/data/communityHubs.ts:33-45`; `server/sitemap.ts:42-63` |
| Route registrations | App registers `/volunteers` to `VolunteersPage` and `/volunteers/partner-with-us` to `HubPartnerWithUs`. The only broad volunteer-shaped child routes are generic `/:hub/crisis-support` and `/:hub/crisis-situations`. | `client/src/App.tsx:371,381,544-545` |
| Role shortcut | The role section has the literal `id="volunteer-roles"`; the guided-start CTA already targets it; source and browser tests explicitly expect that route. | `client/src/pages/Volunteers.tsx:118,147-175`; `server/hubStartPaths.test.ts:8-22`; `server/hubStartPathsBrowser.test.ts:23-27` |
| Discovery shortcut | The landing CTA is `/directory?q=volunteer+disability`; four published cards use the narrower role queries listed above. | `client/src/pages/Volunteers.tsx:223-265` |
| Application shortcut and safeguards | The form uses `id="volunteer-application"`, displays privacy/review/no-placement terms, requires acknowledgement, and sends to `trpc.volunteers.submitApplication`. | `client/src/pages/Volunteers.tsx:50-100`; `client/src/pages/GetInvolved.tsx:14-18` |
| Server-side privacy/review workflow | Submission requires `privacyConfirmed: true`, checks the honeypot, persists private data with `status: "pending"`, gives only admins review access, requires a rejection note, and says approval does not assign a role. | `server/routers.ts:319-418`; `drizzle/schema.ts:196-227`; `server/volunteerApplications.test.ts:4-51` |
| No Volunteers crisis publication | `getHubCrisisGuide("volunteers")` cannot resolve because the published `HUB_CRISIS_GUIDES` list has no `volunteers` record; `HubCrisisSupport` consequently renders its not-found state. | `client/src/data/hubCrisisGuides.ts:25-197`; `client/src/pages/HubCrisisSupport.tsx:12-30`; `client/src/components/PageLayout.tsx:60-63` |
| Partnership subpage | The shared profile specifically covers meaningful roles, access adjustments, orientation/training, supervision, safeguarding, reporting, consent, and accountability. | `shared/hubPartnershipProfiles.ts:390-415`; `client/src/pages/HubPartnerWithUs.tsx:20-189` |

## Verification note

- `server/volunteerApplications.test.ts` passed (**5/5**), confirming the privacy/review and navigation safeguards above.
- The wider focused test batch had an unrelated pre-existing failure in `server/hubStartPaths.test.ts` for the **Foster Care** source expectation; it did not fail the Volunteering application tests. The browser start-path test could not reach its later Volunteering assertion because it timed out first on the same Foster Care link at `http://localhost:3000`.
- Worktree observation before writing this report: the only pre-existing untracked item was `hub-reorganization-route-inventory.json`. This report is the only file created for this task; no application files were changed.
