# Editorial gap register

**Status:** evidence-led backlog for editorial, factual, product, and implementation review. It does not authorize new claims, new pages, redirect changes, outreach, or form submissions.  
**Evidence basis:** all 16 hub audits; Global 01–05; route/content scan; published-content catalog summary; `shared/hubArchitecture.ts`; `App.tsx`; and `server/sitemap.ts`.

## Operating rule

> **Hide an unavailable section rather than fill it with inferred content, generic promotion, a badge, FAQ copy, or an unrelated record.**

A “gap” can mean content is missing, content exists but is not mapped/verified, an optional template section is unavailable, source/region review is required, or a route/link requires technical validation. It does **not** mean the team should invent an article, podcast, video, profile, price, launch date, local coverage, leader, count, or product/service promise.

## Priority key

| Priority | Meaning |
|---|---|
| P0 | Safety, misleading-route, privacy, source-of-truth, or public claim risk; resolve before promoting/changing navigation. |
| P1 | Blocks the requested IA/template from being truthful or consistently usable; resolve in phased reorganization. |
| P2 | Editorial enhancement or content strategy work; hide/defer until available. |

## A. Sitewide content and metadata gaps

| ID | Priority | Gap / evidence | Required resolution | Interim public behavior | Owner type |
|---|---|---|---|---|---|
| G-01 | P0 | Public library cards currently lack controlled type, primary hub, related hubs, and region metadata; `/resources` is static while blog/podcast are separate systems. | Establish controlled metadata contract and editorial workflow before promising filter/card fields. | Keep canonical format links; do not fabricate labels. | Product + editorial + engineering |
| G-02 | P0 | Blog schema has category/tags/country but no structured primary-hub field. Aggregate inventory confirms 39 published posts but not hub ownership. | Editorially classify relevant published posts; store one primary hub or leave unassigned. | Use `/blog` as Articles & Stories; do not auto-populate hub shelves. | Editorial |
| G-03 | P1 | Podcast records have hub/country tags, but exact values/relevance were not validated in this audit. Aggregate inventory confirms 8 published shows and 6 episodes. | Validate published tag vocabulary and relevance before filters/hub shelves. | Retain `/podcasts`; show only actual published records with source attribution. | Editorial + engineering |
| G-04 | P1 | No verified standalone `/videos` route/catalogue was found. | Define/publish a genuine video content model and public destination before creating one. | Do not show a standalone Videos navigation link; “Videos & Podcasts” can link to verified individual content/podcasts only. | Product + editorial |
| G-05 | P0 | Country/region selection, detected location, and directory URL filters are separate state channels. A selection can imply localization beyond evidence. | Define URL-authoritative directory scope and a single reusable preference contract; add explicit coverage language. | General browsing remains available; selected country scopes directory only unless content record says otherwise. | Engineering + content design |
| G-06 | P0 | Hard-coded directory totals, country coverage claims, and “verified” language appear across Find Help/header/footer/About patterns without one demonstrated live source. | Define a shared query/source, refresh behavior, and precise metric or remove numbers. | Use neutral browse language and live result context. | Data + editorial |
| G-07 | P1 | Sitemap is split between a hand-maintained static list and dynamic maps. Indexable CMS catch-all pages are not evidenced in sitemap sections; static route drift is likely. | Establish public route/CMS indexing governance and meaningful last-modified policy. | Keep sitemap index and existing maps; do not claim full coverage. | SEO + engineering |
| G-08 | P1 | CMS navigation can append entries beyond static header/menu and live CMS redirects were not inventoried. | Privately audit visible navigation/redirect rows for duplicates, dead/unpublished destinations, collisions, loops/chains. | Do not expose or change unverified entries. | CMS admin + engineering |
| G-09 | P1 | Resource/article/podcast/event empty-state behavior is not uniformly proven in the required surfaces; hub template could expose empty headings. | Implement source-aware conditional rendering/meaningful empty states. | Hide empty sections rather than render bare headings. | Engineering + editorial |
| G-10 | P2 | CMS catch-all pages have no audited primary-hub/content-type/applicability governance. | Add controlled CMS fields and collision validation. | Treat as Unassigned—editorial review; do not promote in library/hubs by slug/title. | CMS + editorial |

