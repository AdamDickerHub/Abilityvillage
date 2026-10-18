# Ability Village content inventory

**Inventory status:** source-led implementation inventory; no public/private forms, submission records, account data, or CMS records were read or changed.  
**Route source:** `client/src/App.tsx` (declared route patterns and in-app aliases); `server/sitemap.ts` (indexable sitemap allowlist and dynamic sitemap families); `shared/hubArchitecture.ts` (canonical 16-hub authority); the hub/global audits (page-level evidence).  
**Important status key:**

- **Declared / source-confirmed:** a route pattern or source relationship is present in the reviewed repository.
- **Published-record-backed:** source confirms records are queried with publication/status safeguards; individual current entries still require runtime checks.
- **Review needed:** source does not establish content readiness, link validity, local availability, currentness, or safe redirect parity.
- **Unassigned—editorial review:** do not infer a primary hub from title/category/tag alone.

> The inventory deliberately does **not** expose private/admin/account/session/share/submission routes or data. Their route classes are listed only as exclusions. A declared public route is not a promise of production availability, content completeness, or regional coverage.

## Inventory principles

1. **One canonical primary home; many contextual links.** `HUB_ARCHITECTURE` is authoritative for hub roots. A focused item is assigned to a hub only where the route family makes that relationship deterministic. Generic guides, tools, articles, podcasts, events, CMS pages, and conditions remain **Unassigned—editorial review** until controlled metadata supports assignment.
2. **Keep canonical formats canonical.** `/blog`, `/podcasts`, `/conditions`, `/directory`, and focused tool/guide paths are not duplicates merely because `/resources` indexes them. `/resources` should be discovery, not a copied catalogue.
3. **Region is content-level, not menu-level.** “Global/default,” a detected location, or a directory query does not establish that every guide is localized. Country/region values below come only from route naming, audited page evidence, or record schema.
4. **No unsupported redirect.** “Merge presentation” does not mean “redirect the URL.” Redirects appear only where `App.tsx` already declares one; all proposed consolidations are review items.

## A. Canonical hub roots — authoritative inventory

**Source of truth:** `shared/hubArchitecture.ts`. All 16 roots are declared public routes in `App.tsx`. Related hubs below are registry relationships—not an instruction to duplicate content.

