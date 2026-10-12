# Rights & Advocacy hub inventory

**Scope:** existing **Advocates & Legal Resource Hub** only. Source reviewed locally; **no network used** and **no application files modified**.

## Structured inventory

```json
{
  "id": "advocates",
  "label": "Advocates & Legal Resource Hub",
  "primary_href": "/advocates",
  "existing_routes": [
    "/advocates; /advocates/iep; /advocates/ada; /advocates/employment; /advocates/housing; /advocates/legal-aid; /advocates/international",
    "/advocates/legal-navigator; /advocates/find-representatives; /advocates/resource-pack; /advocates/partner-with-us",
    "Hub-linked support: /benefits/appeal-readiness; /tools/appointment-preparation; /iep-analyzer; /education/iep; /future-planning; /directory?q=…"
  ],
  "published_assets": [
    "Hub landing (/advocates): advocacy types, country/law overview, IEP roadmap, organizations, directory discovery, and the #best-advocate family-advocacy guide.",
    "Topic subpages: IEP Advocacy; ADA / Section 504 / IDEA; Employment Rights; Housing Rights; Disability Legal Aid; International Disability Rights.",
    "Legal & Advocacy Navigator (/advocates/legal-navigator): plain-language framework matching, records/escalation preparation, official-contact guidance, sources, and related routes.",
    "Advocates & Legal Resource Pack (/advocates/resource-pack): printable checklist/reference with Print / Save as PDF.",
    "Find Your Representatives (/advocates/find-representatives): official US/Canada civic-contact lookups; ZIP/postal code stays in-browser.",
    "Hub-linked private planning tools: Benefits Appeal-Readiness Toolkit and Appointment Preparation Worksheet; entries save only in local browser storage and provide print/clear controls."
  ],
  "proposed_shortcuts": [
    {
      "label": "Understand the issue & my rights",
      "target": "/advocates/legal-navigator",
      "status": "published-existing-route",
      "reason": "This dedicated navigator starts by matching a question to IDEA, Section 504, or ADA and states its educational/legal-advice limits; it is a more accurate broad rights starting point than any single jurisdiction or issue subpage."
    },
    {
      "label": "Prepare a request or challenge",
      "target": "/advocates#best-advocate",
      "status": "published-existing-anchor",
      "reason": "The tested, published Family Advocacy Skills section has a five-step plan to define the requested outcome, gather records, prepare questions, and close the loop in writing, including guidance when an initial answer is no."
    },
    {
      "label": "Find an advocate or legal aid",
      "target": "/advocates/legal-aid",
      "status": "published-existing-route",
      "reason": "This page directly covers state Protection & Advocacy organizations, free/low-cost legal aid, law-school/pro-bono options, and disability-rights attorneys; it is the appropriate destination rather than the elected-representative finder."
    }
  ],
  "navigation_risks": [
    "Broken internal landing-page link: the #best-advocate card labels /caregivers/benefits as ‘Caregiver Benefits Guide’, but App.tsx publishes /caregivers/benefits-guide. Preserve the guide; repair the link rather than removing the card.",
    "Potentially misleading representation path: the shared ‘Rights, advocacy, or representation’ situation card targets /advocates/find-representatives, whose function is official elected-government contacts, not advocate, attorney, or legal-aid discovery. Keep the civic tool, but do not use it for the legal-aid shortcut.",
    "The landing-page ‘Find an Advocate Near You’ directory query links are discovery searches, not verified named legal-aid referrals; retain them but distinguish them from the dedicated legal-aid page and its P&A/attorney pathways.",
    "Discoverability is uneven: sitemap.ts lists /advocates/legal-navigator, /advocates/ada, /advocates/legal-aid, and /advocates/international, but omits public /advocates/iep, /advocates/employment, /advocates/housing, /advocates/find-representatives, and /advocates/resource-pack. This is a sitemap coverage issue, not evidence that those routes are unpublished.",
    "The hub contains intentionally overlapping but non-duplicate material: /advocates/ada explains the core US laws, /advocates/legal-navigator is the general decision/preparation guide, and /advocates/iep is school-specific advocacy. Do not collapse these into aliases."
  ],
  "preservation_actions": [
    "Keep the canonical registry identity exactly: id advocates, label ‘Advocates & Legal Resource Hub’, href /advocates. Shared client presentation also exposes IEP Advocacy, ADA / 504 / IDEA, and Legal Aid cards.",
    "Keep every published advocates subpage, its repeating hub navigation, SEO/breadcrumb paths, organization and directory discovery surfaces, and the printable resource pack; do not delete a guide, tool, print/download workflow, or form because of navigation reorganization.",
    "Preserve the existing stable /advocates#best-advocate anchor and its browser test. It is grounded in substantive published content, not a newly invented topic.",
    "Preserve legacy aliases: /legal-advocacy and /law redirect to /advocates/legal-navigator; /government-reps redirects to /advocates/find-representatives. Preserve the redirects while presenting the canonical destinations in new navigation.",
    "Preserve privacy/consent behavior: the representative finder states that entered ZIP/postal codes are not saved; the appeal and appointment tools use browser-only local drafts, warn against highly sensitive identifiers, and provide Clear this device / print controls.",
    "Retain disclaimers that the hub and navigator are educational rather than individual legal advice, and retain the crisis-first instruction for immediate safety risks."
  ],
  "report_path": "/home/ubuntu/abilityhub/hub-reorg-reports/advocates.md"
}
```

