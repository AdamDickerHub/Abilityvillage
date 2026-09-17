# Directory Filter Choice Counts — Local Verification

## Count semantics

Each value shows the number of complete public professional records that would match the visitor’s current location and all other active filters. The count calculation temporarily ignores the filter’s own current selection, so it remains useful before a visitor changes that particular control.

## Completed validation

The focused directory suites passed with **19 tests**. They verify the new public count query, complete-public-record safeguards, professional-only scope, numeric count labels for representative profession, insurance, language, age, visit-type, and availability choices, and a 390px no-horizontal-overflow check. TypeScript also completed without errors.

Desktop and 390px route reviews confirmed that the directory’s existing header, location selector, and responsive presentation remain intact with a condition-filtered healthcare route. The follow-up interactive check is focused on the opened filter panel itself before publication.

## Interactive filter-panel result

The opened development filter panel first announces a brief loading state, then resolves every select option to a readable numeric label. Representative output included `Any profession (65)`, `English (52)`, `Children (8)`, and `In-office — source mentions (1)` for the active Autism Spectrum Disorder context. The condition control intentionally reports counts against the same location and other filters while temporarily removing its own selected condition, so a visitor can see what selecting a different condition—or returning to Any condition—would yield before making that selection.

The count query’s strict-radius handling was also aligned with the existing directory search: it only applies a distance limit when a signed-in visitor has supplied a valid origin. The final validation completed with TypeScript clean and all **19** focused directory source, quality, and responsive-browser tests passing.

## Production verification

The published condition-filtered healthcare directory completed hydration on `abilityvillage.com` after checkpoint `2c2d7077`. It retained the expected professional-only result scope and reported **65** complete matched records for the active Autism Spectrum Disorder context. The remaining production check is the expanded filter panel’s resolved count labels.

The initial production panel check still showed the prior uncounted menu, indicating normal client-bundle propagation was incomplete. After an additional wait, a fresh cache-busting route was opened for the final check; it was still hydrating at the time of this record.

The fresh route then hydrated and retained the expected 65 professional results, but its expanded filter panel continued to expose the prior labels without numeric totals. The live verification remains open pending additional client-bundle propagation; the local implementation and its focused validation remain unchanged.

After a longer propagation window and another cache-busting route, the production page remained healthy and continued to render 65 professional results, but the live filter panel still showed the prior uncounted labels. Further deployment-state diagnosis is required before closing the live-verification task.

Bundle inspection confirmed that the live page now loads a client asset containing the new `getFilterCounts` contract. The remaining diagnosis is therefore focused on the production count query’s response rather than a stale client asset.

Direct production verification of `directory.getFilterCounts` returned HTTP 200 and source-backed facet data for the active Autism professional context, including a profession total of 65 and a Dentist count of 8. The outstanding issue is limited to the client query’s enabled state or request wiring; the deployed server endpoint is healthy.

The final fresh production check confirmed the client sends the count query when the filter panel is opened and replaces the option labels with totals. Representative live labels included `Any profession (65)`, `English (52)`, `Children (8)`, `In-office — source mentions (1)`, and `ADHD / ADD (111)`. The complete filter-count update is therefore live on the Ability Village domain.
