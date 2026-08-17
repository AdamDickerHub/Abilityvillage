# Directory Sourcing Architecture

## Recommendation

Continue using **Firecrawl for controlled discovery and extraction** and the existing Ability Village database plus administrator approval workflow for storage, deduplication, country routing, and publication. This is the lowest-risk path because the public directory and review queue already use that data model.

## How the workflow operates

| Stage | Responsibility | Safeguard |
|---|---|---|
| Discover | Firecrawl searches official professional, organization, and support-group sources with country-specific queries. | Rate limits, resumable query history, and source URLs are retained. |
| Normalize | The existing candidate pipeline assigns region, country, candidate type, subtype, source domain, and search query. | Candidate URLs and normalized name-country pairs are deduplicated. |
| Review | The existing private approval workflow holds new candidates for administrator review. | Records do not become public automatically. |
| Publish | Approved candidates are mapped to directory listings. | Country routing is preserved and audited before public release. |

## Convex assessment

Convex could provide a separate real-time data store and workflow layer, but it is **not currently connected** and would duplicate the existing MySQL-backed directory, user accounts, approvals, and published listings. Adding it now would introduce synchronization, migration, and data-consistency risk without improving the current sourcing controls. It is therefore not recommended unless Ability Village later needs real-time multi-editor collaboration or live workflow subscriptions that the current application cannot support.

## Next improvement

Use Firecrawl batches first for countries with the largest existing professional coverage and no local support groups. Keep the existing review-first publication control in place.
