# Original-Site Migration Audit: SpecialNeeds.help to Ability Village

## Audit basis and limitation

The former `specialneeds.help` domain now redirects to Ability Village, so it cannot be crawled as a historical source. This audit uses the project’s preserved original-site inventories, `v1_gap_analysis.md` and `v1_v2_review.md`, together with the live Ability Village route registry. It distinguishes material that is **covered**, **partially covered**, **missing**, and **not appropriate to reproduce as a standalone page**.

## Findings

| Original material | Ability Village coverage | Migration decision |
|---|---|---|
| Professional, organization, and support-group discovery | `/directory`, `/professionals`, and `/support-groups` now cover the primary discovery experience. | Keep as covered; add only cross-links and moderated submission paths where needed. |
| Conferences and Zoom Q&A | General event calendar and submissions exist. | Cross-link virtual Q&A and conferences through `/events`; avoid duplicating a thin standalone calendar. |
| Financial benefits, grants, IEP, 504, crisis playbook, flyer, and life-stage core | Covered by dedicated funding, education, crisis, flyer, and playbook routes. | Keep existing richer Ability Village content and strengthen resource-library discovery. |
| Tax records and credits | No focused guide. | Add a practical, sourced tax-and-records guide under Resources and Funding. |
| Consolidated legal rights, IDEA compliance, national advocacy, and government contacts | Individual content exists across Advocate and Education pages, but no consolidated route. | Add a Legal & Advocacy Navigator that cross-links existing deep guides and official lookups. |
| Start Here and How to Use the Site | No dedicated onboarding routes. | Add a family-first Start Here guide and a short How to Use Ability Village guide. |
| Communication: S2C/RPM | No dedicated neutral communication-method guide. | Add an evidence-aware communication choices guide that prioritizes autonomy and clinical discussion. |
| Behavioral assessments | No focused family preparation guide. | Add a behavioral and developmental assessment preparation guide. |
| Community health centers | No focused low-cost-care guide. | Add a community health center and federally qualified health center guide. |
| Vocational, military, and career readiness playbooks | Existing Education, Veterans, and employment pages cover portions. | Add a unified readiness companion to cross-link existing employment, vocational, and Veterans resources. |
| Condition citations, printable sheets, and expanded source information | Resource packs and rich condition sections exist, but source transparency is uneven. | Add a shared source-and-print guidance baseline; prioritize content-specific citations over fabricated references. |
| Community walls and condition news | General Q&A and condition news infrastructure exist. | Do not create unmoderated condition walls; link condition pages to moderated Community Q&A instead. |
| Donation, payment, direct sponsorship transaction, and generic registration pages | Sponsorship and account paths exist; payment needs a separately approved implementation. | Do not reproduce payment or redundant registration surfaces in this migration. |

## Confirmed implementation set

The following verified missing guides will be added as data-driven public pages and linked from the relevant existing hubs and library:

1. **Start Here** — first steps after a new diagnosis or change in support needs.
2. **How to Use Ability Village** — directory, condition, hub, tool, and privacy orientation.
3. **Legal & Advocacy Navigator** — ADA, IDEA, 504, advocacy groups, and elected-official lookup pathways.
4. **Taxes, Credits & Records** — documentation-first tax planning guide with official resource links.
5. **Communication Choices Guide** — AAC, S2C/RPM, and shared decision-making guidance.
6. **Behavioral & Developmental Assessments** — preparation, questions, documentation, and follow-up.
7. **Community Health Centers** — low-cost primary and specialty care navigation.
8. **Readiness for Work, Career & Military Life** — cross-links to existing employment, vocational, transition, and Veterans content.

Each page will carry a clear scope note, link to the relevant existing Ability Village hub, and be added to the Parent Resource Library. No historical branding, obsolete links, unmoderated community features, fake reviews, or payment flow will be recreated.

## Initial official-source set

The Legal & Advocacy Navigator will link directly to the U.S. Department of Justice’s disability-rights overview, the U.S. Department of Education’s IDEA and Section 504 resources, and Congress.gov’s member lookup. These sources distinguish ADA civil-rights protections, IDEA special-education information, Section 504 protections in federally funded education programs, and official elected-representative contact lookup.

- ADA.gov disability rights guide: https://www.ada.gov/resources/disability-rights-guide/
- U.S. Department of Education IDEA information: https://sites.ed.gov/idea/
- U.S. Department of Education Section 504 information: https://www.ed.gov/laws-and-policy/individuals-disabilities/section-504
- Congress.gov member lookup: https://www.congress.gov/members/find-your-member

## Additional official-source set

- IRS disability information and accessible tax-preparation assistance: https://www.irs.gov/individuals/disability-information-for-individuals-businesses-and-partners-providing-services
- IRS disability and EITC information: https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/disability-and-the-earned-income-tax-credit-eitc
- CDC Learn the Signs. Act Early.: https://www.cdc.gov/act-early/about/index.html
- CDC autism screening and diagnosis overview: https://www.cdc.gov/autism/diagnosis/index.html
- HRSA Find a Health Center: https://findahealthcenter.hrsa.gov/
- ASHA AAC practice guidance: https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/
- ASHA facilitated communication position: https://www.asha.org/policy/ps2018-00352/
- ASHA Rapid Prompting Method position: https://www.asha.org/policy/ps2018-00351/
- Job Accommodation Network / ODEP resources: https://askjan.org/topics/odep.cfm
- VA Veteran Readiness and Employment: https://www.va.gov/careers-employment/vocational-rehabilitation/

## Implementation and validation record

All eight confirmed guides are now implemented as public Ability Village routes. They use a consistent educational scope notice, step-by-step content, source links where a guide relies on time-sensitive public information, and related Ability Village pathways. The Resource Library and Parent Resource Library list the guides; desktop and mobile navigation now use real routes for Start Here, Legal & Rights, and Communication Choices rather than unresolved resource anchors.

Browser regression exercised every new route at phone size and checked its heading, the cross-link panel, and a relevant next pathway. Desktop review confirmed the Start Here, Legal & Advocacy Navigator, and Communication Choices hero, information notice, and guide hierarchy. Phone review confirmed readable hero, breadcrumb, and guide entry layout for Start Here and Community Health Centers. The full migration guide browser test passes.

Final project validation completed with **39 test files and 100 tests passing**, including the original-site migration browser regression, condition-directory discovery, homepage map metrics, mobile navigation, and all existing guide workflows.
