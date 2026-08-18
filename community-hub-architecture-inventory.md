# Ability Village Community Hub Architecture Inventory

**Prepared:** August 18, 2026  
**Scope:** The current 15 Community hubs only. This is an inventory and roadmap; it does **not** authorize replacing existing pages or redesigning the wider Ability Village site.

> **Core finding:** Ability Village has substantial hub content, tools, and cross-links already. The principal problem is not an absence of material; it is that discovery is inconsistent and several source-of-truth surfaces describe an older 11-hub architecture. The recommended first move is to centralize the hub registry and organize existing resources before creating new tools or subpages.

## 1. Canonical Hub Architecture

The public Community registry currently defines **15** hubs in this order: Parents & Families, Caregivers, Funding & Grants, Education, Self-Advocates, Housing, Foster Care, Dentistry, Advocates & Legal, Veterans, Assistive Technology, Medical Tourism, Men’s Health, Women’s Health, and Volunteers.

| # | Hub | Current strengths | Primary architecture opportunity |
|---:|---|---|---|
| 1 | Parents & Families | Diagnosis, education, financial, puberty, planning, and family resources are already broad. | Reorganize existing content around a clearer parent journey and topic-level navigation. |
| 2 | Caregivers | Respite, wellbeing, benefits, support groups, financial help, and local-help pathways are rich. | Turn existing sections into a persistent care-coordination navigation model. |
| 3 | Funding & Grants | Existing funding routes, grants, benefits, appeal readiness, and planning links provide a strong base. | Build a non-determinative funding finder that routes to existing official sources and current pages. |
| 4 | Education | IEP, 504, transition, school questions, IEP analysis, preparation, and resource packs already exist. | Organize by life stage and workflow; surface templates and existing tools as a coherent toolkit. |
| 5 | Self-Advocates | Rights, work, housing, benefits, and directory pathways already exist. | Add topic-level discovery for decision-making, healthcare, money, relationships, and independent living. |
| 6 | Housing | Housing types, funding, fair housing, waitlists, modifications, and multiple subpages are present. | Add a structured comparison and planning experience that reuses current program and resource links. |
| 7 | Foster Care | Placement, legal, trauma, financial, organizational, and resource-pack content is robust. | Improve orientation around placement stage and responsible parties without rebuilding source pages. |
| 8 | Dentistry | Preparation, sensory care, sedation, insurance, country guidance, and directory paths are present. | Consolidate the existing visitor-preparation workflow and reinforce dentist discovery. |
| 9 | Advocates & Legal | Rights, IEP advocacy, laws, legal help, appeal readiness, and resource packs are established. | Organize around visitor problems and reusable preparation templates. |
| 10 | Veterans | Benefits, crisis, claims, housing, employment, caregiving, and crisis planning are deep. | Preserve depth; improve subtopic navigation and first-step routing only. |
| 11 | Assistive Technology | AAC, hearing, vision, mobility, apps, funding, resource packs, and specialist paths exist. | Add a functional-needs guide that organizes existing categories, trial, funding, and state-program routes. |
| 12 | Medical Tourism | Travel planning, accessibility, records, aftercare, and safety checklists are established. | Package existing planning guidance into a print-friendly travel packet and clearer service pathways. |
| 13 | Men’s Health | Preventive care, wellbeing, life transitions, visit preparation, safety, and condition links exist. | Improve topic navigation and selective geographic discovery without overextending clinical claims. |
| 14 | Women’s Health | Accessible care, autonomy, safety, wellbeing, condition links, and official starting points exist. | Improve topic navigation and regional resource discovery with clear informational limits. |
| 15 | Volunteers | Roles, getting-started guidance, organizations, and directory shortcuts are present. | Add filters for format, commitment, skill, and accessibility before creating new content. |

## 2. Confirmed Consistency Issues

| Surface | Current state | Required cleanup |
|---|---|---|
| Community registry and live menu | The shared registry contains 15 public hubs. | Treat this registry as the canonical source of truth. |
| Public fact sheet | It still describes 11 hubs and omits Medical Tourism, Men’s Health, Women’s Health, and Volunteers. | Update the statistic, list, metadata description, and visible About copy together. |
| Fact-sheet JSON-LD | Its `AboutPage` description repeats the older 11-hub count. | Update this structured-data description with the fact-sheet copy. |
| Sitemap | Eleven core hubs plus both health hubs are present; `/medical-tourism` and `/volunteers` are absent from the current static registry. | Add both canonical hub routes and validate all 15 against the sitemap in regression coverage. |
| Marketing and About copy | The fact sheet is the confirmed outdated public surface. | Run a follow-up text scan after the registry is centralized; do not hand-edit counts in scattered components. |

The cleanup should use **one shared public hub registry** for the Community menu, homepage finder, fact sheet, sitemap generation, and any hub-count marketing copy. This prevents the architecture from drifting again.

## 3. Preservation-First Hub Framework

The current global header, brand, directory, typography, and visual identity should remain in place. Each hub can then operate as a structured mini-site using the following framework.