## B. Unavailable hub-template sections

The standard template has optional parts. The following matrix identifies where the audit did **not** evidence the material required to render a truthful section. “Hide” is the correct interim implementation; a general global route may remain available elsewhere.

| Hub | Articles, Stories & Media | From Ability Village Magazine | People Behind This Hub / feedback | Artwork / hero availability | Tools & Checklists gap | Required interim behavior |
|---|---|---|---|---|---|---|
| Parents & Families | No verified parent editorial collection; stories route exists but is not a general curated shelf | No verified parent-specific feature/preview | No approved leader; `contentOwner: null` | Approved hero artwork evidenced | No core gap; goals/planner/pack exist | Hide media/magazine/people slots unless verified. |
| Caregivers | No verified caregiver editorial/media shelf | No verified caregiver-specific feature/preview | No approved leader/feedback | Approved hero artwork evidenced | Tools exist but are scattered | Hide optional sections; consolidate verified tools. |
| Self-Advocacy & Adult Neurodiversity | No verified article/story/video/podcast collection | No verified feature/preview | No approved leader/feedback | Generic hero used; supporter artwork is not proven hero asset | No verified dedicated accommodation-request checklist | Hide optional sections; do not repurpose badge as editorial/hero evidence. |
| Foster & Adoptive Families | No verified editorial/media shelf | No verified feature/preview | No approved leader/feedback | Hero image used but approval metadata should be confirmed | Planner/pack exist | Hide optional sections; retain planner/pack. |
| Veterans & Military Families | No distinct curated Veterans shelf evidenced | No verified feature/preview | No approved leader/feedback | Approved hero/supporter artwork evidenced | Tools/library assets exist but need consolidation | Hide optional editorial/person slots; retain dedicated safety route. |
| Education & School Support | No verified hub editorial/media shelf | No verified Education feature/preview | No approved leader/feedback | No approved hero artwork confirmed (poster/badge not automatically hero art) | Strong tools exist | Hide optional sections and avoid unapproved art. |
| Funding & Benefits | No verified hub editorial/media shelf | No verified feature/preview | No approved leader/feedback | No approved hero artwork found | Working tools exist | Hide optional sections and do not create replacement art. |
| Rights & Advocacy | No verified hub editorial/media shelf | No verified feature/preview | No approved leader/feedback | Approved hero artwork evidenced | Tools exist but scattered | Hide optional sections; consolidate actual tools. |
| Accessible Dental Care | No verified dentistry editorial/media collection | No verified feature/preview | No approved leader/feedback | Approved hero artwork evidenced | Tools/checklist/pack exist | Hide optional sections; retain discovery boundaries. |
| Women’s Health & Maternal Support | No verified hub editorial/media shelf | No verified feature/preview | No approved leader/feedback | Approved supporter badge, but no confirmed hero treatment | Postpartum/appointment tools exist | Hide optional sections; use only approved visual role. |
| Men’s Health | No confirmed article/story set; shared podcast shelf is conditional | No verified feature/preview | No approved leader/feedback | Supporter badge exists; hero artwork not confirmed | No focused Men’s tool/download beyond shared tools | Hide optional sections; do not invent focused guides/tool. |
| Care Travel Planning | No dedicated published editorial/media content | No verified feature/preview | No approved leader/feedback | No approved hero artwork found | Appointment tool exists; no discrete verification/aftercare guide | Hide optional sections and artwork; do not invent focus pages. |
| Housing & Independent Living | No verified housing editorial/media shelf | No confirmed feature/preview | No approved leader/feedback | Artwork contract needs approval confirmation | Planner/checklist/pack exist | Hide optional sections; retain tools/privacy boundaries. |
| Assistive Technology & Communication | No explicit verified article/story collection; podcast shelf may be empty | No verified feature/preview | No approved leader/feedback | Approved hero artwork evidenced | Needs guide/pack exist | Hide optional sections; do not equate products with tools. |
| Volunteering & Contributing | No published volunteer article/story collection; video is optional media only | No verified feature/preview | No approved leader/feedback | Hero asset needs approval confirmation | No verified volunteer-specific tool/checklist | Hide slots; do not relabel progress tracker as tool. |
| Accessible History & Storytelling | No verified history article/story/video/podcast collection | No verified feature/preview | No approved leader/feedback | No approved hero artwork evidenced | No hub-level tool/checklist beyond guide-local knowledge check | Hide unavailable slots and “Coming next” cards. |