| Group | Canonical hub root / visitor-facing name | Route source | Primary hub | Registry related hubs | Region/applicability | Current navigation surface | Duplication / risk | Recommendation |
|---|---|---|---|---|---|---|---|---|
| Family & Everyday Support | `/parents` — Parents & Families | Registry + `App.tsx` | Parents & Families | Education; Funding; Caregivers; Rights & Advocacy | Mixed; education/benefit material includes U.S./Canada/UK content requiring labels | Hub menu, `/hubs`, legacy menus/footer, page | Repeated starts, support searches, guide prose, early products; condition fragments need verification | **Retain; reorganize** to shared template; preserve children |
| Family & Everyday Support | `/caregivers` — Caregivers | Registry + `App.tsx` | Caregivers | Parents; Funding; Veterans; Housing | Mixed; U.S./Canada/UK/Australia items on page | Hub menu, `/hubs`, legacy menus/footer | Duplicate onboarding, local search, benefits/resource-pack promotion | **Retain; reorganize** |
| Family & Everyday Support | `/self-advocates` — Self-Advocacy & Adult Neurodiversity | Registry + `App.tsx` | Self-Advocacy & Adult Neurodiversity | Rights & Advocacy; Housing; Assistive Technology & Communication | Mixed; much legal content is U.S.-specific | Hub menu, `/hubs`, legacy menus/footer | Root-link task loops, duplicate starts/rights prose; inclusive scope must remain broad | **Retain; reorganize; editorial/legal review** |
| Family & Everyday Support | `/foster-care` — Foster & Adoptive Families | Registry + `App.tsx` | Foster & Adoptive Families | Parents; Education; Rights & Advocacy; Caregivers | Mixed; much child-welfare/school/benefit content U.S.-specific | Hub menu, `/hubs`, legacy menus/footer | Two task sets; duplicate local support; time-sensitive claims | **Retain; reorganize; factual review** |
| Family & Everyday Support | `/veterans` — Veterans & Military Families | Registry + `App.tsx` | Veterans & Military Families | Caregivers; Housing; Rights & Advocacy | U.S./VA material plus Canada/UK/international alternatives; scope must be explicit | Hub menu, `/hubs`, legacy menus/footer | Multiple navigation clusters; generic crisis alias risks masking dedicated route | **Retain; reorganize; preserve dedicated safety path** |
| Learning, Rights & Future Planning | `/education` — Education & School Support | Registry + `App.tsx` | Education & School Support | Parents; Rights & Advocacy; Self-Advocacy & Adult Neurodiversity | U.S. IDEA/IEP/504 content plus international route; local scope varies | Hub menu, `/hubs`, legacy menus/footer | Three start systems; 14-card related grid; no verified hub media | **Retain; reorganize; legal/region review** |
| Learning, Rights & Future Planning | `/funding` — Funding & Benefits | Registry + `App.tsx` | Funding & Benefits | Parents; Caregivers; Housing | Country-aware routes: U.S., Canada, UK/Europe, international | Hub menu, `/hubs`, legacy menus/footer | Hero/pathway/category duplication; root-anchor task loops; benefit claims | **Retain; reorganize; factual review** |
| Learning, Rights & Future Planning | `/advocates` — Rights & Advocacy | Registry + `App.tsx` | Rights & Advocacy | Education; Self-Advocacy & Adult Neurodiversity; Housing | U.S./Canada/UK/international law content; not legal advice | Hub menu, `/hubs`, legacy menus/footer | Repeated support discovery and long legal guidance on hub | **Retain; reorganize; legal review** |
| Health & Wellbeing | `/dentistry` — Accessible Dental Care | Registry + `App.tsx` | Accessible Dental Care | Women’s Health; Men’s Health; Assistive Technology & Communication; Funding | Country-specific coverage content; New York links are local-only | Hub menu, `/hubs`, legacy menus/footer | Optional petition too prominent; inconsistent directory queries; duplicated tools | **Retain; reorganize; verify queries/claims** |
| Health & Wellbeing | `/womens-health` — Women’s Health & Maternal Support | Registry + `App.tsx` | Women’s Health & Maternal Support | Men’s Health; Dentistry; Caregivers; Rights & Advocacy | Postpartum/maternal safety includes U.S.-specific contacts; broader scope unverified | Hub menu, `/hubs`, legacy menus/footer | Duplicate task/focus sets, repeated crisis CTA, missing optional shelves | **Retain; reorganize; retain safety boundaries** |
| Health & Wellbeing | `/mens-health` — Men’s Health | Registry + `App.tsx` | Men’s Health | Women’s Health; Veterans; Caregivers; Dentistry | CDC/JAN/988 and benefit references need U.S. labels | Hub menu, `/hubs`, legacy menus/footer | Anchored tasks return to root; no verified focused Men’s topic guides/media | **Retain; reorganize; editorial review** |
| Health & Wellbeing | `/medical-tourism` — Care Travel Planning | Registry + `App.tsx` | Care Travel Planning | Assistive Technology & Communication; Housing; Dentistry; Caregivers | U.S./international care-travel distinction; no provider/coverage guarantees | Hub menu, `/hubs`, legacy menus/footer | All task fragments collapse to root; planning and local-search duplication | **Retain; reorganize; repair targets only after verification** |
| Access & Independent Living | `/housing` — Housing & Independent Living | Registry + `App.tsx` | Housing & Independent Living | Self-Advocacy & Adult Neurodiversity; Funding; Caregivers | U.S. housing/rights items plus international route; waitlists vary | Hub menu, `/hubs`, legacy menus/footer | Four custom paths plus shared paths; duplicated related/local support | **Retain; reorganize; factual review** |
| Access & Independent Living | `/technology` — Assistive Technology & Communication | Registry + `App.tsx` | Assistive Technology & Communication | Self-Advocacy & Adult Neurodiversity; Education; Housing; Funding | Global framing currently mixes U.S. entitlement/funding claims | Hub menu, `/hubs`, legacy menus/footer | Duplicate starting blocks, product catalog density, unverified smart-home link | **Retain; reorganize; verify links/claims** |
| Community & Participation | `/volunteers` — Volunteering & Contributing | Registry + `App.tsx` | Volunteering & Contributing | History; Veterans; Caregivers | Static organization examples carry mixed region labels; application location is not placement | Hub menu, `/hubs`, legacy menus/footer | Outside listings vs Ability Village application blur; repeated discovery | **Retain; reorganize; editorial review** |
| Community & Participation | `/history` — Accessible History & Storytelling | Registry + `App.tsx` | Accessible History & Storytelling | Education; Volunteering & Contributing; Parents | Verified 9/11 content is U.S.-focused | Hub menu, `/hubs`, legacy menus/footer | Missing task anchors; “Coming next” placeholders; `/community` breadcrumb uncertain | **Retain; reorganize; hide unavailable sections** |

## B. Shared discovery, orientation, and trust destinations

| Route / family | Content family and source | Primary hub / related hubs | Region/applicability | Current surface | Risk | Recommendation |
|---|---|---|---|---|---|---|
| `/` | Homepage; `Home` route | Sitewide; all hubs | General; location secondary | Global home/header/footer | Can repeat full hub/catalogue paths | **Retain; reorganize** around concise hub + Magazine discovery and honest empty states |
| `/start-with-your-situation` | Situation chooser; `StartWithYourSituation` | Sitewide orientation | General | Primary header; repeated in hub surfaces | Overlaps `/guides/getting-started`, aliases, hub starts | **Retain; review role** as Start Here route; preserve URL |
| `/guides/getting-started` | Start guide; `AbilityVillageResourceGuide` | Sitewide orientation | General | Alias target / legacy links | Competes with situation chooser if both promoted equally | **Retain** as focused guide; make relationship explicit |
| `/guides/using-ability-village` | How-to-use guide | Sitewide orientation | General | Legacy alias target | Overlaps Start Here if globally prominent | **Retain; secondary** |
| `/hubs`, `/support-hubs` | Hub directory; `SupportHubs` + registry | Sitewide / all 16 hubs | General | Header, mobile, footer, homepage | Directory cards presently disclose review/implementation and repeat paths | **Retain `/hubs`; reorganize; preserve alias pending verification** |
| `/community-participation` | Community group landing; `CommunityParticipation` | Unassigned—editorial review; likely group landing only | General | Declared route; legacy/community surfaces | Group headings are not mandatory extra nav; relation to `/volunteers`/`/history` needs clarification | **Review**; do not globally expose as sixth hub-like destination |
| `/about`, `/about/fact-sheet`, `/about/one-pager`, `/about/one-pager/:audience` | About/trust/materials | Sitewide | General | Header/footer | One-pagers may repeat hub discovery; facts/counts need shared source | **Retain; consolidate under About** |
| `/contact` | Contact route and form | Sitewide | General | Header/footer/Magazine/CTAs | Query context not proven to preselect; confirmation contains unsupported response-time wording | **Retain; review form behavior** |
| `/privacy`, `/terms`, `/accessibility`, `/editorial-standards` | Trust/legal/accessibility; sitemap static routes | Sitewide | General | Footer/sitemap | None inherent; link/accuracy check remains | **Retain** |
| `/resource-standards`, `/resource-concerns` | Resource governance / concerns | Unassigned—editorial review | General | Secondary/footer/related routes | Whether visitor-facing language is appropriate requires review | **Retain only if working/relevant; review global exposure** |
| `/newsletter/confirm` | Newsletter confirmation state | Unassigned—editorial review | General | Transactional; not navigation | Should not be promoted as a content destination | **Retain, exclude from IA navigation** |

