# Firecrawl Directory Sourcing Notes

The private global discovery workflow uses Firecrawl Search to locate candidate professional and organization pages, then records only source-linked candidates for administrator review. Firecrawl’s official Search API supports location and country parameters, domain filters, and up to 100 results per query. [1]

The workflow is intentionally rate-limited and resumable. It uses unique candidate URLs and unique stored search queries to avoid duplicates, and it records every candidate as `pending_review`; no source is contacted and no listing is publicly published automatically.

For later source-page enrichment, Firecrawl’s official Scrape API can return markdown or schema-guided structured data. The documentation states that scrape requests consume credits, with additional charges for JSON/structured output. [2]

## Italy source expansion leads

- World Federation of Occupational Therapists lists the Italian Association of Occupational Therapists (A.I.T.O.) as Italy's member organization: https://wfot.org/member-organisations/italy-associazione-italiana-dei-terapisti-occupazionali
- European Disability Forum lists the Italian Disability Forum as an Italian disability representative organization: https://www.edf-feph.org/our-members/italian-disability-forum/
- Use these official or professional-body leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## References

[1]: https://docs.firecrawl.dev/api-reference/endpoint/search "Firecrawl Search API Reference"
[2]: https://docs.firecrawl.dev/features/scrape "Firecrawl Scrape Documentation"
