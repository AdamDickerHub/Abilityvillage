# Hub Reorganization Inventory — Accessible Dental Care

## Scope and method

**Hub:** Accessible Dental Care (canonical application label: **Dentistry Resource Hub**)  
**Canonical hub ID:** `dentistry`  
**Primary href:** `/dentistry`  
**Requested shortcuts:** `Prepare for a dental visit`; `Find accessible dental care`; `Dental costs & coverage`  
**Method:** source-only review; no network access or application-file changes.

## Structured fields

| Field | Value |
|---|---|
| `id` | `dentistry` |
| `label` | `Accessible Dental Care` |
| `primary_href` | `/dentistry` |
| `existing_routes` | `/dentistry`; `/dentistry/sensory-friendly`; `/dentistry/sedation`; `/dentistry/oral-health`; `/dentistry/insurance`; `/dentistry/international`; `/dentistry/resource-pack`; `/tools/appointment-preparation`; `/directory?type=Professional&category=Inclusive%20Dentistry`; `/petiton_for_dental_care`; `/embed/dental-access-petition`; `/dentistry/partner-with-us` |
| `published_assets` | Sensory-Friendly Dentist guide and 3-office comparison checklist; Sedation Dentistry guide; Oral Health by Condition guide; Dental Insurance & Funding guide; International Dental Care guide; printable Dentistry Resource Pack; private browser-local Appointment Preparation Worksheet; inclusive-dentistry directory discovery; Dental Access for Every Ability petition, private story/professional feedback flows, embed, and approved flyer PDF download. |

## Proposed shortcuts

| label | target | status | reason |
|---|---|---|---|
| Prepare for a dental visit | `/tools/appointment-preparation` | `published` | This is a direct public route, is already surfaced from `/dentistry` by the dental-visit `AppointmentPreparationCta`, explicitly supports dental visits, and provides goals, questions, access needs, records, checklist, and follow-up fields. It is private to the current browser and printable. |
| Find accessible dental care | `/directory?type=Professional&category=Inclusive%20Dentistry` | `published` | This exact route is the hub table-of-contents destination and is the category passed by `HubLocalDiscovery`. `Inclusive Dentistry` is a published directory category; the launcher promises discovery only from published professional details and no availability/recommendation guarantee. |
| Dental costs & coverage | `/dentistry/insurance` | `published` | Direct dedicated subpage covering Medicaid, private insurance, low-cost care, grants, and programs. The landing-page funding cards already link to this exact route. |

## Evidence

- **Canonical identity and route.** `shared/communityHubs.ts` defines `{ id: "dentistry", label: "Dentistry Resource Hub", href: "/dentistry" }`; `client/src/data/communityHubs.ts` presents it as sensory-friendly dental care and planning. `client/src/App.tsx` registers `/dentistry` and all six dentistry subpage routes.
- **Landing-page content is sufficient and published.** `client/src/pages/Dentistry.tsx` includes a sensory-friendly start section (`#sensory-dentist-start-heading`), the Open the Dental Chair pathway (`#open-dental-chair-pathway`), a local directory launcher, six preparation tips, country funding cards, and direct CTA links. Anchors exist, but none are needed for the requested shortcuts because stronger direct destinations exist.
- **Visit-preparation shortcut.** `AppointmentPreparationCta` is rendered in the dentistry hub with audience `dental visit` and links directly to `/tools/appointment-preparation`. The worksheet source says it supports “medical, therapy, **dental**, school, benefits, or provider” visits. `server/appointmentPreparation.test.ts` verifies the canonical route, browser-local saving, print behavior, sensitive-information caution, and inclusion on `Dentistry.tsx`.
- **Accessible-care discovery shortcut.** The landing-page TOC and primary care-now CTAs use `/directory?type=Professional&category=Inclusive%20Dentistry`. `HubLocalDiscovery` builds that same category plus a discovery query and states filters use only published professional details. `client/src/data/listings.ts` lists `Inclusive Dentistry` as a directory category. `server/directoryResultPresentationBrowser.test.ts` opens the exact category route for New York.
- **Costs-and-coverage shortcut.** `/dentistry/insurance` is registered in `App.tsx`; its page is headed “Dental Insurance & Funding” and covers Medicaid, private insurance, community health centers, dental schools, charitable programs, CHIP, veterans benefits, and IHS. The landing funding cards use `/dentistry/insurance` as “Full insurance guide.”
- **Preserved tools and print assets.** `/dentistry/sensory-friendly` holds the 12-question, three-dentist comparison checklist with browser-local auto-save, optional shared comparison link, print, and clear controls. `/dentistry/resource-pack` has a Print / Save as PDF control and is independently listed in both `Resources.tsx` and `ParentResourceLibrary.tsx`. The general appointment worksheet is also in the parent library.
- **Campaign boundaries.** `/petiton_for_dental_care` is an existing public dental-access campaign, not a provider directory. The code and tests establish explicit signature consent, aggregate-only public supporter counts, private stories pending review, private professional feedback that does not create a listing or endorsement, honeypot protections, a public-only embed, and an approved flyer download. These safeguards are navigation-preservation requirements, not content to collapse into the three shortcuts.

## Navigation risks