## C. Resources & Tools inventory

### C1. Library, conditions, editorial, audio, events, and printables

| Route / collection | Content type and source | Primary hub | Related hubs | Applicability | Current navigation surface | Duplication / risk | Recommendation |
|---|---|---|---|---|---|---|---|
| `/resources` | Static `Resources.tsx` card arrays | Unassigned—editorial review; index role | All where metadata later proves relationship | Card-level region absent in current source | Header panels/mobile/footer/resources links | Static library competes with blog/podcasts/flyer; includes community/shop material | **Retain; reorganize** as shared filterable index |
| `/resources/parent-library` | Static curated audience library | Parents & Families **only if curation is verified**; otherwise Unassigned—editorial review | Caregivers; Education; Conditions | Not established | Resources/parent contexts | Potential duplicate of Parents hub and resource filters | **Review; retain only if distinct; no redirect without parity** |
| `/conditions` | Conditions A–Z index | Unassigned—editorial review; shared topical library | Parents; Education; Self-Advocacy; health hubs where record supports it | No automatic local applicability | Header legacy panels/resources/condition links | Can be a parallel top-level system; condition cards/fragments may be broken | **Retain** as Resources & Tools entry/filter |
| `/conditions/:slug` | Dynamic condition details; imported condition slug catalogue/sitemap | Unassigned—editorial review | Assign only through controlled record tagging | Usually general; do not infer legal/benefit localization | Conditions index, hub cards, sitemap | Singular duplicate route; conditions must not be diagnostic/local-coverage claims | **Retain canonical plural pattern** |
| `/conditions/:slug/resource-pack` | Condition printable/resource pack | Unassigned—editorial review | Same as condition only after review | Per-record | Condition detail | May duplicate condition related resources | **Retain; review per record** |
| `/blog`, `/blog/:slug` | Published `blog_posts`; public blog procedures; 39 published records in aggregate catalog | **Unassigned—editorial review** (schema has no primary-hub field) | Existing category/tags only; validate before display | Schema country: all/USA/Canada/UK/Europe; not proof of localized advice | Blog, footer/legacy labels, possible home feed | Visible labels vary: Blog/News/Articles; no structured hub mapping | **Retain URLs; label Articles & Stories; add controlled metadata** |
| `/podcasts`, `/podcasts/:slug`, `/podcasts/:showSlug/episodes/:episodeSlug` | Published `podcast_shows`/episodes; source-attributed catalogue; 8 shows/6 episodes in aggregate catalog | **Unassigned—editorial review** until exact tag values are validated | Existing hub/topic/audience tags are record-supplied | Explicit record/All-regions semantics | Resources cross-links, podcast shelf, sitemap | Do not copy show catalogue into hubs or treat tags as local availability | **Retain canonical catalogue; index from resources** |
| `/events`, `/events/:id`, `/events/calendar` | Event records; sitemap includes upcoming/ongoing | Unassigned—editorial review | Event-level review | Location/status record-specific | Resources/Find Help/community surfaces, sitemap | Events can be mistaken for resources or directory listings | **Retain if published/status-appropriate; label Events** |
| `/flyer` | Static printable resources page | Unassigned—editorial review | Deterministic only per printable after review | Not established | Resources/static links | Separate printable catalogue from resource cards/packs | **Retain; organize as Printable discovery; do not redirect yet** |
| `/es` | Spanish hub page | Unassigned—editorial review | Requires content audit | Language is not proof of country localization | Resources/static links | Can imply broader translated coverage | **Review and label scope** |
| `/support-groups`, `/community/ask` | Community/support routes | Unassigned—editorial review | Possible Caregivers/Parents/etc. only by record/topic | Coverage varies | Resources, Find Help, legacy menus | Not a general resource format or local-directory substitute | **Retain routes; move out of core library taxonomy** |
| `/gardening` | Standalone content page | Unassigned—editorial review | No deterministic hub | Not established | Declared public route | No audited role/mapping | **Review before global exposure** |

### C2. Public tools, planners, and printables

All entries are registered in `App.tsx`; a tool title/family is determined only where audits confirm it. Privacy/session routes for tools are excluded from this table and from the public-route appendix.

