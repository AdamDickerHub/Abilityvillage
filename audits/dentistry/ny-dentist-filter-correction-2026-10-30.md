# New York Dentist + Medicaid Filter Correction

**Reviewed:** 2026-10-30  
**Scope:** Public Ability Village directory query behavior; no provider data was created, edited, or published.

## What the live audit found

The public route for **New York + Professional + Dentist + Medicaid** had reported nine records. A field-level read-only audit found that all nine were general medical professionals whose `category` had been imported as `Inclusive Dentistry`; their published specialties were non-dental. They were not appropriate Dentist results.

The original profession predicate treated any `Dentist` text in a category, specialty, service, or description as a profession match. That was too broad for a professional classification filter.

## Correction applied

The directory now matches a selected profession only against the record's published **category** or **specialties**, using a case-insensitive token-boundary rule. It deliberately excludes `services` and `description`, so a referral, dental-history note, or generic imported category cannot make a general medical professional appear as a dentist.

The client-side legacy listing filter applies the same category/specialty-only boundary. The route is titled **New York Dentist Directory**, and its zero-result state explains that a missing listing is not a statement about a practice's services or insurance.

## Current result

After the correction, the New York + Dentist + published Medicaid query has **0 complete, location-identified dentist records**. The dental hub no longer presents the previous count as dental coverage. It offers the exact filter route and states that it does not substitute general medical listings.

## Publication boundary

No new dentist may be added simply to fill this result. New York dental records must first enter the private source-review workflow with a verified dental classification and field-level evidence. Firebase remains locked and the mediator remains disabled by the recorded user decision; no Firebase candidate collection has been performed.

## Verification

- TypeScript passed.
- Source regressions cover the exact classification boundary and the honest zero-result language.
- The desktop and 390px browser regression confirms the route no longer displays the known non-dental medical card set and has no horizontal overflow.