### Approved availability principle

- **Magazine visual mappings/supporter badges are not evidence of a published hub-specific magazine feature.**
- **A generic related-resources scorer, FAQ, product shelf, or podcast component is not a curated Articles/Stories/Media shelf.**
- **A partnership route is not a People Behind This Hub profile or feedback workflow.**
- **An existing form route is not a verified intake route for every proposed contribution type.**

## C. Hub-specific editorial and factual-review backlog

| ID | Priority | Hub / area | Evidence-led gap | Required editorial/factual work | Do not do |
|---|---|---|---|---|---|
| H-01 | P0 | Parents | Education/benefits/condition material includes time-sensitive IDEA/IEP/504, SSI/Medicaid/ABLE and country claims; condition fragments may not resolve. | Verify authoritative sources/review dates, country labels, exact condition detail links, and planning alias behavior. | Do not retain amounts, guarantees, or universal eligibility copy without proof. |
| H-02 | P1 | Caregivers | Financial programs mix U.S./Canada/UK/Australia; “everything you’re entitled to” and directory “thousands” language overstate scope. | Review program rules, claims, sources, and region labels; reframe benefits copy. | Do not claim eligibility, coverage totals, or local availability. |
| H-03 | P0 | Self-Advocacy | Rights/accommodation/workplace/voting language mixes U.S. rules with international framing; task fragments return to root. | Legal review by jurisdiction; choose direct existing destinations or authored tested anchors. | Do not publish global rights claims or a generic local-service promise. |
| H-04 | P0 | Foster care | Training hours, stipends, age/placement/rights and U.S./Canada/UK welfare statements are time/jurisdiction sensitive. | Verify/de-date claims, sources, and regional scope; retain human-review safeguards. | Do not promise placement, agency fit, benefit amounts, or local coverage. |
| H-05 | P0 | Veterans | Veterans safety must favor dedicated `/veterans/crisis-situations`; VA/988/benefits/service availability claims are U.S.-specific. | Verify crisis labels/source facts and all benefit/service claims; retain country alternatives. | Do not point primary urgent action at generic/stale alias or promise availability/free/no-copay terms. |
| H-06 | P0 | Education | IDEA/IEP/504 timelines/procedures and related school support are U.S.-specific; H1/artwork and duplicate starts need content design decision. | Maintain U.S. labels, sources/review dates, urgent school-safety boundaries, approved visual confirmation. | Do not present legal rights/timelines as global or use unapproved artwork. |
| H-07 | P0 | Funding | Eligibility, payment/ABLE rules, grants/promotional badges, country and Tennessee URL issue need review. | Review all benefit/eligibility/amount/deadline claims; correct supported route/link defects separately. | Do not call grants “free money,” claim global coverage, or add a speculative alias. |
| H-08 | P0 | Rights & Advocacy | Legal deadlines/law summaries/organization descriptions span jurisdictions. | Source/date/legal review; clearly distinguish information, advocacy and legal advice/representation. | Do not promise outcomes, representation, entitlement maximization, or global legal equivalence. |
| H-09 | P0 | Dentistry | Medical/coverage/statistical statements and generic directory links may be misleading; regional funding changes. | Verify current clinical/coverage/stat claims and approved filtered directory links; retain discovery disclaimer. | Do not present provider listings as certified/recommended/available or a petition as first task. |
| H-10 | P0 | Women’s Health | Postpartum resource is not a complete prenatal/pregnancy-loss guide; U.S. contacts need scope. | Preserve clinical/emergency separation and postpartum scope; editorially commission only genuinely approved gaps. | Do not infer pregnancy-loss/prenatal coverage or globalize U.S. hotline/988 guidance. |
| H-11 | P0 | Men’s Health | 988/911/CDC/JAN/benefits claims are not globally applicable; no focused Men’s topic guides found. | Label scope/source; define real editorial roadmap before new routes. | Do not invent Men’s guide, availability, screening advice, or regional service coverage. |
| H-12 | P0 | Care Travel Planning | Care/travel/coverage/provider verification claims need strict boundary; task destinations are not stable anchors. | Retain U.S./international distinctions; create only authored/reviewed guide/anchor targets; source-review. | Do not claim provider credential/access/quality/insurance verification, rankings, or outcome. |
| H-13 | P0 | Housing | Waitlist/priority/timeline, VA grant, agency gateway and eligibility claims are unsupported/generalized. | Review against authoritative sources and labels; preserve emergency, planner and privacy boundaries. | Do not promise availability, priority, placement, eligibility or wait time. |
| H-14 | P0 | Technology | Product ranking/price/coverage/entitlement claims, global framing, and potential smart-home route need review. | Verify sources/currentness, U.S. labels, non-prescriptive tool boundary and exact route registration. | Do not prescribe/recommend devices, guarantee funding, retain stale price/popularity claims, or link unverified paths. |
| H-15 | P1 | Volunteers | Static organization data, impact statistics, recruiting/time/training claims and directory volunteer searches are unverified. | Review sources, current links/recruitment status, region/safeguarding details; establish actual maintained feed if desired. | Do not call listings active, guarantee placement, or treat the application as outside-opportunity search. |
| H-16 | P1 | History | Three future topics are explicitly placeholders; task anchors not evidenced; `/community` breadcrumb parent uncertain. | Keep editorial roadmap internal; publish new guide only when approved; verify breadcrumb/anchors. | Do not expose “Coming next” as available content or invent local support/media. |

