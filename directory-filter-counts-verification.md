# Directory Filter Choice Counts — Local Verification

## Count semantics

Each value shows the number of complete public professional records that would match the visitor’s current location and all other active filters. The count calculation temporarily ignores the filter’s own current selection, so it remains useful before a visitor changes that particular control.

## Completed validation

The focused directory suites passed with **19 tests**. They verify the new public count query, complete-public-record safeguards, professional-only scope, numeric count labels for representative profession, insurance, language, age, visit-type, and availability choices, and a 390px no-horizontal-overflow check. TypeScript also completed without errors.

Desktop and 390px route reviews confirmed that the directory’s existing header, location selector, and responsive presentation remain intact with a condition-filtered healthcare route. The follow-up interactive check is focused on the opened filter panel itself before publication.

## Interactive filter-panel result

The opened development filter panel first announces a brief loading state, then resolves every select option to a readable numeric label. Representative output included `Any profession (65)`, `English (52)`, `Children (8)`, and `In-office — source mentions (1)` for the active Autism Spectrum Disorder context. The condition control intentionally reports counts against the same location and other filters while temporarily removing its own selected condition, so a visitor can see what selecting a different condition—or returning to Any condition—would yield before making that selection.

The count query’s strict-radius handling was also aligned with the existing directory search: it only applies a distance limit when a signed-in visitor has supplied a valid origin. The final validation completed with TypeScript clean and all **19** focused directory source, quality, and responsive-browser tests passing.
