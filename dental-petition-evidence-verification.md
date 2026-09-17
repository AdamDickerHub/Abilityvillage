# Dental Petition Evidence Statistics — Local Verification

## Scope

The Dental Access for Every Ability petition at `/petiton_for_dental_care` now includes a dedicated evidence section with source-scoped public-health, peer-reviewed, and professional-policy findings. The supplied wording was reviewed before publication so that broad, unsupported claims were not presented as universal facts.

## Evidence presented

| Finding shown | Scope retained on page | Reference |
|---|---|---|
| **30.2%** of adults reporting a disability said the dental office where they receive care did not provide special help and/or accommodations. | CareQuest Institute's State of Oral Health Equity in America survey. | CareQuest Institute, 2025 report using 2024 survey data. |
| **20%** of children with special health care needs had an unmet dental need. | Massachusetts survey of 1,128 children; the section does not generalize this as a global estimate. | Nelson et al., *Pediatric Dentistry*, 2011. |
| **10% / 70%** of surveyed general dentists reported treating patients with special health care needs often/very often or rarely/never, respectively. | Survey figures cited by the AAPD's transition policy; the page does not describe them as a current universal rate. | American Academy of Pediatric Dentistry, revised 2016 policy. |
| Adult transition barrier | The page states that moving from pediatric to adult dental care at the age of majority can be challenging and attributes provider-preparation concerns to the AAPD policy. | American Academy of Pediatric Dentistry, revised 2016 policy. |

Each reference opens the cited source in a new tab. The section explicitly explains that findings retain their original population and context rather than being presented as universal rates.

## Automated validation

On September 17, 2026, TypeScript validation completed with no errors. The focused Vitest suites `server/dentalAccessCampaign.test.ts` and `server/dentalAccessFormFlow.test.ts` passed **10 tests**. The browser coverage verifies the evidence heading, all three figures, direct CareQuest/PubMed references, desktop visibility, and no horizontal overflow at a 390 px viewport.

## Preview review

Preview screenshots were captured at 1440 × 900 and 390 × 844. They confirm the petition's existing page shell, navigation, hero treatment, supporter callout, and mobile menu remain intact after the content addition. The dedicated browser test scrolls to the dynamically rendered evidence section before checking its desktop and phone layout, because the static screenshot tool captures initial page position before client-side hash anchoring completes.

## Browser environment note

The separate persistent Sandbox browser returned a blank document for the temporary preview URL without console output. This browser-specific preview limitation was not used as evidence of a site defect because the WebDev screenshot tool rendered the page successfully and the local Chromium browser suite exercised the evidence section directly at `http://localhost:3000`.

## Production verification

On September 17, 2026, the production custom-domain route `https://abilityvillage.com/petiton_for_dental_care` was rendered in Chromium at both 1440 × 900 and 390 × 844. The live page exposed the **“The dental-access gap is documented—and solvable.”** heading, all three source-scoped values (**30.2%**, **20%**, and **10% / 70%**), and all three reference links. The CareQuest and PubMed links matched the intended source URLs. At 390 px, the evidence heading remained visible and the page had no horizontal overflow.