## D. Route, navigation, and template implementation gaps

| ID | Priority | Gap | Evidence | Required work | Interim behavior |
|---|---|---|---|---|---|
| T-01 | P0 | Independent task choices display as Step 1/2/3 and progress/complete UI | Repeated across shared `HubTaskPathways` and most hub audits | Refactor shared template to unnumbered independent cards; retain genuine sequential checklists only inside actual tools | Do not present browsing as a programme/course. |
| T-02 | P0 | Multiple task/start systems per hub | Shared pathways plus custom cards, guided CTAs, videos, quick starts, guide grids | Select one authoritative three-choice block per hub and move optional video/tools to correct section | Keep content routes; remove duplicate presentation only. |
| T-03 | P0 | Several registry task fragments are stripped or not authored, returning to hub root | Self-advocates, education, funding, men’s health, care travel, history and others | Point to a verified focused route or create/test stable authored anchor around existing content | Do not claim a root link is a focused action. |
| T-04 | P1 | Breadcrumbs commonly repeat hub/current title or use unclear `Community`/`Resources` parent | Hub audits | Standardize `Home > Hubs > [visitor name]`; verify History `/community` issue | Do not create replacement URLs just to alter breadcrumbs. |
| T-05 | P1 | Related hubs appear in primary pathway component plus generic related-resource cards/link clouds | Hub audits | Render one controlled 3–4 relationship set late in template; use a separate verified related-resource pattern by type if needed | Do not retain two competing related-hub systems. |
| T-06 | P1 | Hub local-support discovery repeats launcher, organization cards, query links, closing CTA | Hub audits | One Find Support module + transparent directory handoff; preserve urgent paths separately | Do not imply listing availability/endorsement. |
| T-07 | P1 | Commercial/products are placed before free guidance and use purchase-oriented labels for search/category links | Global and hub audits | Move post-support; use Browse/View language; retain relevant disclosures | Do not call product-search links “Buy Now.” |
| T-08 | P0 | `/resources` has no current verified filter metadata; events/community/shop mixed into free-resource catalogue | Global library audit | Implement metadata-based taxonomy/filters and relocate non-library surfaces | Do not create a duplicate blog/video catalogue. |
| T-09 | P0 | Header Search is Directory-only despite generic “Search”; old mega panels/flat mobile list are duplicate IA | Global navigation audit | Rename Search Directory or implement actual site search; reduce panels/list to six roles and working sublinks | Do not expose unverified mega-menu links. |
| T-10 | P0 | Directory query labels may not match parser (`orgs`, `view=regions`, type cards, generic dentistry) | Local-support audit | Browser/test each public query and normalize only verified values | Do not label filters with behavior not proven. |
| T-11 | P1 | Magazine repeats hub directory; Get Involved contains duplicate/mismatched cards | Global magazine/contributions audit | Rebuild as distinct publication/contribution decision pages using verified CTA paths | Do not invent sales, intake, leadership or organization-submission actions. |
| T-12 | P1 | Contact ignores documented query context and promises response time | Global magazine/contributions audit | Verify backend form types; wire only supported preselection; remove/approve SLA language | Do not promise a response window. |
| T-13 | P1 | Footer placeholder social links and old names/counts | Global navigation audit | Remove until true public profiles/claims exist; use five concise groups | Do not leave `#` as a destination. |
| T-14 | P1 | Static sitemap/manual route list and dynamic content maps can drift | Global inventory and `sitemap.ts` | Add release validation for public canonical routes; decide CMS page sitemap treatment | Do not place private/transactional routes in sitemap. |

