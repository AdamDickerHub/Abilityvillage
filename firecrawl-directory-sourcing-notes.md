# Firecrawl Directory Sourcing Notes

The private global discovery workflow uses Firecrawl Search to locate candidate professional and organization pages, then records only source-linked candidates for administrator review. Firecrawl’s official Search API supports location and country parameters, domain filters, and up to 100 results per query. [1]

The workflow is intentionally rate-limited and resumable. It uses unique candidate URLs and unique stored search queries to avoid duplicates, and it records every candidate as `pending_review`; no source is contacted and no listing is publicly published automatically.

For later source-page enrichment, Firecrawl’s official Scrape API can return markdown or schema-guided structured data. The documentation states that scrape requests consume credits, with additional charges for JSON/structured output. [2]

## Italy source expansion leads

- World Federation of Occupational Therapists lists the Italian Association of Occupational Therapists (A.I.T.O.) as Italy's member organization: https://wfot.org/member-organisations/italy-associazione-italiana-dei-terapisti-occupazionali
- European Disability Forum lists the Italian Disability Forum as an Italian disability representative organization: https://www.edf-feph.org/our-members/italian-disability-forum/
- Use these official or professional-body leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Netherlands source expansion leads

- World Federation of Occupational Therapists lists Ergotherapie Nederland as the Netherlands member organization: https://wfot.org/member-organisations/the-netherlands-ergotherapie-nederland
- European Disability Forum lists Ieder(in) as a Dutch umbrella organization of people with disabilities and chronic conditions: https://www.edf-feph.org/our-members/iederin/
- Use these professional-body and representative-organization leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Romania source expansion leads

- World Federation of Occupational Therapists lists the Professional Association of Occupational Therapists from Romania as its Romania member organization: https://wfot.org/member-organisations/romania-professional-association-of-occupational-therapists-from-romania
- European Social Network lists Romania's Professional Association of Social Assistance (ASSOC): https://www.esn-eu.org/members/professional-association-social-assistance-assoc
- Use these professional-body leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Sweden source expansion leads

- World Federation of Occupational Therapists lists the Swedish Association of Occupational Therapists as Sweden's member organization: https://wfot.org/member-organisations/sweden-swedish-association-of-occupational-therapists
- The Swedish Disability Rights Federation represents the Swedish disability movement: https://www.edf-feph.org/our-members/swedish-disability-rights-federation/
- Use these professional-body and representative-organization leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Romania final-gap leads

- EASPD Romania social care fact sheet notes licensed social-service providers and disability-focused services: https://easpd.eu/fileadmin/user_upload/Publications/easpd-romania_fact_sheet.pdf
- Global Directory records an independent-living provider with regional Romanian teams: https://rehab-lab.org/organizations/motivation-romania
- Preserve the official source URL for every candidate and keep all results in pending administrator review.

## References

[1]: https://docs.firecrawl.dev/api-reference/endpoint/search "Firecrawl Search API Reference"
[2]: https://docs.firecrawl.dev/features/scrape "Firecrawl Scrape Documentation"
