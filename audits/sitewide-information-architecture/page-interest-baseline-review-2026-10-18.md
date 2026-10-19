# Page Interest Baseline Review

**Reviewed:** October 18, 2026  
**Status:** No qualified production data is available for prioritization yet.

## What the first query showed

The initial aggregate-table check returned four daily rows totaling **23 counts**:

| Metric date | Surface | Hub | Count | Disposition |
|---|---|---:|---:|---|
| 2026-10-18 | Home | — | 10 | Local/preview validation; excluded |
| 2026-10-19 | Home | — | 4 | Local/preview validation; excluded |
| 2026-10-19 | Explore Our Hubs | — | 6 | Local/preview validation; excluded |
| 2026-10-19 | Hub root | Dentistry | 3 | Local/preview validation; excluded |

These rows were created while validating the public tracker from non-production hosts. They are not valid evidence of visitor interest, so they were deleted rather than treated as traffic data.

## Correction applied

The public tracker now records only when the browser host is exactly:

- `abilityvillage.com`; or
- `www.abilityvillage.com`.

Local development, previews, test runtimes, and project preview domains do not call the recorder. The server remains limited to its three fixed aggregate surfaces: Home, Explore Our Hubs, and canonical hub roots. No visitor-level data is added.

## Decision

Do **not** prioritize hubs, guides, or redesign work from the current empty dashboard. A future administrator review may compare aggregate daily counts only after genuine traffic has accumulated. It must not infer unique visitors, audiences, paths, intent, or conversion from these counters.

## Validation

- Source coverage confirms the canonical host allowlist and rejects local/preview hosts.
- Browser coverage confirms a local browser does not issue a recording request.
- The aggregate table was cleared before the production-only host rule is deployed.