## E. Magazine, contribution, and commercial readiness gaps

| ID | Priority | Area | Confirmed current state | Gap to resolve before promotion | Interim behavior |
|---|---|---|---|---|---|
| C-01 | P0 | Magazine | `/magazine` is a registered preview/update route with approved concept material; no audited purchase/subscription path | Confirm issue, launch status, format, pricing, checkout, sample content, and reader action before claims | Use accurate preview/status/newsletter only; no invented paid offer. |
| C-02 | P1 | Hub-Magazine connection | Visual mappings exist for hubs, but they do not prove a relevant article/issue | Editorially link only actual published feature or accurate general preview | Hide hub-specific Magazine section otherwise. |
| C-03 | P0 | Contributor/advertiser intake | No confirmed magazine contributor submission or advertiser intake route; `/contact?type=media` does not prove preselection | Define supported form type/destination and confirmation semantics | Do not show CTA until verified; generic contact only if honestly labeled. |
| C-04 | P1 | Get Involved | Current cards use duplicate feature-request destination and label `/directory` as organization submission | Verify/differentiate each destination and form behavior | Show only actual choices; do not present browse as submit. |
| C-05 | P0 | Sponsorship | Server-backed marketplace can depend on inventory/auth/provider | Confirm inventory/checkout/provider readiness and placement policy | Link only when operational; label sponsorship as paid placement. |
| C-06 | P0 | Fundraising | Give UI contains provider-pending/disabled/non-submitting features | Confirm actual donation provider/workflow and legal language | Keep candid informational/pending state; do not call it a working donation action. |
| C-07 | P1 | Merchandise | External shop, hard-coded price/size/donation claims need maintenance | Verify current partner, links, price/availability/claims or use neutral language | Keep below free guidance with external-store disclosure. |
| C-08 | P0 | Hub leadership | Brief requests leadership where available; no audited public route/profile for any hub | Create only through approved editorial workflow with feedback route | Hide everywhere; do not infer leader from partner/contact. |
| C-09 | P1 | Volunteering | Private application exists; outside listings are static/not maintained as canonical feed | Verify roles/organization currentness, safeguarding and locale; differentiate journeys | Keep application separate; do not submit or expose records. |

## F. Region, source, and safety review register

