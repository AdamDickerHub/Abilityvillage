# Ability Village Support Hubs Migration Manifest

**Scope:** Reorganize access to the established Resource Hubs without deleting, renaming, or moving their existing public roots and published guides.

## Migration rules

1. **Keep canonical hub roots and published guides.** Existing routes continue to be the authoritative homes for their content.
2. **Add a five-group discovery layer rather than duplicate hub content.** The new `/hubs` directory and the **Support Hubs** navigation panel link into existing hubs.
3. **Use three practical choices per hub.** Each Hub uses a shared task-pathway component or an equivalent hub-level pathway block; links resolve to published resources or to the existing hub root when an internal section is not a stable public route.
4. **Do not manufacture specialty content.** Requested but incomplete areas are framed as an editorial-review need, not as a completed service, provider, grant, legal, or clinical resource.
5. **Keep crisis and safety routes distinct.** Discovery pages link to existing crisis/safety support rather than embedding time-sensitive hotline or emergency guidance in general hub cards.
6. **Keep original surfaces discoverable.** Home, desktop/mobile navigation, footer, breadcrumbs, direct URLs, and the existing Hub pages remain usable; the Support Hubs directory is an additional organizing layer.

## Hub inventory and action mapping

| Life-area group | Established hub | Canonical root retained | Existing primary content | Migration action |
|---|---|---:|---|---|
| Family & Everyday Support | Parents Resource Hub | `/parents` | Family start paths, early intervention, school and therapy guides | Retain parent guides; expose family question, local parent support, and practical-tool tasks. |
| Family & Everyday Support | Caregivers Resource Hub | `/caregivers` | Family caregiving, burnout, respite, planning tools | Retain private planning tools and public guides; expose daily support, respite, and planning tasks. |
| Family & Everyday Support | Foster Care Resource Hub | `/foster-care` | Foster parent preparation, disability-informed care, transition guides | Retain existing preparation and transition routes; expose fostering, child support, and transition tasks. |
| Learning, Rights & Future Planning | Education Resource Hub | `/education` | Evaluation, IEP/504, school choices, learning supports | Retain education guides and school tools; expose evaluation, meeting preparation, and school-options tasks. |
| Learning, Rights & Future Planning | Funding & Grants Resource Hub | `/funding` | Benefits, grants, country pathways, savings and planning | Retain existing benefits and grant routes; expose country benefits, application preparation, and planning tasks. |
| Learning, Rights & Future Planning | Self-Advocates Resource Hub | `/self-advocates` | Rights, employment, housing, healthcare and voting | Retain self-advocacy guides; expose self-defined needs, accommodations, and adult-life/peer tasks. |
| Learning, Rights & Future Planning | Advocates & Legal Resource Hub | `/advocates` | Advocacy, legal navigator, IDEA/ADA/504 information | Retain plain-language and legal-aid paths; expose issue framing, request preparation, and legal-aid tasks. |
| Learning, Rights & Future Planning | Veterans Resource Hub | `/veterans` | Transition, benefits, health, housing, family and state resources | Retain Veterans library and directory paths; expose transition, everyday support, and family/civilian-transition tasks. |
| Health & Wellbeing | Dentistry Resource Hub | `/dentistry` | Inclusive dentistry, sensory supports, sedation, insurance | Retain dental discovery and guides; expose visit preparation, provider search, and coverage-question tasks. |
| Health & Wellbeing | Women’s Health Resource Hub | `/womens-health` | Accessible care, postpartum support, wellbeing and safety | Retain Women’s Health, PSI and postpartum routes; expose accessible care, postpartum, and wellbeing/safety tasks. |
| Health & Wellbeing | Men’s Health Resource Hub | `/mens-health` | Accessible care, wellbeing, safety and life-stage support | Retain Men’s Health and crisis routes; expose health-visit, wellbeing, and life-stage tasks. |
| Health & Wellbeing | Medical Tourism Resource Hub | `/medical-tourism` | Care-travel preparation, verification, continuity and return planning | Retain planning routes; expose fit, verification, and aftercare/continuity tasks. |
| Access & Independent Living | Housing Resource Hub | `/housing` | Supported living, accessibility, funding and waitlist guidance | Retain housing guides; expose living options, waitlist/funding questions, and home-access tasks. |
| Access & Independent Living | Assistive Technology Resource Hub | `/technology` | AAC, mobility, hearing, vision, apps and funding | Retain assistive-technology guides; expose task needs, trials/comparison, and funding/specialist tasks. |
| Community & Participation | Volunteers Resource Hub | `/volunteers` | Volunteer roles, applications, training and organization review | Retain volunteer application workflow; expose role fit, opportunity search, and safe application tasks. |
| Community & Participation | History Resource Hub | `/history` | Child-friendly history lessons, activities, stories and books | Retain published history learning routes; expose guide selection, shared learning, and activity/book tasks. |

## Added discovery surfaces

| Surface | Purpose | Canonical path |
|---|---|---|
| Support Hubs directory | Five-group, 16-hub index with three task shortcuts and related-hub links | `/hubs` |
| Support Hubs header panel | Desktop and mobile life-area browse menu | `/hubs` |
| Community & Participation page | Practical entry to volunteering, peer connection, civic participation, accessible activities, history, and events | `/community-participation` |
| Hub task pathways | Consistent “choose your next practical step” card pattern on shared and specialized hub pages | Existing hub roots |
| On-this-hub navigation | Sticky, keyboard-reachable topic links generated from the published hub’s existing headings; it adds wayfinding without moving content | Existing hub roots |

## Validation checklist

- All 16 canonical hub roots remain mapped in the shared architecture.
- All new task links use an existing route or fall back to the existing hub root rather than an unverified new content page.
- All 16 canonical hub landings render three practical task cards and their own mobile-safe, sticky “On this hub” navigation; the Medical Tourism root uses the same navigation explicitly despite its Resources section classification.
- The Support Hubs directory, Community & Participation page, desktop navigation, mobile navigation, footer, Home pathways, metadata, and direct gardening route are covered by focused automated checks.
