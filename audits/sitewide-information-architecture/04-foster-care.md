# Foster & Adoptive Families — sitewide information-architecture audit

- **Hub ID:** `foster-care`
- **Canonical route:** [`/foster-care`](/foster-care)
- **Implementation reviewed:** `client/src/pages/FosterCare.tsx`, `client/src/components/PageLayout.tsx`, `client/src/components/HubTaskPathways.tsx`, `shared/hubArchitecture.ts`, foster-care route pages, shared hub data, and existing source tests.
- **Review basis:** sitewide reorganization brief in `/home/ubuntu/upload/pasted_content_6.txt`.

## Existing sections and working destinations

The page uses `PageLayout` with `section="community"`, a single breadcrumb (`Foster Care Resource Hub`), a subtitle, badge, and hero image `/manus-storage/section-foster-care_3706788a.jpg`. Because it is a top-level community hub, `PageLayout` automatically adds the shared hero table of contents, “On this hub” secondary navigation, `HubTaskPathways`, and a podcast shelf.

The custom landing-page sections, in order, are:

1. **“What is the decision in front of you?”** — three useful choices: `/foster-care/parents`, `/foster-care/children-disabilities`, and `/tools/foster-care-transition-plan`.
2. **Local discovery** via `HubLocalDiscovery` for “foster care disability support”.
3. **Shopping/resource suggestions** via `AffiliateBooks`/product-style content (review for relevance and commercial disclosure).
4. **“Explore Every Foster Care Topic”** — expandable guide links for financial support, transition/adoption, legal rights, agencies, international, support, trauma, and mental health. Existing routes include `/foster-care/financial`, `/transition`, `/legal`, `/agencies`, `/international`, `/support`, `/trauma`, and `/mental-health`.
5. **A statistic/source block** with a source link.
6. **“What foster parents need to know”** — six-step preparation/process content.
7. **“Foster Parent Rights & Entitlements”** accordion.
8. **`RelatedResources`** tagged to foster/children/family/placement/disability/support/legal.
9. **“Foster Care Organizations”** with `OrgFilterBar` and USA/Canada/UK copy.
10. **“Find Foster Care Support Near You”** directory links: foster-care agencies, disability support, IEP advocates, and adoption attorneys.
11. **Foster Care Resource Pack** CTA to `/foster-care/resource-pack` (printable asset).
12. **People Also Ask** FAQ block.
13. Promotional/CTA panel **“Every Child Deserves a Champion”** linking to `/directory?q=foster+care+disability` and `/contact`.

The shared `HubTaskPathways` independently renders the three architecture-defined tasks (`/foster-care/parents`, `/foster-care/children-disabilities`, `/foster-care/transition`), plus the shared progress checklist, Start Here video, supporter badges, and four related-hub links. Thus the landing page has two separate three-choice starts: the custom “decision” block and shared “Choose the part…” block. `/foster-care/children-with-disabilities` is a registered redirect to the canonical `/foster-care/children-disabilities` route.

## Current template fit

| Requested element | Assessment | Evidence / action |
|---|---|---|
| Breadcrumb + concise introduction + approved artwork | **Mostly present** | `PageLayout` supplies Home > Community > Foster Care Resource Hub, H1, concise subtitle, and hero image. Confirm the hero file is approved artwork; the page does not itself establish approval metadata. |
| Exactly three independent useful task choices | **Fail: duplicated** | The custom three-card “decision” block duplicates the three cards automatically rendered by `HubTaskPathways`. Retain one shared source of truth; preserve all three destinations. |
| Concise Explore Topics | **Partial/fail** | The topic accordion is useful and links to real guides, but “Explore Every Foster Care Topic” follows multiple pre-topic blocks and claims “comprehensive…real support” broadly. Shorten labels/copy and move detailed explanations to the focused guide routes. |
| Working Tools & Checklists | **Partial** | `/tools/foster-care-transition-plan` works, is browser-local, printable, and explicitly informational; `/foster-care/resource-pack` is a real printable asset. Give these a named Tools & Checklists section rather than burying the pack in a CTA and the planner in a start card. |
| Find Support | **Present but duplicated** | `HubLocalDiscovery`, Organizations, and the four-card “Find Foster Care Support Near You” all serve discovery. Consolidate into one clearly labeled local-support section; keep directory as the results destination and retain location/coverage caveats. |
| Articles / Stories / Media | **Missing as a focused landing section** | No explicit editorial collection is rendered in `FosterCare.tsx`; the automatic podcast shelf may appear, but it is not a clear “Articles & Stories” collection. Add only published, associated material when inventory exists. |
| Accurate Magazine connection | **Missing/unsupported on this page** | No foster-specific magazine preview, issue status, cover, or reader action is present. Do not invent a feature, price, issue, or launch claim. Link to `/magazine` only with an accurate preview/status supplied by the magazine system. |
| People / feedback | **Unavailable** | No approved hub leader/profile or hub-specific feedback route is rendered. Do not create a person or imply endorsement. The `/contact` CTA is generic and should not be labeled as hub feedback without an approved workflow. |
| 3–4 related hubs | **Present, shared** | `shared/hubArchitecture.ts` defines four: `parents`, `education`, `advocates`, `caregivers`; `HubTaskPathways` renders them. They are plausible connections and within the requested maximum, but should appear once in a deliberate Related Hubs section. |
| Support/partnership after main support | **Partial** | `/foster-care/partner-with-us` is registered and has a tailored partnership profile. The landing page does not expose it as a distinct post-support contribution/partnership path; place it after local support, not among urgent/help actions. |

## Regional and safety notes

