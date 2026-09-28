# Hub-Specific Partner With Us Pages — Verification

## Scope

This release extends the established public **Veterans Partner with Us** model to every other Ability Village Resource Hub. Each page is tailored to the decisions, access needs, safeguards, and public-information standards relevant to that hub. The existing Veterans page remains in place because it already has Veterans-specific review criteria and private Veterans directory intake.

A shared presentation component keeps the experience consistent while a typed profile registry supplies unique purpose statements, review questions, urgent-support boundaries, and public reference links for each hub.

## Public routes

| Resource Hub | Partner page | Tailored review focus |
|---|---|---|
| Parents | `/parents/partner-with-us` | Family-centered support, therapy transparency, school navigation, privacy and access |
| Caregivers | `/caregivers/partner-with-us` | Person-led care, respite, coordination, boundaries, and practical access |
| Funding & Grants | `/funding/partner-with-us` | Eligibility, funding accuracy, plain language, privacy, and financial boundaries |
| Education | `/education/partner-with-us` | IEP/504 and early-intervention accuracy, school choice, evidence, and family participation |
| Self-Advocates | `/self-advocates/partner-with-us` | Self-advocate leadership, informed choice, supported decision-making, rights, and inclusion |
| Housing | `/housing/partner-with-us` | Accessible housing, tenant rights, supported living, choice, and community connection |
| Foster Care | `/foster-care/partner-with-us` | Child safety, kinship connection, permanency, disability access, and trauma-informed practice |
| Dentistry | `/dentistry/partner-with-us` | Inclusive access, special-care communication, prevention, sedation transparency, and referral continuity |
| Advocates & Legal | `/advocates/partner-with-us` | Rights-support scope, education rights, legal boundaries, accommodations, and privacy |
| Assistive Technology | `/technology/partner-with-us` | User fit, AAC, safety, accessibility, privacy, repairs, cost, and continuity |
| Medical Tourism | `/medical-tourism/partner-with-us` | Travel accessibility, informed choice, records, care handoffs, complications, and accountability |
| Men’s Health | `/mens-health/partner-with-us` | Whole-person care, accessible mental and physical health support, prevention, and wellness |
| Women’s Health | `/womens-health/partner-with-us` | Reproductive and maternal-care scope, consent, disability access, trauma-informed care, and continuity |
| Volunteers | `/volunteers/partner-with-us` | Meaningful roles, accessibility, supervision, safeguarding, consent, and accountability |
| History | `/history/partner-with-us` | Age fit, evidence, multiple perspectives, child safety, access, and contributor rights |

## Navigation and discoverability

- A **Partner with us** callout now appears inside the hub Start Here navigation for every new route, with copy that names the relevant Resource Hub.
- The Medical Tourism Resource Hub receives the same entry point even though it is organized under the Resources navigation area.
- Each public partnership route provides crawler-visible page title, description, Open Graph/Twitter metadata, and canonical URL on first response.
- Every page states that review is **not** an endorsement, certification, guarantee, referral, or individualized professional advice.
- Each hub has its own urgent-support boundary and a direct crisis-and-safety support link.

## Research basis

The pages use the relevant public frameworks as transparent review context rather than as a universal scoring system. Examples include IDEA/Section 504 for Education, HUD fair-housing guidance for Housing, Child Welfare Information Gateway for Foster Care, ADA/AAPD special-care guidance for Dentistry, WHO/ASHA material for Assistive Technology, CDC travel-health guidance for Medical Tourism, and established public health and disability-rights resources for the health, advocacy, and caregiver hubs.

## Automated validation

Completed locally on September 28, 2026:

- `pnpm check` completed without TypeScript errors.
- Focused Vitest run passed: **5 files, 21 tests**.
- The suite checks all 15 new public routes, five tailored review areas and two questions per area, public reference links, route registration, hub navigation, crawler metadata, mobile overflow, and preservation of the existing Veterans partnership page.
- Browser checks loaded all 15 new partnership routes at **390 × 844** and verified no root horizontal overflow.
- Browser checks confirmed representative landing-page entry points for Parents, Education, Dentistry, and Medical Tourism.

## Visual review

Full-page preview review passed at:

- **1440 × 900:** Parents, Education, Dentistry, and Medical Tourism partnership pages, plus the Medical Tourism hub entry point.
- **390 × 844:** Caregivers, Housing, Assistive Technology, and Women’s Health partnership pages, plus the Dentistry hub entry point.

The hierarchy, scoped review cards, source links, crisis boundary, responsive grid collapse, and in-hub Partner with us callout were visible and readable in both layouts.

## Production verification

On September 28, 2026, the production custom domain was checked after edge propagation:

- All **15 new public partner routes** returned `200` with their hub-specific server-rendered title and canonical URL.
- A Chromium browser check loaded the Parents, Education, Dentistry, and Medical Tourism partner pages at **390 × 844**; each exposed the tailored review content and had no root horizontal overflow.
- The live Medical Tourism Resource Hub exposed its **Partner with us** entry point and linked to `/medical-tourism/partner-with-us`.
- The initial edge-propagation monitor saw mixed stale HTML/temporary 500 responses while the deployment was changing. A subsequent direct 15-route metadata sweep and final browser run passed after the deployment-success notification.

The hub partnership release is live and verified.
