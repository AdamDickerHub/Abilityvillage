# Tailored Audience Overviews, Sharing, and Partner PDF — Verification

## Release scope

Three public Ability Village overview routes provide audience-specific versions of the general overview:

| Audience | Route | Focus |
|---|---|---|
| Families | `/about/one-pager/families` | Situation-first navigation, school and care conversations, and connected family support |
| Veterans & military families | `/about/one-pager/veterans` | Benefits, transition, health, housing, caregiver, and family pathways |
| Professionals & community partners | `/about/one-pager/professionals` | Referral-friendly support, practical next conversations, and responsible contribution |

The general overview at `/about/one-pager` now includes direct links to all three versions, a hosted one-page partner event handout, and compact sharing controls.

## Privacy-safe sharing and referral signals

- Facebook, LinkedIn, X, email, and copy-link actions use share URLs with a sanitized `utm_source` campaign label.
- The public tracking procedure records only normalized pathway target, action type, selected audience (if applicable), campaign label, and timestamp.
- The aggregate administrator report at `/admin/one-pager-insights` reports 90-day totals by pathway, campaign label, and audience version.
- The database schema intentionally excludes visitor names, email addresses, account identifiers, IP addresses, full referrer URLs, and browser/session identifiers. Repeated actions are also de-duplicated within the current browser session.

## Partner handout PDF

- Source project: `partner-handout/main.typ`
- Generated output: `partner-handout/main.pdf`
- Managed production asset: `/manus-storage/main_4d3c5585.pdf`
- The handout compiles with Typst strict mode, has one rendered page, and passes `verify_pdf.py` using the `text-document` profile with **6 passes, 0 warnings, and 0 failures**.
- Visual review confirmed a single-page event handout with high-contrast hierarchy, complete Resource Hub grouping, and readable event/partner actions.

## Local validation

- `pnpm check` passed.
- Focused Vitest suite passed: **5 files, 21 tests**:
  - general overview contracts and mobile browser path;
  - audience-profile, route, metadata, privacy, sharing, and hosted-PDF contracts;
  - audience mobile browser journeys for all three versions;
  - crawler metadata delivery.
- Desktop review checked the professional overview at 1440px; the share controls, three focused hubs rows, partner PDF CTA, and audience switcher rendered correctly.
- Phone review checked the family overview at 390px with no horizontal overflow; the full pathway, share controls, six resource links, handout CTA, and audience switcher remained usable.
- The updated general overview was reviewed at 1440px; direct audience-version links and the hosted partner-PDF CTA are present with no horizontal overflow.

## Production verification pending

Production propagation and direct checks remain the final release step. The public routes, hosted PDF download, crawler metadata, share URL parameters, and non-indexable administrator report will be checked on the Ability Village custom domain after the checkpoint deploys.
