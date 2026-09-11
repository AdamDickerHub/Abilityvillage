# Hub Local Discovery Empty-Search Audit

**Status:** completed September 11, 2026. This is a private operational record; it is not public directory content.

## Finding

All twelve current hub launchers send a multi-word phrase as one literal Directory free-text query. The public directory correctly performs professional-content-only matching, but its single `%phrase%` predicate requires those words to occur together in a provider name, specialty, description, service, condition, or category. None of the following literal phrases returned a Professional result when checked against the current directory database:

| Hub | Current literal query | Professional matches |
| --- | --- | ---: |
| Funding | disability benefits funding grants | 0 |
| Caregivers | caregiver respite support | 0 |
| Foster Care | foster care disability support | 0 |
| Medical Tourism | specialty care travel disability support | 0 |
| Assistive Technology | assistive technology evaluation | 0 |
| Advocates & Legal | disability rights advocacy legal aid | 0 |
| Housing | disability housing supported living fair housing | 0 |
| Parents & Families | pediatric disability support | 0 |
| Dentistry | sensory friendly special needs dentist | 0 |
| Education | special education IEP 504 advocates | 0 |
| Veterans | veteran disability VA claims PTSD support | 0 |
| Volunteers | disability organization volunteer opportunities | 0 |

The empty states do **not** establish that no potentially relevant records exist. Current professional categories include Disability Services (22,504), Official-source discovery (2,447), Visual Impairment (2,000), Mental Health (1,693), Occupational Therapy (1,129), Inclusive Dentistry (559), and Special Education (204). The literal phrases are therefore unsuitable as a coverage measure.

## Collection and Publication Guardrails

The Firecrawl configuration remains disabled. No crawl, scrape, import, or public listing creation was run for this audit. A future, bounded source-review process must operate per hub and jurisdiction, use public first-party or authoritative directory pages, capture the source URL and observed date, deduplicate against website/name/address, and create only private candidates or drafts. An administrator must verify provenance and approve a complete record before it can be public.

No visitor location, postal code, or coordinate data is part of this audit. A provider street address is not sufficient for a distance label without a public source URL documenting that address.

## Recommended Private Review Sequence

| Priority | Hub | Reason for review | Publication gate |
| --- | --- | --- | --- |
| 1 | Dentistry | Direct provider discovery requirement and New York focus | Provider name, specialty, street address, public source URL, and administrator approval |
| 2 | Caregivers | Immediate family navigation benefit; national direct sources are already linked separately | Provider/service scope, locality, source URL, and administrator approval |
| 3 | Education | Existing Special Education category can be reviewed for accurate local fit | Professional scope, school-service relevance, source URL, and administrator approval |
| 4 | Assistive Technology | Existing category search needs a precise source-backed candidate definition | Service scope, local availability, source URL, and administrator approval |
| 5 | Housing, Advocates, Foster Care, Veterans, Funding | High risk of implying legal, benefits, housing, or eligibility guidance without current local verification | Jurisdiction-specific authoritative source, scope, source URL, and administrator approval |
| 6 | Medical Tourism and Volunteers | Coverage needs separate safety and role-fit review | Public organization/provider source, current status, source URL, and administrator approval |

## Next Implementation Decision

Replace the current literal multi-word launch phrases with hub-specific discovery filters only after each has been evaluated for relevance. A broader phrase must not be substituted merely to avoid a zero-result screen. Where no verified local provider coverage exists, the hub should direct visitors to the relevant official or national source and state the coverage limitation plainly.