- The hero subtitle and Organizations section claim coverage across **USA, Canada, and UK**, but much of the page is visibly U.S.-specific: IDEA, ESSA, Medicaid, U.S. stipend/benefit language, and state/county agencies. Label each regional/legal/benefit statement; do not let a country selector imply that every guide is localized.
- The page contains potentially time- and jurisdiction-sensitive claims: “typically $600–$2,000+”, 30–40 hours of training, Medicaid/age-26, extended foster care ages 18–21, school-of-origin rights, and adoption/guardianship pathways. Keep source/review dates and route readers to the relevant state/provincial/UK authority. Existing source-review/statistic tests and the scheduled human-review safeguard should remain intact.
- Preserve the direct crisis banner/path generated by `PageLayout` and the foster-care crisis/agency escalation language on guide pages. The transition planner correctly says it is not legal, housing, benefits, medical, or child-welfare advice and keeps entries in the browser; retain those notices and print behavior.
- “Find Foster Care Services” and organization cards are discovery pathways, not verified endorsements. Show coverage, filters, and no-results states; do not imply that a generic directory query is emergency or guaranteed placement support.

## No-invention gaps and navigation risks

- **Duplicate starts:** custom decision cards plus automatic `HubTaskPathways`; shared HubTaskPathways also adds Start Here video, progress checklist, supporter badges, and related hubs. This creates a long, repeated preamble and competing “start” patterns.
- **Duplicate support/search:** local discovery, Organizations, and “Find Foster Care Support Near You” overlap. The brief says Directory must remain the actual search-results destination and “Search Directory” should be distinguished from sitewide search.
- **Generic/misleading actions:** “Contact Our Team” is not a hub feedback route; “Every Child Deserves a Champion” is promotional rather than a specific next task. “Explore Every Foster Care Topic” and “real support” overpromise relative to mixed guide maturity and regional scope.
- **Content placement:** preparation steps, rights accordion, FAQ, and detailed topic content belong on focused guides (especially `/parents`, `/legal`, `/financial`, `/transition`, `/adoption`, and the mental-health/trauma routes), not as a second full guide on the hub. Preserve URLs and improve internal links/return-to-hub links rather than merging destructively.
- **Editorial gap:** no evidence in the page implementation of approved foster-care magazine artwork, published feature, article/story inventory, or approved people/feedback content. Keep these as explicit gaps rather than filling them with invented content.
- **Commercial/promotion review:** Affiliate/product suggestions and the large gradient CTA should not displace support, tools, or articles. Retain only if genuinely relevant, clearly labeled, and secondary to the main support journey.
- **Navigation loops:** no hard route loop was found in the reviewed foster-care links; the shared Related Hubs links intentionally leave the hub. The unregistered legacy `/foster-care/foster-parents` reference documented elsewhere should be corrected to `/foster-care/parents`; retain the existing children alias redirect.

## Prioritized actions

### Retain

1. Preserve canonical `/foster-care`, all published child-guide URLs, `/tools/foster-care-transition-plan`, `/foster-care/resource-pack`, directory queries, crisis pathways, and the children-disabilities redirect.
2. Retain the three task destinations, but render them once from the shared architecture/task component: prepare to foster, support a child in care, and transition/adoption planning.
3. Retain the concise breadcrumb/hero/introduction, authoritative source links, Resource Pack, planner print/local-storage behavior, and four genuinely useful related hubs.
4. Retain the existing human-reviewed foster-care statistic/source-monitoring safeguards and the scoped regional/safety disclaimers.

### Reorganize

1. Make one shared three-card start section the only start choice; remove the duplicate custom block or suppress the shared duplicate without changing destinations.
2. Put **Explore Topics** immediately after the single start section, with short topic labels and content-type/location labels; link to focused guides rather than reproducing their substantive copy.
3. Create a clearly named **Tools & Checklists** group containing the transition planner and Resource Pack, with print/save descriptions.
4. Consolidate `HubLocalDiscovery`, Organizations, and directory cards under **Find Support**. Keep local controls, distinguish organizations/professionals, preserve directory-result semantics, and place partnership after this section.
5. Add a focused **Articles & Stories** section only from a verified published inventory; add a magazine preview/status link only when approved artwork and current status exist.
6. Place Related Hubs once, after the primary support journey; keep the four architecture-defined connections unless evidence supports reducing to three.

### Merge / move / review

1. **Move** the six-step preparation content, rights accordion, FAQ, and detailed benefit/transition/legal explanations into their corresponding existing guide routes; leave a short summary and direct links on the hub.
2. **Merge** overlapping “related resources” and topic cards after validating every destination and removing generic/promotional duplicates.
3. **Review** AffiliateBooks/product content and the “Every Child Deserves a Champion” panel for commercial disclosure, evidence, accessibility, and task clarity; do not let either be mistaken for support or emergency help.
4. **Review** all U.S./Canada/UK claims, dollar amounts, age limits, school-law statements, and deadlines against authoritative sources with visible review dates.
5. **Do not add** a hub leader, testimonials, feedback claims, magazine issue details, pricing, checkout, or cover/feature content until approved source content is actually available.

## Source-test alignment

Relevant protections include `server/caregiverFosterPlanning.test.ts` (planner behavior and informational boundary), `server/fosterCareHubStatistic.test.ts`, `server/fosterCareStatistic.test.ts`, `server/fosterCareSourceReview.test.ts` (scoped statistic/source review), `server/communityHubResourceNaming.test.ts`, `server/communityHubs.test.ts`, `server/hubStartPaths.test.ts`, and the hub reorganization/browser suites. Any implementation should extend these checks for single-rendered task cards, destination integrity, local-support labeling, and preserved safety routes; this audit made no application-code changes.