1. **Potentially misleading directory links on the landing page:** two duplicated CTAs—“Search Dentists” and “Search Dental Directory”—use `/directory?category=dentistry` (at the Find a Provider and Need More Help sections). The published category taxonomy uses the exact category **`Inclusive Dentistry`**, not `dentistry`. Treat `/directory?type=Professional&category=Inclusive%20Dentistry` as the authoritative shortcut target; retain the two existing CTA placements until they are safely reconciled rather than silently removing them.
2. **Duplicate discovery entrances:** the hub already has multiple routes to the same discovery task: TOC/care-now/sensory-start/Open Dental Chair use the authoritative Inclusive Dentistry route; the local launcher adds `q=sensory+friendly+special+needs+dentist`; the New York section has source-scoped service and sedation variants. Preserve these because they serve general, localized, and source-scoped intents, but do not make an additional shortcut that duplicates them.
3. **Legacy misspelling is live and widely referenced:** `/petiton_for_dental_care` (missing the second “i” in “petition”) is registered in `App.tsx`, is the campaign SEO URL, and is embedded/shared from multiple first-party files and verification records. It has no corresponding `/petition_for_dental_care` route in the reviewed router. Preserve this exact route and, if a correctly spelled route is ever introduced, keep this legacy URL as a redirect alias; do not break existing shared/embed links.
4. **Campaign vs. care search ambiguity:** petition CTAs correctly say the petition is advocacy and direct people who need care now to the directory. Do not retarget “Find accessible dental care” to the petition or imply that signing, a campaign activity count, or a listing establishes provider availability, certification, or clinical fit.
5. **No landing anchor should replace the direct routes.** Published anchors `#sensory-dentist-start-heading` and `#open-dental-chair-pathway` are useful in-page orientation, but the requested tasks each have a more precise stable public route. Do not invent new anchors.

## Preservation actions

1. Keep `/dentistry` as the public hub route and retain all currently registered dentistry subpages: sensory-friendly, sedation, oral-health, insurance, international, and resource-pack.
2. Preserve the sensory-friendly dentist comparison checklist, its browser-local storage key (`av-dental-checklist-v1`), print capability, share behavior, and clear controls; do not replace it with a static shortcut card.
3. Preserve `/tools/appointment-preparation`, its local-only storage (`av-appointment-preparation:v1`), print and clear controls, and its statement that it neither submits a form nor contacts a provider. Do not collect the worksheet contents centrally.
4. Preserve the printable Dentistry Resource Pack and its listings in Resources and Parent Resource Library. It is a published asset even though it is not one of the three requested shortcut targets.
5. Preserve directory discovery qualifiers: use only published details, do not infer accessibility/insurance/telehealth, and describe it as discovery rather than a recommendation, certification, clinical referral, or availability guarantee.
6. Preserve the distinct New York source-published discovery links (special-needs dental care, published sedation, and published oral-surgery/extraction) and the warning that wait times change frequently.
7. Preserve the Dental Access petition as a separate campaign route, including explicit consent, aggregate-only supporter reporting, private editorial review of stories, private professional feedback, honeypot protection, safe embed behavior, sharing controls, and flyer download. Preserve `/petiton_for_dental_care` exactly as a legacy public URL.
8. Preserve the verified landing content boundaries for Open the Dental Chair: family-facing preparation only; not a clinical recommendation, provider certification, or guarantee of services.
9. Do not delete any working guide, tool, printable/download, form, route, or privacy/consent behavior during shortcut reorganization.

## Result object

```json
{
  "id": "dentistry",
  "label": "Accessible Dental Care",
  "primary_href": "/dentistry",
  "existing_routes": [
    "/dentistry",
    "/dentistry/sensory-friendly",
    "/dentistry/sedation",
    "/dentistry/oral-health",
    "/dentistry/insurance",
    "/dentistry/international",
    "/dentistry/resource-pack",
    "/tools/appointment-preparation",
    "/directory?type=Professional&category=Inclusive%20Dentistry",
    "/petiton_for_dental_care",
    "/embed/dental-access-petition",
    "/dentistry/partner-with-us"
  ],
  "published_assets": [
    "Sensory-Friendly Dentist guide and 3-office comparison checklist",
    "Sedation Dentistry guide",
    "Oral Health by Condition guide",
    "Dental Insurance & Funding guide",
    "International Dental Care guide",
    "Printable Dentistry Resource Pack",
    "Private browser-local Appointment Preparation Worksheet",
    "Inclusive-dentistry directory discovery",
    "Dental Access petition, safe embed, and approved flyer PDF download"
  ],
  "proposed_shortcuts": [
    {
      "label": "Prepare for a dental visit",
      "target": "/tools/appointment-preparation",
      "status": "published",
      "reason": "Direct dental-visit CTA destination; private, printable planning worksheet."
    },
    {
      "label": "Find accessible dental care",
      "target": "/directory?type=Professional&category=Inclusive%20Dentistry",
      "status": "published",
      "reason": "Existing hub TOC and published Inclusive Dentistry professional-discovery route."
    },
    {
      "label": "Dental costs & coverage",
      "target": "/dentistry/insurance",
      "status": "published",
      "reason": "Dedicated published insurance, funding, and low-cost-care guide."
    }
  ],
  "navigation_risks": [
    "Two duplicated landing CTAs use /directory?category=dentistry although the published category is Inclusive Dentistry.",
    "The live legacy campaign URL is misspelled as /petiton_for_dental_care and must be preserved if any future alias is added.",
    "Do not confuse petition advocacy or directory discovery with provider availability, certification, or a clinical recommendation."
  ],
  "preservation_actions": [
    "Keep all published dentistry guides, resource pack, checklist, directory paths, petition, embed, flyer, and appointment worksheet.",
    "Retain browser-local/print behavior and all petition consent, privacy, aggregate-only, review, and honeypot protections.",
    "Use direct routes for the three requested shortcuts; do not invent anchors or content."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/dentistry.md"
}
```