| Route / family | Type | Primary hub | Related hubs | Applicability / notes | Current surface | Risk | Recommendation |
|---|---|---|---|---|---|---|---|
| `/tools/care-information-sheet`, `/tools/care-team-question-builder`, `/tools/medication-change-tracker`, `/tools/caregiver-respite-planner` | Tools/checklists | Caregivers | Parents; Funding; Veterans; Housing | Care plan/medication privacy boundaries; no medical determination | Caregiver hub / resources | Scattered across start/quick-action blocks | **Retain; one Caregivers Tools shelf** |
| `/tools/appointment-preparation` | Tool/checklist | Unassigned—editorial review; shared preparation tool | Dentistry; health; Care Travel; Advocacy | Browser-local/printable; sensitive-information caution | Multiple hubs | Repeated as task and CTA | **Retain; shared Tool with contextual links** |
| `/tools/funding-pathway-finder`, `/tools/funding-meeting-checklist`, `/benefits/appeal-readiness` | Tools/checklists | Funding & Benefits | Parents; Caregivers; Housing; Technology | Country/pathway and non-determinative boundaries; appeal target canonical route is `/benefits/appeal-readiness` | Funding hub/resources | Wrong legacy target `/benefits-appeal-readiness` appears in audit; repeated pathways | **Retain; correct surfaced links only after test** |
| `/tools/education-planning-template`, `/iep-prep`, `/iep-analyzer`, `/iep`, `/education/school-questions-checklist`, `/education/therapist-questions-checklist` | Tools/checklists/guides | Education & School Support | Parents; Rights & Advocacy | Much content U.S.-school-specific; label scope | Education hub/resources | Repeated in hero, grids, tools, footer; export is transactional | **Retain; consolidate discovery** |
| `/tools/assistive-technology-needs-guide`, `/technology/resource-pack` | Tool/printable | Assistive Technology & Communication | Education; Self-Advocacy; Funding; Housing | Non-prescriptive, local/print behavior | Technology hub/resources | Product catalog may displace practical tool; repeated pack CTA | **Retain; consolidate** |
| `/tools/my-life-plan`, `/self-advocates/resource-pack` | Tool/printable | Self-Advocacy & Adult Neurodiversity | Housing; Rights & Advocacy; Technology | Browser-local plan; no diagnosis assumption | Self-advocacy hub | Tools obscured by long rights content | **Retain; consolidate** |
| `/tools/foster-care-transition-plan`, `/foster-care/resource-pack` | Tool/printable | Foster & Adoptive Families | Parents; Caregivers; Education | Browser-local/print; child-welfare/legal scope varies | Foster hub | Repeated across starts/CTAs | **Retain; consolidate** |
| `/tools/housing-comparison-planner`, `/housing/provider-checklist`, `/housing/resource-pack` | Tool/checklist/printable | Housing & Independent Living | Funding; Caregivers; Self-Advocacy | Informational; local/print/share; no placement/eligibility promise | Housing hub | Scattered among long instructions | **Retain; consolidate** |
| `/parents/top-50-goals`, `/parents/resource-pack` | Tool/printable | Parents & Families | Education; Caregivers; Funding | Browser-local/print; applicability varies | Parents hub | Pack/action wording needs accuracy | **Retain** |
| `/caregivers/resource-pack`, `/caregivers/benefits-guide` | Printable/guide | Caregivers | Parents; Funding; Veterans; Housing | Benefits scope varies by country | Caregiver hub | Duplicate benefits/pack promotions | **Retain; reduce duplicates** |
| `/advocates/legal-navigator`, `/advocates/find-representatives`, `/advocates/resource-pack`, `/iep-analyzer` | Guide/tool/printable | Rights & Advocacy (except shared IEP analyzer) | Education; Self-Advocacy; Housing | Legal jurisdiction/representative scope must be labeled | Advocacy hub/resources | Long landing prose duplicates focused guides | **Retain** |
| `/dentistry/sensory-friendly`, `/dentistry/resource-pack` | Checklist/printable | Accessible Dental Care | Health; Technology; Funding | Directory discovery ≠ clinical recommendation | Dentistry hub | Repeated appointment/find-care CTA | **Retain** |
| `/veterans/resource-pack`, `/veterans/state-benefits` | Printable/navigator | Veterans & Military Families | Housing; Caregivers; Rights & Advocacy | U.S./VA state focus; label alternatives | Veterans hub | Stale counts and claim verification | **Retain** |
| `/womens-health/postpartum-checklist` | Checklist | Women’s Health & Maternal Support | Caregivers; health | U.S. safety contacts and postpartum scope | Women’s hub | Must not imply prenatal/pregnancy-loss coverage | **Retain** |
| `/benefits-calculator`, `/transition-timeline`, `/compare`, `/toolkit` | Generic public tools | Unassigned—editorial review | Needs controlled mapping | Scope/region needs audit | Resources/legacy menus | Generic names and ownership unclear | **Review before primary placement** |
| `/tools/speech-progress-tracker` | Tool landing | Unassigned—editorial review | Likely Technology/Communication only after editorial decision | Private/session flows excluded | Direct route/legacy tools | Root landing differs from protected state routes | **Retain landing; do not expose private flows** |

## D. Focused guide families and deterministic ownership

The following compact inventory names all source-declared focused **public** route families. It is not a claim that each child page has been production-tested; it identifies the proper canonical home and prevents duplicative rewrites.

