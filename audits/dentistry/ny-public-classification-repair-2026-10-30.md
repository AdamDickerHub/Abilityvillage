# Pediatric Dental Group of New York — Public Classification Repair

**Checked:** 30 October 2026 (UTC)

The public New York Dentist + Cerebral Palsy filter returned zero Dentist records despite the reviewed Pediatric Dental Group of New York practice listing (public listing #504372) being published with a source-backed practice-level cerebral-palsy claim and address evidence.

**Cause:** The original review-to-public conversion classified a `practice_facility` as `Organization / Dental practice`, while the public Dentist filter deliberately accepts only exact Dentist classifications.

**Completed correction:** Through the admin-only `REPAIR CLASSIFICATION` confirmation, the existing reviewed listing's public type, category, and specialty were updated to `Professional / Dentist`. The condition evidence, address evidence, insurance, availability, accommodation, sedation, hospital-privilege, and care-fit claims were not altered.

**Evidence retained:** The practice-level cerebral-palsy source and separate numbered-address evidence already passed the two-stage review and publication workflow. The correction is a classification repair, not a new clinical claim or source-data intake.

**Live verification:** The public New York + Dentist + Cerebral Palsy filter returned Pediatric Dental Group of New York as its one matching dentist record immediately after the correction.