## Evidence notes

| Evidence | Local source | Finding |
|---|---|---|
| Canonical identity | `shared/communityHubs.ts:21`; `client/src/data/communityHubs.ts:27` | The shared registry declares `advocates` as **Advocates & Legal Resource Hub** at `/advocates`; client metadata supplies its three community-card links. |
| Live routing | `client/src/App.tsx:366,378,484,492-493,498,590-597,679-680` | The hub, seven advocates destinations, resource pack, partner page, navigator and legacy redirects are explicitly registered. |
| Rights shortcut evidence | `client/src/pages/OriginalSiteMigrationGuides.tsx:48-65` | The navigator explicitly covers framework matching, escalation preparation, official contacts, sources, related advocates pages, and a legal-advice limitation. |
| Preparation shortcut evidence | `client/src/pages/Advocates.tsx:143-212`; `server/advocatesBestAdvocateBrowser.test.ts:4-24` | The existing `#best-advocate` section contains the practical five-step plan and request/escalation guidance. The browser test navigates directly to this anchor and asserts its key content and links. |
| Legal-aid shortcut evidence | `client/src/pages/advocates/AdvocatesLegalAid.tsx:26-110` | The page is expressly about free/low-cost disability legal help, P&A systems, legal aid, and paid disability-rights attorneys. |
| Printable asset | `client/src/pages/advocates/AdvocatesResourcePack.tsx:20-32,105-207` | The pack is published, printable, and contains an escalation checklist and action checklist. |
| Privacy-preserving tools | `client/src/pages/BenefitsAppealReadiness.tsx:33-49`; `client/src/pages/tools/AppointmentPreparation.tsx:10-24`; `client/src/hooks/useLocalDraft.ts:9-45`; `client/src/pages/advocates/FindRepresentatives.tsx:33-45` | Browser-only storage is deliberate, clearing is supported, sensitive identifiers are discouraged, and representative-location data is not saved. |
| Broken/misaligned routes | `client/src/pages/Advocates.tsx:206-211`; `client/src/App.tsx:273-275`; `client/src/components/StartWithSituation.tsx:23`; `client/src/pages/advocates/FindRepresentatives.tsx:39-46` | The landing page uses nonexistent `/caregivers/benefits` instead of published `/caregivers/benefits-guide`; the general representation situation route actually opens civic representative lookup. |

## Alias and overlap register

| URL | Status | Preserve rationale |
|---|---|---|
| `/advocates` | canonical hub | Shared registry, navigation, and sitemap identity. |
| `/advocates/legal-navigator` | canonical guide | Dedicated published guide and target of legal/advocacy navigation. |
| `/legal-advocacy`, `/law` | legacy aliases | Both redirect to `/advocates/legal-navigator`; keep for existing inbound links. |
| `/advocates/find-representatives` | distinct civic tool | Keep, but label as elected-government/official contact lookup rather than legal-aid discovery. |
| `/government-reps` | legacy alias | Redirects to the civic tool; preserve redirect. |
| `/advocates/ada`, `/advocates/legal-navigator`, `/advocates/iep` | related, not aliases | Law reference, broad preparation guide, and IEP-specific guide have distinct published roles. |
| `/advocates/resource-pack` | distinct printable asset | Keep print / Save as PDF workflow and its action checklist. |

## No-invention decision

All three requested labels have a genuine, already published destination. No new guide, route, form, download, or `#topic-N` anchor is proposed. The only anchor used is the existing, tested `/advocates#best-advocate` section.