| Public guide family (literal members in Appendix) | Primary hub | Related hubs | Applicability evidence | Current surface | Risk / recommended action |
|---|---|---|---|---|---|
| `/parents/*` focused guides, stories, pack, goals | Parents & Families | Education; Funding; Caregivers; Rights & Advocacy | `international` child exists; school/financial content has country-specific claims | Parent hub, legacy menus/resources | **Retain/reorganize**; move duplicated landing prose to children; stories moderation remains private workflow |
| `/caregivers/*` focused guides and plan-sharing landing | Caregivers | Parents; Funding; Veterans; Housing | `international` child; U.S./Canada/UK/Australia page material | Caregiver hub | **Retain/reorganize**; keep private/share controls out of general nav |
| `/self-advocates/*` focused guides/pack | Self-Advocacy & Adult Neurodiversity | Rights & Advocacy; Housing; Technology | `international` child; rights/work content needs country labels | Self-advocacy hub | **Retain/reorganize**; do not narrow eligibility to neurodivergence |
| `/foster-care/*` focused guides/pack | Foster & Adoptive Families | Parents; Education; Rights & Advocacy; Caregivers | `international` child; many U.S. legal/welfare statements | Foster hub | **Retain/reorganize**; preserve children alias redirect |
| `/veterans/*` guide libraries, state navigator, pack, crisis | Veterans & Military Families | Caregivers; Housing; Rights & Advocacy | Explicit U.S./VA plus international/Canada/UK alternatives | Veterans hub | **Retain/reorganize**; preserve separate crisis and audience library distinctions |
| `/education/*` focused guides/packs/checklists | Education & School Support | Parents; Rights & Advocacy; Self-Advocacy | `international` child; IEP/504/legal context is U.S.-specific | Education hub | **Retain/reorganize**; verify `/education/504` canonical link |
| `/funding/*` country/category guides | Funding & Benefits | Parents; Caregivers; Housing | Explicit U.S., Canada, UK/Europe, international routes | Funding hub | **Retain/reorganize**; distinguish separate grant/benefit products |
| `/advocates/*` legal/rights guides/pack | Rights & Advocacy | Education; Self-Advocacy; Housing | Explicit international child but legal claims vary | Advocacy hub | **Retain/reorganize**; source/review date required |
| `/housing/*` situation guides/pack/checklist | Housing & Independent Living | Funding; Self-Advocacy; Caregivers | `international` child; other routes largely U.S. program-specific | Housing hub | **Retain/reorganize**; no availability/waitlist guarantees |
| `/technology/*` focused guides/pack | Assistive Technology & Communication | Self-Advocacy; Education; Funding; Housing | U.S. program/funding claims mixed with global framing | Technology hub | **Retain/reorganize**; do not surface unverified `/technology/smart-home` |
| `/dentistry/*` focused guides/pack | Accessible Dental Care | Health hubs; Technology; Funding | `international` child; region-specific coverage/New York discovery | Dentistry hub | **Retain/reorganize**; use verified directory query only |
| `/womens-health/postpartum*` | Women’s Health & Maternal Support | Caregivers; health/advocacy | U.S. maternal/crisis contacts; postpartum-only scope | Women’s hub | **Retain** with safety and region boundaries |
| `/history/what-was-9-11` | Accessible History & Storytelling | Education; Parents | U.S.-focused subject; child/teacher guidance | History hub/sitemap | **Retain**; no substitute stories collection claimed |
| `/guides/*`, `/benefits*`, `/financial-benefits`, `/grants`, `/planning-ahead`, `/future-planning`, `/letter-of-intent`, `/employment*`, `/playbooks/*` | **Unassigned—editorial review** unless controlled editorial ownership confirms one | Cross-hub based on subject | Several are U.S./country-sensitive; route alone does not establish one home | Legacy menus, footer, hubs, sitemap | **Retain; classify and map before library promotion**; do not duplicate into a hub by title alone |

## E. Find Local Support, community, commerce, and contribution inventory

