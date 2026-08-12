# Ability Village Customer-Journey Audit

**Audit date:** August 12, 2026  
**Scope:** Guest discovery, registration entry, directory search, condition sharing, events, Community Q&A, benefits, comparison tools, public forms, multi-step tools, and mobile navigation.

## Issues Found and Fixed

| Journey | Issue found | Fix applied | Verification |
|---|---|---|---|
| Homepage → Directory | `condition`, `specialty`, `location`, and category parameters were not consistently applied by Directory. Generic `type=orgs` could become a restrictive text search. | Directory now reads condition, specialty, location, and type parameters. Exact category types are applied as a category; generic browsing links remain unfiltered. | Browser checks confirm condition and specialty links populate search, while `type=orgs` keeps a broad directory view. |
| Condition pages → Share | The condition-page Share button was hidden on phones. | Replaced the desktop-only trigger with an icon-first mobile control that keeps the text label on larger screens. | Mobile browser check confirms the share trigger is visible. |
| Event pages → RSVP | Virtual events could present an RSVP form even where the server requires attendees to use the external join link. | Event pages now use a consistent remote-event join experience for virtual and webinar types; RSVP remains for RSVPable event types. | Browser check confirms a virtual event shows the online join flow instead of an RSVP form. |
| Admin → Event moderation | Event badge looked for a non-existent `pending` status and the table read `startDate` rather than `dateStart`. | Updated the badge to count `pending_review` and the table to display `dateStart`. | Source and TypeScript validation completed. |
| Community share links | Shared question URLs such as `/community/ask?q=30001` opened the board instead of the intended question. | Community Q&A now reads the `q` parameter and opens the referenced question detail view. | Browser check confirms a shared link opens its question. |
| Benefits Calculator | Several eligibility rules compared abbreviated names that did not match the actual benefit records; likelihood values were mutated globally. Australia and Other had no dataset and could return empty results. | Corrected matching, made likelihood evaluation immutable, and limited calculator choices to countries with current benefit data. | Browser completion check returns USA results including SSI for an eligible profile. |
| School comparison sharing | School checklist share links encoded data but recipients did not restore the shared comparison. | The checklist now decodes `cmp` safely, restores comparison data, and opens comparison mode. | Browser check confirms shared school data and comparison mode restore. |
| Multi-step forms | IEP Prep Wizard and Toolkit relied too heavily on selecting options to proceed. | Added explicit Back/Next behavior, field feedback, and Toolkit draft restoration. | Browser flow checks complete IEP and Toolkit journeys, including Toolkit recovery. |
| Form submissions | Required-field feedback and confirmation paths were inconsistent. | Standardized required-field feedback, silent honeypot checks, confirmation emails, and safe completion flows. | Contact, event submission, RSVP, listing advancement, and form-validation browser checks pass. |
| Mobile navigation | The hamburger trigger was vulnerable to JavaScript viewport gating and header stacking. | Removed JavaScript viewport gating; kept a mobile-only fixed trigger above header reflow and verified open/close, scroll, and resize behavior. | Browser checks pass at mobile and desktop breakpoints. Real-device confirmation remains recommended after publish. |

## Registration and Authentication

The Sign In action was tested from a guest session and successfully begins the configured OAuth registration/authentication handoff. The audit did not create a real test account or submit production data; this protects user accounts and avoids creating test records.

## Validation Summary

- Customer-journey browser suite: directory, condition sharing, virtual events, Community Q&A, Benefits Calculator, school comparison sharing, OAuth entry, and core public routes.
- Form-flow browser suite: IEP, Toolkit, listing application, Contact, event submission, RSVP, inline errors, and draft recovery.
- Mobile suites: hamburger visibility, open/close, loading, scroll, resize, coordinate tap, and desktop-breakpoint separation.
- TypeScript: clean.
- Unit tests: 37 passing.
