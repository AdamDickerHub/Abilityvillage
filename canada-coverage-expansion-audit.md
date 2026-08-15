# Canadian Coverage Expansion Audit

## Official source basis

The public Canada Benefits by Province & Territory guide uses the official government or health-authority links defined in `shared/canadaResources.ts`. Each regional card contains a benefits/financial-support route and a separate local service-navigation route for Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Northwest Territories, Nunavut, Ontario, Prince Edward Island, Quebec, Saskatchewan, and Yukon.

The source research used official public sites, including [Government of Canada disability rights](https://www.canada.ca/en/canadian-heritage/services/rights-people-disabilities.html), [Ontario disability support](https://www.ontario.ca/page/ontario-disability-support-program), [British Columbia disability assistance](https://www2.gov.bc.ca/gov/content/family-social-supports/services-for-people-with-disabilities/disability-assistance), [Alberta disability financial assistance](https://www.alberta.ca/financial-assistance-for-people-with-disabilities), [Quebec social assistance and solidarity](https://www.quebec.ca/en/family-and-support-for-individuals/social-assistance-social-solidarity), and corresponding province/territory source links embedded in the guide.

## Private discovery intake

On August 15, 2026, an official-source search intake created **28 private pending-review candidates** for AB, BC, MB, NB, NL, NS, NT, NU, ON, and PE. The search provider rate-limited the remaining QC, SK, and YT source searches; those regions remain visible in the admin coverage panel as coverage/research gaps and can be retried later.

The rate-limit-safe retry completed on August 15, 2026. It added **3 private pending-review candidates for Quebec**, **3 for Saskatchewan**, and **2 for Yukon**. The review queue now contains **36 pending-review candidates across all 13 Canadian provinces and territories**. The public Canadian directory remains at **26 listings**, confirming that the retry created no public listing and performed no contact action.

| Record type | Count after intake | Public effect |
|---|---:|---|
| Existing Canadian directory listings | 26 | Unchanged |
| Private pending-review candidates | 28 | Not public, not contacted, not imported |
| Reviewed/dismissed candidates | 0 | No listing action taken |

## Safeguards

The `canadian_discovery_candidates` table is separate from `directory_listings`. Discovery creates only `pending_review` records. The administrator can mark a candidate reviewed or dismissed, but neither action creates a listing, contacts an organization, or publishes a record. Any future public listing requires the site’s separate, deliberate approval workflow.

## Visual verification and follow-up

The public Canada Benefits by Province & Territory page was visually verified at desktop width: all 13 province/territory cards, jurisdiction labels, official benefits links, local-service routes, print control, crisis strip, and footer rendered correctly.

The administrator coverage page correctly displayed 28 private pending-review candidates and its review-only controls. Its top public-coverage tiles, however, displayed zero counts despite the map’s live Canadian directory totals. This is a dashboard aggregation issue—not a directory or map-data issue—and is being reconciled to the same canonical Canadian map metric contract before publication.

The reconciliation is complete. The dashboard now uses the directory `type` field—the same canonical classification used by the map—rather than the imported topical `category` field. Visual verification shows **1 current Canadian professional**, **24 current Canadian organizations**, and **28 private candidates awaiting review**. Province cards now match those live totals (for example, Alberta: 0 professionals / 1 organization; British Columbia: 0 professionals / 4 organizations; Manitoba: 0 professionals / 3 organizations). The remaining unmatched Canadian record has no province value and is intentionally excluded from province totals while remaining in the national map total.
