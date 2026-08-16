# AI Search Insights CSV Export Verification

## Administrator dashboard review

The administrator-only **AI Search Insights** tab was reviewed at a desktop viewport. The private-planning notice is visible before the insight records, and the status selector plus **Export CSV** action are presented together in the Recent Search Insights header.

The control communicates that exports are limited to the selected status, capped at 1,000 records, and exclude visitor identifiers. The dashboard continues to show individual insight review states and private notes; no public content or visitor-facing workflow exposes the export.

## Safeguards confirmed

- The export procedure is restricted to administrators.
- The generated CSV includes search demand, route outcomes, result counts, insight status, private review notes, and retention-review timing.
- User IDs, session IDs, regions, and generated response text are not exported.
- Spreadsheet formula-leading values are neutralized before CSV generation.
