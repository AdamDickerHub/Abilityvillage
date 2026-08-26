# New York Special-Needs Dentistry Discovery Record

## Discovery boundary

This collection is **review-first**. Firecrawl search results and provider pages create only private `global_discovery_candidates` records. A candidate cannot appear in the public directory until an administrator creates a private editable draft and completes the existing final publication decision.

## Firecrawl method

The official Firecrawl Search endpoint accepts web queries and can return result URLs, titles, and descriptions. Its optional scrape formats can return page markdown for source verification. This project will use broad New York and city-focused queries to identify candidate practices, then inspect source pages before recording only provider-published facts. [1]

## Service information rules

Each candidate summary may state only facts supported by a source page. The collection distinguishes these values:

| Field | Recorded only when the source supports it | Fallback when absent |
| --- | --- | --- |
| Special-needs experience | Explicit special-needs, disability, autism, developmental-disability, or special-care statement | "Not stated on reviewed source" |
| Sedation | Specific published option such as nitrous oxide, oral sedation, IV sedation, or general anesthesia | "Not stated on reviewed source" |
| Oral surgery | Explicit oral-surgery, hospital dentistry, extraction, or surgical service statement | "Not stated on reviewed source" |
| Intake or wait time | A clearly published new-patient, referral, wait-list, or scheduling statement | "Not published — call to ask" |

## Initial query coverage

The New York batch will use statewide, New York City, Long Island, Hudson Valley, Capital Region, Central New York, and Western New York query variants. Duplicate URLs are removed before private records are created.

## Reference

[1] [Firecrawl Search API documentation](https://docs.firecrawl.dev/api-reference/endpoint/search)
