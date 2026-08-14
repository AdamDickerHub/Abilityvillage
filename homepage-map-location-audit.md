# Homepage Map and Location Discovery Audit

## Findings and corrections

The homepage-map route successfully carried United States state and Canadian province selections into the full database directory. However, the audit found two confusing presentation issues: the directory previously prioritized small sample-card sections above full database professionals after a location selection, and several count labels were drawn from a smaller legacy in-browser listing set instead of the complete directory.

The repair now makes map routes professional-first, preserves state/province normalization, supports city and ZIP/postal-code search via the full directory query, and uses live totals for the directory hero and map country, state/province, and region tooltips. The remaining presentation correction is to give the directory’s sticky regional navigation the same live counts so it does not display the legacy 2,050-count set.

## Verified routes

| Route or interaction | Verified result |
|---|---|
| Homepage map → New York | Opens the U.S. directory with New York and Professional context preserved. |
| Homepage map → Ontario | Opens the Canadian directory with Ontario and Professional context preserved. |
| City search | `location=Iowa City` populates the complete directory query. |
| ZIP search | `zip=52242` searches address data in the full professional directory. |

The dedicated browser regression covering these routes passes. TypeScript validation passes.

## Live count verification

The current public directory now distinguishes totals correctly: **41,386 directory listings** and **28,978 professional listings**. The map and sticky directory region tabs use the professional count when the visitor is in professional mode. The live regional snapshot shows **28,976 U.S. professionals** and **1 Canadian professional** in the current imported database; the lower Canadian count is a source-coverage gap, not a map-filter omission. Canadian province routes nevertheless preserve their selection and return the complete current professional result set.

## Final verification additions

Homepage map country searches now pass an explicit `country` filter to the professional directory; the Germany map-search journey is covered by browser regression. A server-side location-contract test verifies abbreviation/full-name state matching, professional-only city and ZIP searches, and separate 50-result pages for New York. Together with the U.S. state, Canadian province, city, ZIP, and country browser journeys, these checks confirm that visitors can reach the complete paginated professional set rather than only local sample cards.