| Review area | Scope | Required evidence | Implementation rule |
|---|---|---|---|
| Legal/rights/school law | Education, Advocacy, Self-Advocacy, Foster Care, Parents, Housing | Authoritative source, jurisdiction, genuine review date | Label country/state scope; move volatile detail to focused guides. |
| Benefits/funding/eligibility | Funding, Parents, Caregivers, Veterans, Housing, Technology, Dentistry | Current official source, exact program/area/date | Never guarantee amount, eligibility, approval, payment, deadlines, waitlist or coverage. |
| Medical/dental/maternal/care travel | Health hubs, Dentistry, Care Travel | Authoritative health source and scoped clinical wording | Information is not individualized medical advice; provider/directory is discovery only. |
| Urgent/crisis | Global and all hubs; especially Veterans, health, housing, care travel | Current scoped emergency/helpline source and local-alternative policy | Keep routine vs emergency separate; label U.S.-specific 988/911/VA paths. |
| Directory/local coverage | Find Help, Directory, hub local blocks | Shared data definition, active filters, current source/date | Show loading/no-result/limited/error; no silent broadening or endorsement. |
| Products/affiliate/sponsorship | All commercial shelves | Current external URL, disclosure, claim/price/availability verification | Secondary after free support; no clinical/editorial endorsement implication. |
| External organizations | Hub organization cards and volunteer listings | Link check, organization scope/currentness/review date | Clearly label geography/scope; no “active,” “leading,” or availability assertion without proof. |
| Artwork/media | Any hero/badge/magazine section | Approved asset/license/context record | Do not repurpose supporter badge/placeholder visual as editorial or hero art. |

## G. Editorial production candidates — only after approval

These are genuine content needs identified by the audit, not committed launches. No title, author, format, timeline, leader, or price is supplied because none is evidenced.

| Candidate need | Affected hub(s) | Why it is a genuine gap | Prerequisite |
|---|---|---|---|
| Focused, region-reviewed Men’s Health topic guidance | Men’s Health | Existing task concepts point to root fragments; no focused route set was evidenced | Editorial brief, medical/source review, accessibility review, publish decision |
| Care Travel verification / aftercare focused content | Care Travel Planning | Three intended tasks lack discrete verified routes/stable anchors | Editorial/medical/legal/insurance safety review; decide guide vs authored anchor |
| Volunteer preparation tool/checklist | Volunteering & Contributing | No verified hub-specific tool; progress UI is not a tool | Product/editorial definition and privacy/safeguarding review |
| Additional accessible History guides | Accessible History & Storytelling | Current “People & places,” “Ideas & inventions,” “Rights & civic life” are placeholders | Commission/publish actual content; then replace placeholders |
| Verified hub editorial/media relationships | All hubs as warranted | Published global catalog exists but structured mapping is absent | Metadata + editorial relevance review, not automated assignment |
| Approved people/feedback records | All hubs as warranted | No approved leader/feedback profile was evidenced | Governance/consent/role, approved bio/artwork, functional feedback route |
| Magazine hub features | Any hub as warranted | Hub visual mapping is not content | Confirmed published feature/issue or accurate general preview |
| Video catalogue | Sitewide | No verified standalone video destination | Content model, published asset set, accessibility/captioning, canonical route decision |

## H. Completion criteria for closing gaps

A gap may be marked complete only when its replacement is:

1. **Real and available** on a publicly reachable verified route (or deliberately hidden).
2. **Accurately scoped** by content type, source, region, status, and review date where needed.
3. **Non-duplicative**: it has one primary home and uses contextual links rather than copied content.
4. **Safe**: it does not expose private workflows/data, make health/legal/benefit/coverage guarantees, or convert routine need into crisis framing.
5. **Accessible and tested**: keyboard/focus/mobile, loading/empty/error, print/privacy/return-to-hub and relevant route/anchor behavior are verified.
6. **Truthful about unavailability**: if a Magazine, people, media, video, form, purchase, price, launch, listing count, or local-support claim cannot meet the test, it stays hidden or uses a clear non-promissory state.

## Summary

The immediate work is not to fill every template slot. It is to **make the existing useful route set easier to find and safer to understand**: one shared hub template, one directory results system, one resource index, controlled metadata, and honest visibility rules. The largest genuine editorial backlog is structured hub/region metadata and authoritative review of legal, medical, benefit, local-coverage, product, and organization claims—not a need to invent generic articles, leaders, magazine material, or new top-level hubs.