| Route / family | Content family/source | Primary hub | Related hubs | Applicability | Current surface | Duplication/risk | Recommendation |
|---|---|---|---|---|---|---|---|
| `/find-help` | Local-support entry; `FindHelp` | Sitewide Find Local Support | All via need/topic, not a hub catalogue | Location-aware discovery; source contains regional claims requiring verification | Header legacy panels, footer, internal CTAs | Repeats hubs, tools, regions, professionals, crisis, sponsorship | **Retain URL; reorganize** as short entry page |
| `/directory`, `/directory/{continent}` | Directory results; DB/static backed; filters and map/list | Sitewide Find Local Support | Contextual to all hubs | URL supports region/country/state/city; listings are discovery, not endorsement/availability | Header Search, Find Help, hub local blocks, sitemap | Competes with `/professionals`; parameter vocabulary inconsistent | **Retain canonical results route** |
| `/professionals`, `/professionals/:specialty` | Separate professional finder and redirect pattern | Sitewide Find Local Support | Contextual | US-state default vs directory broader scope | Header/footer/Find Help/legacy | Duplicate results model; safe query parity unproven | **Retain during review; do not redirect yet** |
| `/organization/:slug`, `/condition/:slug/directory/:type` | Directory alias patterns | Sitewide Find Local Support | Contextual | Query-driven | Legacy/inbound paths | Query semantics need testing | **Retain existing redirects; verify** |
| `/list-your-practice`, `/claim-listing`, `/my-listing` | Provider/listing contribution/ownership | Unassigned—editorial review | Get Involved/Directory, not visitor support | Location/form context varies | Find Help, directory cards | Must remain distinct from search results; submission/claim workflows are not content | **Retain; secondary; do not expose submissions** |
| `/support-groups`, `/community/ask` | Community support | Unassigned—editorial review | Contextual | Coverage/participation data not audited | Resources/Find Help | Could be mistaken for directory/local support | **Review labels and ownership** |
| `/get-involved` | Contribution chooser | Sitewide Get Involved | Volunteers; hub partnership; Magazine | General | Primary nav | Existing cards duplicate/mislabel destinations | **Retain; reorganize only to verified routes** |
| `/volunteers`, `/volunteers/partner-with-us` | Hub plus application/outside opportunity content | Volunteering & Contributing | History; Veterans; Caregivers | Static external listings need regional/currentness review | Hub, Get Involved | Outside listings vs Ability Village application blurred | **Retain; clearly separate** |
| `/{hub}/partner-with-us` public family | Hub partnership routes for 16 roots | Respective canonical hub | Registry related hubs | General, with hub context | Hub support/legacy | Not People/feedback; should follow free help | **Retain; contextual post-support path** |
| `/magazine` | Magazine preview/publication landing | Sitewide Magazine | All hubs only when a verified connection exists | General | Primary nav, hub promotions, footer | Current full hub grid duplicates `/hubs`; sales facts unverified | **Retain; reorganize as publication journey** |
| `/sponsors`, `/sponsor` | Sponsorship marketplace / existing alias | Sitewide Get Involved; commercial | Contextual hubs/resources | Operational only when inventory/auth/provider are configured | Get Involved/header/footer | Must not be donation/editorial endorsement | **Retain route; promote only when operational** |
| `/give`, `/give/*`, `/donate` | Fundraising info/pending flows; `/donate` existing alias to `/sponsors` | Sitewide Get Involved; commercial | Unassigned—editorial review | Provider readiness explicitly pending in audit | Header Support/legacy | Donation intent → sponsorship is semantically mismatched; do not change without replacement | **Retain; limit promotion; review alias** |
| `/shop`, `/store` | External merchandise / existing alias | Sitewide commercial | Contextual only | Product facts are volatile/external | Resources/footer/CTA | Not a free resource or donation; pricing/availability claims need review | **Retain; place after free guidance** |
| `/feature-requests` | Feedback/feature request | Unassigned—editorial review | Get Involved only if intended purpose is confirmed | General | Get Involved | Used for distinct content/feature cards without proof of distinction | **Review before relabeling** |
| `/events/submit`, `/podcasts/submit` | Submission entry points | Excluded from content IA | N/A | Submission workflow | N/A | Do not expose or inventory submission data | **Exclude from public IA; retain operationally** |

## F. Dynamic collections and source rules

| Dynamic family | Source / published rule | Inventory mapping rule | Region rule | Recommendation |
|---|---|---|---|---|
| Articles | `blog_posts`; sitemap selects `published=true`; aggregate inventory returned 39 published | **Primary hub: Unassigned—editorial review.** Use structured mapping, not category/tag guesswork | Existing country enum is metadata, not localization proof | Keep `/blog`; surface as Articles & Stories only after metadata review |
| Podcast shows and episodes | `podcast_shows`/`podcast_episodes`; published-show sitemap; source attribution/moderation | **Primary hub: Unassigned—editorial review** until exact existing hub tags are validated | Exact record region tags/All regions only | Keep `/podcasts`; do not assign/show in hubs without verified relevance |
| Events | `events`; sitemap selects upcoming/ongoing | **Primary hub: Unassigned—editorial review** | Event-record location/status only | Keep events separate/type-labelled; do not treat as directory coverage |
| Conditions | Imported canonical slug list plus condition detail route | **Primary hub: Unassigned—editorial review** | Individual content must state jurisdiction where relevant | Keep Conditions A–Z as shared library; retain plural canonical route |
| Directory | `directory_listings` plus reviewed public router/fallback; maps use type/location combinations | No content-hub ownership. Use contextual access only | Directory URL scope controls result; do not imply guide localization | `/directory` is canonical results system |
| CMS public pages | Published or due-scheduled CMS route via `/:slug` | **Primary hub: Unassigned—editorial review** until CMS field is governed | Record-level only | Keep catch-all; add controlled metadata/collision/indexing governance before library promotion |
| CMS navigation/redirects | Live CMS records, not supplied in inventory | No assumptions permitted | N/A | Private admin audit required before changes; do not enumerate records here |

## G. Current sitemap coverage and discoverability risk

`server/sitemap.ts` confirms a sitemap index with pages, conditions, blog, events, directory-professionals, directory-organizations, and podcasts sections. It intentionally describes static pages as canonical indexable public information and excludes private account/editor/submission/checkout/preview/tool-state routes.

| Sitemap source | Confirmed inclusion rule | IA implication | Review needed |
|---|---|---|---|
| `sitemap-pages.xml` | Hand-maintained static array | Useful but can drift from `App.tsx` public routes | Add controlled route coverage process; static last-modified currently uses generation time |
| `sitemap-conditions.xml` | Canonical condition slug list | Confirms plural condition details are canonical | Keep singular alias redirect; verify content/source/location quality |
| `sitemap-blog.xml` | `blog_posts WHERE published=true` | Published articles are indexable without forced hub mapping | Confirm empty states and editorial metadata |
| `sitemap-events.xml` | `status IN ('upcoming','ongoing')` | Avoids past-event discovery in sitemap | Review event detail/content currentness |
| Directory sitemap sections | Distinct type plus location filter combinations | Directory results, not individual listing detail pages | Confirm desired search indexing and filter canonicalization |
| `sitemap-podcasts.xml` | Published shows | Podcasts have canonical discovery | Keep record/source attribution and episode strategy under review |

