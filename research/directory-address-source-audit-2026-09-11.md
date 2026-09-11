# Directory Address and Source URL Audit

## Scope

This audit reviewed the live `directory_listings` rows whose type is **Professional**. It is a publication-safety inventory rather than a claim that an imported address is accurate. A card becomes eligible to display a street address or a calculated distance only when it has both a numbered published street address and a public source URL; a distance additionally requires coordinates recorded as derived from that same address.

## Current coverage

| Measure | Count | Interpretation |
|---|---:|---|
| Professional records | 31,489 | Current professional directory population reviewed. |
| Records with a numbered address and a public source URL | 0 | No professional card is eligible for a source-backed street-address display. |
| Records ready for a source-backed distance label | 0 | No professional card is eligible for a calculated distance label. |

## Priority review groups

| Category | Professional records | Numbered addresses | Public source URLs | Review priority |
|---|---:|---:|---:|---|
| Disability Services | 22,504 | 22,504 | 0 | High-volume provenance review. |
| Visual Impairment | 2,000 | 2,000 | 0 | High-volume provenance review. |
| Mental Health | 1,693 | 1,693 | 0 | High-volume provenance review. |
| Occupational Therapy | 1,129 | 1,129 | 0 | High-volume provenance review. |
| Inclusive Dentistry | 559 | 495 | 0 | Highest priority for the requested Dental Professionals distance experience. |
| Physical Disability | 418 | 418 | 0 | Follow after the high-volume categories. |
| Physical Therapy | 379 | 379 | 0 | Follow after the high-volume categories. |
| Special Education | 204 | 204 | 0 | Follow after the high-volume categories. |

## Required review workflow

Each record should be checked against a direct public source before it can be made distance-eligible. The reviewer should record the source URL, verify that the source publishes the same provider name and street address, and cache coordinates only from that approved published address. Records without a clear public source should remain location-scoped but should not display a street address or distance. Candidate records remain private until administrator approval; no bulk auto-publication or nationwide crawl is authorized by this audit.
