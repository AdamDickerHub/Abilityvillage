# Ability Village Hub Ecosystem Gap Audit

## Executive assessment

> **The hub ecosystem is substantially complete.** The most valuable work is not creating more broad hubs; it is repairing two observed discovery defects and adding a few high-utility tools that reuse the existing guides, directory, and crisis-support foundation.

The review covered Parents & Families, Caregivers, Education, Funding, Advocates & Legal, Veterans, Foster Care, Self-Advocates, Assistive Technology, Housing, Dentistry, Medical Tourism, Men’s Health, and Women’s Health. Route declarations, current public navigation, representative desktop pages, hub resource paths, practical tools, crisis connections, resource packs, and cross-hub entry points were examined.

| Finding | Assessment | Recommendation |
|---|---|---|
| Major family, advocacy, care, education, housing, technology, dental, travel, and veteran pathways | **Strong existing coverage** | Do not duplicate these hubs or rebuild their core guide inventories. |
| `/health/womens` | **Observed 404**; the canonical live route is `/womens-health` | Add compatibility redirects for `/health/womens` and `/health/mens`, then add a route regression. |
| Floating Ask AI control | **Observed overlap** with a contextual Parents guided-start action at desktop width | Reposition or collision-detect the global control so it cannot cover hub CTAs. |
| Hub navigation | **Generally strong** | Continue using contextual guided-start cards and related-resource panels rather than adding more main navigation items. |

## What is already complete enough

The following areas have enough substantive structure to avoid net-new umbrella hubs at this time:

| Hub area | Existing practical foundation |
|---|---|
| Parents & Families | Newly diagnosed, education, therapy, benefits, emotional support, sibling and single-parent support, resource pack, action tools, and directory connections. |
| Caregivers | Respite, burnout, legal planning, benefits, technology, and caregiver resource pathways. |
| Education | Early intervention, IEP/504, assessments, school options, college, vocational, homeschooling, international rights, checklists, and a resource pack. |
| Advocates & Legal | IEP advocacy, ADA/504/IDEA, employment and housing rights, legal aid, international rights, IEP analysis, representative finder, and resource pack. |
| Veterans and Foster Care | Deep topic subpages, crisis pathways, benefits or placement support, resource packs, and audience-specific planning. |
| Housing, Dentistry, Assistive Technology, and Medical Tourism | Dedicated landing pages, topic subpages, provider or directory pathways, and safety boundaries where appropriate. |
| Self-Advocates and health hubs | Rights, wellbeing, support, crisis or safety pathways, and related guide connections. |

## Recommended next work

| Priority | Addition or repair | Why it is a genuine gap | Smallest safe scope |
|---|---|---|---|
| **P0** | Health-route compatibility redirects | A representative audit route at `/health/womens` reaches a 404 while the canonical route is `/womens-health`. Old shared links should not dead-end. | Redirect `/health/womens` → `/womens-health` and `/health/mens` → `/mens-health`; test both routes. |
| **P0** | Global floating-control collision repair | The desktop review shows the Ask AI control covering a contextual hub CTA. This can prevent a family from using a primary support path. | Give the control a non-overlapping safe zone or compact it when near actionable cards; test desktop and phone. |
| **P1** | Accessible healthcare appointment-preparation worksheet | The health hubs explain access and safety well, but a reusable printable tool for appointment accommodations, communication needs, questions, records, and follow-up would close the action gap. | Browser-private, printable worksheet linked from Women’s Health, Men’s Health, Dentistry, Medical Tourism, Caregivers, and technology. |
| **P1** | Benefits documentation and appeal-readiness toolkit | Benefits guides are strong, but a single place to organize documents, deadlines, denial notices, and appeal questions would turn information into an action path. | Local-only checklist and print view; link to existing benefits, funding, advocate, education, and caregiver guides. Do not provide legal advice or eligibility decisions. |
| **P2** | Transition-pathway discovery card | Adult-transition content already exists in the transition playbook, timeline, housing, education, and future-planning pages, but it is spread across locations. | A shared “Preparing for adulthood?” pathway card that surfaces existing resources from Parents, Self-Advocates, Education, Housing, and Funding; do not build a duplicate hub. |
| **P2** | Hub-source maintenance register | High-impact guides rely on external agencies and program links that change. Existing review infrastructure can surface hub-specific source checks. | Administrator-only register with source owner, last review date, and manual review status; no automatic publishing. |

## Items not recommended now

The audit does **not** recommend a new broad Medical Tourism, Dentistry, Housing, transition-to-adulthood, or benefits hub. Each already has a dedicated route or robust connected coverage. A new umbrella page would risk duplicate guidance, fragment discovery, and increase ongoing source-maintenance burden.

The better strategy is to add a small number of action tools, improve route compatibility, and connect existing assets at the moment a visitor needs them.