## H. Complete public literal-route appendix

This appendix records each **literal public/candidate-public route declaration** from `App.tsx`, grouped for readability. Routes are source declarations—not a statement that the content is current, indexable, suitable for global navigation, or safe to redirect. Parameterized public patterns follow the literal lists. Existing redirect aliases are marked **(redirect)**; focus on the canonical destination for new navigation.

### H1. Core, directory, trust, and editorial

```text
/
/directory
/directory/africa
/directory/south-america
/directory/middle-east
/directory/asia-pacific
/directory/central-america
/directory/caribbean
/hubs
/support-hubs
/community-participation
/conditions
/resources
/resources/parent-library
/resource-standards
/resource-concerns
/about
/about/one-pager
/contact
/privacy
/terms
/accessibility
/editorial-standards
/blog
/magazine
/podcasts
/events
/events/calendar
/support-groups
/find-help
/professionals
/es
/flyer
/newsletter/confirm
```

### H2. Canonical hubs, health, and hub partnerships

```text
/parents
/caregivers
/self-advocates
/foster-care
/veterans
/education
/funding
/advocates
/dentistry
/womens-health
/mens-health
/medical-tourism
/housing
/technology
/volunteers
/history

/parents/partner-with-us
/caregivers/partner-with-us
/self-advocates/partner-with-us
/foster-care/partner-with-us
/veterans/partner-with-us
/education/partner-with-us
/funding/partner-with-us
/advocates/partner-with-us
/dentistry/partner-with-us
/womens-health/partner-with-us
/mens-health/partner-with-us
/medical-tourism/partner-with-us
/housing/partner-with-us
/technology/partner-with-us
/volunteers/partner-with-us
/history/partner-with-us

/womens-health/postpartum
/womens-health/postpartum-checklist
```

### H3. Parents, caregivers, self-advocacy, foster care, and advocacy children

```text
/parents/newly-diagnosed
/parents/school-rights
/parents/therapy
/parents/financial
/parents/emotional
/parents/siblings
/parents/single-parents
/parents/international
/parents/resource-pack
/parents/top-50-goals
/parents/stories

/caregivers/family
/caregivers/professional
/caregivers/burnout
/caregivers/respite
/caregivers/legal-financial
/caregivers/paid-programs
/caregivers/end-of-life
/caregivers/international
/caregivers/resource-pack
/caregivers/benefits-guide
/caregivers/plan/sharing

/self-advocates/rights
/self-advocates/employment
/self-advocates/housing
/self-advocates/healthcare
/self-advocates/voting
/self-advocates/college
/self-advocates/international
/self-advocates/resource-pack

/foster-care/parents
/foster-care/children-disabilities
/foster-care/financial
/foster-care/transition
/foster-care/legal
/foster-care/adoption
/foster-care/agencies
/foster-care/international
/foster-care/support
/foster-care/trauma
/foster-care/mental-health
/foster-care/resource-pack

/advocates/legal-navigator
/advocates/iep
/advocates/ada
/advocates/employment
/advocates/housing
/advocates/legal-aid
/advocates/international
/advocates/find-representatives
/advocates/resource-pack
```

### H4. Veterans, education, funding, housing, technology, dentistry, and history children

```text
/veterans/mental-health
/veterans/benefits
/veterans/housing
/veterans/transportation
/veterans/employment
/veterans/legal
/veterans/women
/veterans/caregivers
/veterans/international
/veterans/resource-pack
/veterans/benefits-guide
/veterans/crisis-situations
/veterans/benefits-back-pay
/veterans/before-discharge
/veterans/after-discharge
/veterans/dd214
/veterans/first-va-claim
/veterans/va-healthcare
/veterans/benefits-review
/veterans/state-benefits
/veterans/civilian-transition
/veterans/family-reintegration
/veterans/everyday-support
/veterans/directory/submit

/education/early-intervention
/education/iep
/education/504
/education/college
/education/vocational
/education/homeschooling
/education/international
/education/evaluations-assessments
/education/resource-pack
/education/school-options-guide
/education/school-questions-checklist
/education/school-safety-emergency-guide
/education/therapist-questions-checklist
/education/therapist-questions-checklist/export

/funding/federal
/funding/states
/funding/waivers
/funding/able-trusts
/funding/grants
/funding/canada
/funding/uk-europe
/funding/international

/housing/section-8
/housing/supported-living
/housing/group-homes
/housing/aging-out
/housing/veterans
/housing/senior
/housing/modifications
/housing/international
/housing/resource-pack
/housing/provider-checklist

/technology/aac
/technology/hearing
/technology/funding
/technology/apps
/technology/vision
/technology/mobility
/technology/schools
/technology/resource-pack

/dentistry/sensory-friendly
/dentistry/sedation
/dentistry/oral-health
/dentistry/insurance
/dentistry/international
/dentistry/resource-pack

/history/what-was-9-11
```

### H5. Public tools, guides, planning, community, commerce, and contribution candidates

