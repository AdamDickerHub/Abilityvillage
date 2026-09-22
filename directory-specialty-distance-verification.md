# Directory Specialty Labels and New York Distance Priority — Verification

## Scope

This release updates the public Ability Village directory so that individual result cards and the profile-detail modal lead with each record’s **source-published primary specialty** rather than the generic directory type `Professional`. The first published specialty is used when present, followed by a non-generic category; the only fallback is the neutral label **Healthcare provider** when no specialty has been published.

The existing privacy and data-quality behavior is retained. A numeric distance label is shown only to signed-in members when the listing has a distinct source-backed street address and a distance can be calculated from the member’s saved ZIP or postal-code location. Labels now use unambiguous wording such as **“2.4 miles away.”** No visitor location is stored by this display behavior.

For the exact New York scope (`region=usa&state=New York`), the page now makes the scope explicit, confirms that only New York records are included, and provides a dedicated closest-first action. Signed-in members can use their saved ZIP or postal code to activate the existing server-side ordering of the full matching set before pagination. Saved URLs containing `sort=distance` now restore that sort preference.

The Condition control now displays only choices with at least one matching professional under the active location and filter context. A selected condition is retained so it can be cleared, and the control shows a loading or no-matches state instead of a long list of zero-count choices.

## Automated validation

On September 22, 2026, the following completed successfully:

```text
pnpm check
pnpm vitest run server/directoryQuality.test.ts \
  server/professionalLocationSearch.test.ts \
  server/directoryResultPresentation.test.ts \
  server/directoryResultPresentationBrowser.test.ts \
  server/directoryFilterParityBrowser.test.ts
git diff --check
```

The focused Vitest run passed **21 tests in 5 files**. Coverage confirms the source-backed distance contract, specialty-first card and modal labels, URL-restored distance sorting, New York closest-first guidance, zero-count condition suppression, and the responsive browser path.

## Visual and responsive review

The local development route below was reviewed at desktop (`1440 × 1100`) and phone (`390 × 844`) breakpoints:

```text
/directory?type=Professional&category=Inclusive%20Dentistry&region=usa&state=New%20York
```

The desktop view presents the New York scope notice directly after the location controls and presents cards with a primary-specialty eyebrow. The phone view stacks the scope notice and action cleanly, keeps the result-card content readable, and has no horizontal overflow inside the page’s main content.

## Release status

The source is ready for the Ability Village deployment checkpoint. Production verification should confirm the exact public route, specialty-first labels, New York scope message, closest-first action, and filtered condition choices after propagation.

## Production verification

On September 22, 2026, the live custom-domain route `https://abilityvillage.com/directory?type=Professional&category=Inclusive%20Dentistry&region=usa&state=New%20York` was checked in Chromium after deployment completed. The production page rendered the exact **New York Healthcare Professional Directory** heading, the dedicated New York distance-sorting region, and the logged-out **Sign in for closest first** action. It rendered **19** visible primary-specialty labels on the loaded directory cards. After opening the Condition filter, the live control contained **10** choices and **zero** options ending in `(0)`.

This confirms the requested production behavior: New York remains the exact active scope, generic `Professional` labels have been replaced on result cards by source-published primary specialties, matching condition choices no longer show zero-result entries, and the closest-first pathway is available without exposing member location data.
