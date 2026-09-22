# School Safety & Emergency Planning Guide — Verification

## Scope and placement

The two supplied Ability Village source guides were incorporated into a new **School Safety & Emergency Planning** guide within the Education Resource Hub. This placement is appropriate because the material focuses on school procedures, family-school coordination, individualized accessibility, drills, reunification, and return to learning. The resource is safety-separated and explicit that it is not an emergency operations plan or a substitute for local responder instructions.

## Public guide structure

The public page at `/education/school-safety-emergency-guide` includes a family and student pathway, a disabled/neurodivergent/individual-support pathway, plain-language school emergency terms, accessible reporting without stigma, trauma-informed drill preparation, individual emergency support-plan questions, reunification, and recovery. It includes immediate 911 guidance, 988 crisis support, and clear instruction to follow local school and first-responder directions.

The guide preserves the source material’s central safeguards: disability-related behavior is not a violence profile; student support plans should be based on function rather than diagnosis; communication devices, mobility equipment, medication, and sensory supports should remain available whenever safely possible; and drills should be predictable and developmentally appropriate.

## Printable documents

Both supplied documents were converted to PDFs and hosted on the primary Ability Village site:

| Printable | Availability |
|---|---|
| Family and Student Guide | Linked from the public web guide as **Family & student PDF** |
| Disability and Individual Support Needs Guide | Linked from the public web guide as **Individual-support PDF** |

## Discovery and metadata

The guide is connected from the Education Resource Hub’s primary school-safety callout, the Education guide library, and the Resources & Guides library. The prior Education Hub callout had pointed to an unavailable route; it now leads to this working guide. Server-rendered crawler metadata provides the route-specific title, description, and canonical URL before the client application loads.

## Validation

On September 22, 2026:

| Check | Result |
|---|---|
| TypeScript | `pnpm check` passed with no errors. |
| Focused source, discovery, and safety-contract tests | 4 tests passed. |
| Browser coverage | 2 tests passed, including the mobile guide path and corrected Education Hub callout. |
| Existing Education support regression | 3 tests passed. |
| Crawler metadata suite | 9 tests passed. |
| Desktop visual review | The guide maintains a clear dark safety header, explicit urgent-action panel, readable planning sections, printable-guide actions, and calm visual hierarchy. |
| 390 × 844 phone review | Cards and planning sections stack vertically; the focused browser test confirmed no horizontal overflow. |

Production verification is the remaining release step.