```text
/tools/care-information-sheet
/tools/care-team-question-builder
/tools/medication-change-tracker
/tools/appointment-preparation
/tools/housing-comparison-planner
/tools/funding-pathway-finder
/tools/funding-meeting-checklist
/tools/education-planning-template
/tools/assistive-technology-needs-guide
/tools/my-life-plan
/tools/caregiver-respite-planner
/tools/foster-care-transition-plan
/tools/speech-progress-tracker

/iep-analyzer
/benefits-calculator
/iep-prep
/transition-timeline
/compare
/toolkit
/benefits-guide
/benefits/appeal-readiness
/financial-benefits
/grants
/planning-ahead
/future-planning
/letter-of-intent
/employment
/employment/readiness
/guides/getting-started
/guides/using-ability-village
/guides/taxes-credits-records
/guides/communication-choices
/guides/community-health-centers
/guides/international-rights
/guides/canada-benefits
/guides/medical-vs-educational-disability
/guides/puberty-support
/iep
/playbooks
/playbooks/early-intervention
/playbooks/school-age
/playbooks/transition
/playbooks/adult
/playbooks/senior
/future-care-plan
/future-care-plan/assessment
/future-care-plan/start
/future-care-plan/circle
/future-care-plan/navigator
/future-care-plan/dashboard
/future-care-plan/track
/community/ask
/gardening
/crisis-support
/crisis/report-abuse-neglect
/crisis-playbook

/get-involved
/volunteers
/list-your-practice
/claim-listing
/my-listing
/feature-requests
/sponsors
/give
/give/build-the-village
/give/monthly
/give/fundraise
/give/tribute
/give/corporate
/give/impact
/give/village-wall
/shop
/petiton_for_dental_care
/embed/dental-access-petition
```

### H6. Existing literal redirect aliases — retain unless a verified replacement is approved

```text
/crisis → /crisis-support
/conferences → /events
/after-parent-dies → /planning-ahead
/critical-incident-report → /crisis/report-abuse-neglect
/start-here → /guides/getting-started
/how-to-use → /guides/using-ability-village
/legal-advocacy → /advocates/legal-navigator
/law → /advocates/legal-navigator
/taxes → /guides/taxes-credits-records
/communication-choices → /guides/communication-choices
/spelling-typing-to-communicate → /guides/communication-choices
/behavioral-assessments → /education/evaluations-assessments
/government-reps → /advocates/find-representatives
/top-50-goals → /parents/top-50-goals
/community-health-centers → /guides/community-health-centers
/readiness → /employment/readiness
/international-rights-benefits → /guides/international-rights
/store → /shop
/donate → /sponsors
/sponsor → /sponsors
/register → /account
/health/mens → /mens-health
/health/womens → /womens-health
/foster-care/children-with-disabilities → /foster-care/children-disabilities
/condition/:slug → /conditions/:slug
/business-directory → /employment (review needed: semantic mismatch)
```

### H7. Parameterized public/content route patterns

| Pattern | Source type | Inventory disposition |
|---|---|---|
| `/blog/:slug` | Published record detail | Keep canonical article detail; mapping is editorial review |
| `/podcasts/:slug` | Published show detail | Keep canonical show detail; source attribution |
| `/podcasts/:showSlug/episodes/:episodeSlug` | Published episode detail | Keep record/publisher relationship; no hub inference |
| `/events/:id` | Event record detail | Keep if published/status appropriate |
| `/conditions/:slug`, `/conditions/:slug/resource-pack` | Condition record/detail | Canonical plural pattern |
| `/professionals/:specialty` | Existing redirect | Retain; verify resulting Directory filter |
| `/organization/:slug` | Existing redirect | Retain; verify query relevance |
| `/condition/:slug/directory/:type` | Existing redirect | Retain; verify type semantics |
| `/veterans/civilian-transition/:slug`, `/veterans/family-reintegration/:slug`, `/veterans/everyday-support/:slug` | Guide-library details | Retain; do not merge audiences by title |
| `/:hub/crisis-support`, `/:hub/crisis-situations` | Generic emergency guide aliases | Retain cautiously; validate each hub-specific target before global exposure |
| `/about/one-pager/:audience` | Audience material | Retain; review content scope |
| `/:slug` | CMS public catch-all | Keep; requires CMS metadata/collision/sitemap governance |

## I. Explicitly excluded route classes

The following are **not** public content inventory items and must not be surfaced in navigation, public sitemaps, this mapping, or implementation testing:

| Excluded class | Route class / reason |
|---|---|
| Administration and editorial workspaces | `/admin*`, `/editors*`, CMS management, migration/analytics/approval dashboards |
| Account/authenticated pages | `/account`, registration/account-state destinations, authenticated listing management |
| CMS preview | `/cms-preview/:id` |
| Private/session/share tool state | Speech-tracker privacy, consent, dashboard, person/session/review/export/invite/share paths; shared caregiver plan token path; future-care dashboard/state paths; tool-state flows not intended for global discovery |
| Form/submission workflows | Event/podcast submissions, private application/submission endpoints, and any actual contact/volunteer/listing/petition submissions or records |
| Transactional/checkout states | Sponsor cart/checkout/private profile, fundraising transaction states, newsletter confirmation, external shop checkout |
| Dynamic private data | Contact submissions, volunteer applications, listing claims (including `/claim-listing/:id`), petition supporters, CMS redirect/navigation records, account data, saved resources, analytics, or directory submissions |
| Error/fallback | `/404` and unmatched route fallback |

## Implementation handoff

Use this document with `content-to-hub-mapping.md` for ownership and `merge-redirect-register.md` for URL safety. Before making a route global, verify: **(1)** it loads publicly, **(2)** it has relevant content, **(3)** its label matches the result, **(4)** it has accurate scope/region/status, and **(5)** it does not duplicate a canonical discovery path.