| Hub layer | Purpose | Preservation rule |
|---|---|---|
| Hero and Explore this hub panel | Communicate audience, purpose, and direct section navigation. | Retain the existing hero system and the recently standardized hub-specific anchor panel. |
| Secondary hub navigation | Give one- or two-click access to major topic groups and mature subpages. | Surface existing guides and pages before adding destinations. |
| Start Here | Offer a recommended sequence for new visitors. | Route to existing guides, directory searches, tools, and resource packs. |
| Most-used resources | Make tools, checklists, templates, and downloads visible above deep narrative content. | Reuse current protected downloads and browser-local tools. |
| Find Help | Connect to relevant directory, organization, professional, and support-group paths. | Preserve country, condition, and category context in directory links. |
| Geographic resources | Present official U.S., Canada, UK, Australia, and international pathways where the topic varies. | Use official source links and review dates; do not make eligibility or availability claims. |
| Related hubs | Prevent silos and guide visitors to adjacent topics. | Use the canonical registry and the existing related-resource components. |

## 4. Priority Tool Architecture

The following recommendations are **decision-support and routing tools**, not legal, medical, financial, housing, or eligibility determinations.

| Priority hub | Recommended first tool | Reuse first | Safety and source boundary |
|---|---|---|---|
| Funding & Grants | **Funding Pathway Finder**: asks non-sensitive location and life-context questions, then creates a checklist of current Ability Village guides plus official next links. | Existing benefits calculator, grants routes, waivers, ABLE/trust pages, appeal readiness, resource packs, and geographic funding pages. | USAGov’s disability benefit finder itself states that results are not an application and directs people to agencies to apply; Ability Village should do the same.[1] |
| Education | **Education Meeting & Transition Toolkit**: a launcher for existing IEP prep, IEP analysis, 504, school questions, accommodations, transition, and printable resources. | IEP Meeting Prep Wizard, Rate My IEP, school and therapist question checklists, transition timeline, school crisis plan, and Education resource pack. | Postsecondary adjustment requirements and documentation practices differ from school-age processes and can vary by institution; the tool must organize questions and records, not determine rights or accommodations.[2] |
| Housing | **Living Arrangement & Funding Planner**: compares user-selected priorities, records questions, and points to existing housing, funding, fair-housing, and local-agency paths. | Housing type pages, Section 8, supported living, group homes, modifications, veterans, international pages, housing resource pack, and appointment-preparation patterns. | HUD programs are locally administered, application documents and waitlists vary, and availability is not predictable; the planner must link to local official pathways rather than score eligibility or units.[3] |
| Assistive Technology | **Functional Needs Guide**: starts with a goal such as communication, vision, hearing, mobility, learning, self-care, or environmental control; then surfaces existing category guides, questions, funding, and state AT program routes. | Existing AAC, hearing, vision, mobility, apps, school, funding pages, resource pack, specialist directory path, and appointment preparation. | State AT Programs can provide demonstrations, loans, reuse, financing, training, and information; the guide should support exploration and referrals, not prescribe devices.[4] |

## 5. Phased Implementation Roadmap

### Phase A — Source-of-Truth Cleanup and Navigation Contract

Centralize the 15-hub registry for all public surfaces. Update the fact sheet, its structured data, and the sitemap; add missing Medical Tourism and Volunteers sitemap routes. Define a reusable secondary-navigation data contract for hubs so existing link groups, page stages, and resources can be surfaced consistently. This is a small, low-risk release and should precede any major new tool work.

### Phase B — Information Architecture for the Four Priority Hubs

Reorganize **Funding, Education, Housing, and Assistive Technology** around their existing assets. Each hub should gain a stable secondary navigation, a Start Here route, a visible tools-and-downloads strip, and contextual Find Help links. Do not create new narrative pages until the audit confirms that an existing guide cannot serve the need.

### Phase C — One Tool at a Time, Starting with Funding

Implement the Funding Pathway Finder first, using only non-sensitive questions and official external links. Follow with the Education Meeting & Transition Toolkit, Housing Living Arrangement & Funding Planner, and Assistive Technology Functional Needs Guide. Each tool should be browser-local by default, printable where useful, and explicitly informational.

### Phase D — Apply the Framework to the Remaining Eleven Hubs

Use the same secondary-navigation and resource-discovery pattern for the other hubs, starting with the strongest existing content. The work should be a routing and discoverability pass, not a content rewrite. Add a new page only when the inventory documents a genuine gap and a reviewable source plan exists.

### Phase E — Governance and Ongoing Review

Give administrators an inventory view showing hub coverage, link health, source-review date, geographic scope, tools, downloads, and content ownership. Use the shared registry as the only place where hub count and order are maintained. Review high-stakes sources individually, without automated content publication.

## 6. Approval Gate Before Implementation

No broad hub redesign or content replacement has been performed as part of this inventory. The recommended next approval is:

> **Approve Phase A and Phase B only:** synchronize the public 15-hub architecture, repair count and sitemap inconsistencies, and reorganize the four priority hubs around existing assets. Review those results before approving any new decision-support tool.

## References

[1]: https://www.usa.gov/benefit-finder/disability "USAGov — Benefit finder: disability"
[2]: https://www.ed.gov/teaching-and-administration/supporting-students/transition-of-students-with-disabilities-to-postsecondary-education-a-guide-for-high-school-educators "U.S. Department of Education — Transition of Students With Disabilities to Postsecondary Education"
[3]: https://www.hud.gov/helping-americans/housing-choice-vouchers-tenants "HUD — HCV Applicant and Tenant Resources"
[4]: https://acl.gov/programs/assistive-technology/assistive-technology "Administration for Community Living — Assistive Technology"
