# U.S. State Map Reconciliation

## Scope and result

The homepage map now receives one explicit live metric object for every U.S. state and the District of Columbia. Each object is derived from the production directory’s `region = 'usa'` records and contains the live total listing count, professional count, organization count, and the number of listings that have an actual condition tag.

The reconciliation identified a normalization issue: a small number of imported records used full state names rather than postal abbreviations. The map metric and directory state filter now merge those records into their corresponding state, so a state selection includes both forms without modifying the underlying listings.

| Map figure | Meaning |
|---|---|
| **Professionals** | Live directory rows categorized as `Professional` for the selected state. |
| **Organizations** | Live directory rows categorized as `Organization` for the selected state. |
| **Condition-tagged listings** | Live rows whose imported condition field contains an actual tag; this is intentionally distinct from the national condition-guide catalog. |
| **120 national condition guides** | The sitewide Conditions A–Z catalog, shown at the U.S. level only. |

## Verification

The all-state browser contract verifies that the metrics endpoint exposes exactly the map’s full state set, that every state’s listing total equals professionals plus organizations, and that each condition-tagged count is within its state total. The phone-sized map regression also verifies live U.S. and New York hover behavior. The directory state search was updated to include a full-name state row when a postal abbreviation is selected.

## Source-coverage limitation

Most bulk-imported directory rows currently carry an empty condition field. The map therefore reports **condition-tagged listings**, not an invented number of conditions, and may show zero even where the state has professionals or organizations. This accurately represents the current source data and identifies a future enrichment opportunity.
