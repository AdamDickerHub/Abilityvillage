# Values-Aligned Autism Resource Verification

## Validation completed

The values-aligned autism-resource changes were reviewed locally at 1280×720 desktop and 390×844 phone widths. The public standards page, autism condition page, Crisis Playbook, Support Groups, and future-planning page loaded with responsive layouts and readable navigation.

| Surface | Verification result |
| --- | --- |
| Resource-selection standards | The new public page clearly separates useful contextual links from Ability Village recommendations. Its four standards and source examples remain readable at desktop and phone widths. |
| Autism condition support | The active autism resource data now includes ASAN and no longer presents Autism Speaks. The treatment-support view includes a concise link to the public selection standard. |
| Crisis Playbook | The sensory-overload, sleep, bullying, and first-responder resource records no longer link to or name Autism Speaks. The updated links are available after opening their respective scenarios. |
| Support groups and directory records | Autism Speaks is absent from the visible support-group list and active directory data. |
| Future planning, funding, and dentistry | Curated planning, state-navigation, grant, and dental-discovery text no longer directs visitors to Autism Speaks. |

## Automated checks

`pnpm exec tsc --noEmit` completed successfully. `pnpm exec vitest run server/valuesAlignedAutismResources.test.ts` completed successfully with two passing tests. The suite verifies that active condition and directory data do not retain Autism Speaks; confirms ASAN in autism resources; and checks the public resource-standard, autism treatment-support, and opened Crisis Playbook scenario paths.

## Audit exception

The broader pre-existing `server/conditionDirectoryBrowser.test.ts` was also run during validation and timed out waiting for its directory headings. Development logs showed no route or runtime failure associated with this release; they did show a pre-existing duplicate `Canada` React-key warning. Because this test concerns directory filtering beyond the values-aligned resource change, it was not used to claim validation of this release. The focused new regression and TypeScript check passed.
