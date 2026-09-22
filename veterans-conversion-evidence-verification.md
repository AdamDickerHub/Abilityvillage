# Veterans Conversion, Source Evidence, and Discovery Filters — Verification

## Scope

This release implements three connected directory-quality workflows. An administrator can now convert an **approved** Veterans Resource Directory submission into exactly one live Organization listing. The conversion is intentionally review-first: it requires a numbered address, a retained public page that supports that address, an explicit confirmation, and a Google Maps geocode of the same address. The submission contact information and reviewer notes remain private.

The release also adds a private **Directory Source Review** workspace at `/admin/directory-source-review`. It lists only imported records with a numbered address and an existing public website candidate but no retained source URL. A reviewer must open and check a public page, confirm it supports the exact address, and save it. The system then writes an audit record, attaches the public source URL, and saves coordinates derived from the confirmed address. It does not bulk-copy provider websites into source URLs or infer evidence automatically.

Finally, the Veterans intake and directory now support **branch**, **service era**, and **benefit-navigation** facets. They are persisted privately with the submission, included in a converted listing as clearly prefixed published service details, and exposed in the public directory only when matching approved organization records exist in the current scope. The existing count-based rule continues to remove zero-match condition choices.

## Safety and data behavior

| Workflow | Safeguard |
|---|---|
| Submission conversion | Administrator-only; requires approved status and explicit listing permission; uses a stable submission source ID plus a unique submission-to-listing reference to prevent duplicates. |
| Address evidence | Administrator-only; requires a valid public URL, a numbered address, explicit confirmation, and coordinates produced from that confirmed address. |
| Public display | A numbered address, website action, and distance label remain withheld until a public source URL is retained. |
| Veterans facets | Created only from reviewed submission data; all facet labels have context-specific prefixes in the public listing record. |
| Source provenance | Review metadata is stored in `directory_source_evidence`, including the address snapshot, source URL/title, private note, reviewer, and timestamps. |

## Validation

On September 22, 2026, the following checks passed locally:

- `pnpm check` completed with no TypeScript errors.
- Four focused Vitest files passed with **14 tests**: Veterans directory safeguards, conversion/evidence contracts, mobile Veterans-filter interaction, and existing directory presentation coverage.
- Migration `0054_white_shriek.sql` was reviewed and applied. Database checks confirmed the Veterans conversion/facet columns and the `directory_source_evidence` table, including unique listing evidence and unique published-listing references.
- Desktop and 390 px phone preview captures of the public organization directory showed responsive layout without horizontal overflow. The focused mobile browser test opened the filter panel and confirmed the Veterans service filter heading and document width.

Production verification remains the final release step after the deployment checkpoint propagates.

## Production verification

On September 22, 2026, the custom-domain release was verified with Chromium at 390 × 844. The public Organization Directory opened its filter panel and rendered the **Veterans service filters** heading without horizontal overflow. The private source-review route also returned crawler metadata of `noindex, nofollow`, keeping the review workflow out of search results. The source-review and conversion pages remain administrator-only; the live verification intentionally did not create a production listing or exercise an irreversible conversion action.

### Administrator conversion-route access check

The live `/admin/veterans-directory` route was opened in the available browser session on September 22, 2026. The session was unauthenticated and the application did not expose the queue or the conversion action; it rendered the ordinary signed-out site shell with **Sign In** instead. This confirms the route is access-controlled for a non-administrator. The conversion interface itself was previously covered locally in the administrator page contract and integration tests. A signed-in administrator must be used to inspect an approved submission’s destructive-capable conversion form in production; no such production conversion was created for verification.
