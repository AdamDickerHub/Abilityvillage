# Content-to-hub mapping and source-of-truth rules

**Purpose:** implementation rules for assigning content once, cross-linking it many times, and avoiding invented mappings.  
**Authority reviewed:** `shared/hubArchitecture.ts`, `client/src/App.tsx`, `server/sitemap.ts`, global audit reports, all 16 hub audits, and the published-content catalog summary.

## 1. Authoritative-source rule

### 1.1 Hub identity and relationships

> **`shared/hubArchitecture.ts` is the authoritative source for the canonical 16 hubs.**

Use its `id`, `rootPath`, visitor-facing `title`, `groupId`, `description`, `relatedHubIds`, and `primaryContentHome` for all of the following:

- `/hubs` directory cards and filtering;
- homepage hub discovery;
- header hub menu and mobile equivalent;
- footer Hubs group;
- breadcrumbs (`Home > Hubs > [title]`);
- related-hub cards;
- hub labels in resource metadata; and
- magazine/hub presentation labels where the visual layer provides only presentation metadata.

**Do not** use hard-coded copies, CMS navigation records, current/legacy H1 strings, or hub-page copy as a competing authority for a hub’s name/order/path. `currentTitle` is evidence of current page language, not a reason to create an alternate hub.

### 1.2 Route authority

- **Public route pattern:** `client/src/App.tsx` is the source declaration.
- **Existing in-app alias/redirect behavior:** explicit `RedirectTo` declarations in `App.tsx` are evidence of current client routing.
- **Live CMS redirects:** `cms_redirects` are live administrative data and were not enumerated. They must be privately audited for loops/chains/overlap before modification.
- **Indexability:** `server/sitemap.ts` establishes sitemap generation, not content quality or complete route coverage.
- **Publication state:** use the relevant record/source rule—not a card link alone. Blog sitemap uses `published=true`; event sitemap uses `upcoming`/`ongoing`; podcast sitemap uses published shows.

### 1.3 Content mapping authority

| Content family | Current source of record | Primary-hub rule | Related-hub rule |
|---|---|---|---|
| Hub landing / focused hub child path | Route family + registry | Deterministic from canonical parent family where listed below | Registry `relatedHubIds`, plus controlled editorial links where relevant |
| Static resource card | Local `Resources.tsx` / focused page code | **Unassigned—editorial review** unless a route family is deterministic | Add only after editorial verification; never infer from marketing label |
| Blog post | `blog_posts` | **Unassigned—editorial review.** Current schema has category/tags/country but no structured primary hub | Existing category/tag may inform review but must not be auto-published as hub ownership |
| Podcast show/episode | `podcast_shows` / `podcast_episodes` | **Unassigned—editorial review** until exact existing hub tag is validated for public use | Use exact validated record tag(s); do not infer local availability |
| Event | `events` | **Unassigned—editorial review** | Use event-specific subject/region only after record review |
| Condition detail/pack | Condition catalogue + route | **Unassigned—editorial review**; conditions are shared library content, not a new hub | Curate relevant links only with source/scope/wording check |
| Tool/checklist/printable | Declared route + tool implementation | Deterministic only when its route/focus is clearly hub-specific | Cross-link through a shared-resource rule, never copy tool content |
| Directory listing | `directory_listings`/directory source | No primary hub. Directory is a support service, not hub-owned content | Contextual entry only; preserve query/location semantics |
| CMS page | `cms_pages` catch-all | **Unassigned—editorial review** until CMS adds controlled primary-hub/type/region fields | No auto-assignment from slug/title |
| Magazine material | Magazine page and confirmed editorial records | No hub assignment without a confirmed relevant feature | A generic accurate preview can be linked; do not imply a hub feature exists |

### 1.4 Assignment gate

A resource may receive a primary hub only when all four items are true:

1. **Ownership is deterministic** from a canonical route family or approved editorial field.
2. **The route/content is publicly available** and appropriate to show.
3. **Applicability is known** (global, country/region, or explicitly not localized).
4. **The assignment improves navigation** rather than duplicating a hub’s content.

If any item fails, set **Primary hub = Unassigned—editorial review**. This is a governance state, not public-facing copy.

## 2. Canonical 16-hub mapping

| Group | Hub ID | Visitor-facing name | Canonical root | Registry primary content home | Registry related hubs | Deterministic child/content families | Mapping notes |
|---|---|---|---|---|---|---|---|
| Family & Everyday Support | `parents` | Parents & Families | `/parents` | `/parents` | Education; Funding; Caregivers; Rights & Advocacy | `/parents/*` focused guides, resource pack, goals, stories | Use cross-links to Education/Funding; do not duplicate guides on the root. |
| Family & Everyday Support | `caregivers` | Caregivers | `/caregivers` | `/caregivers` | Parents; Funding; Veterans; Housing | `/caregivers/*`; caregiver-specific tools and printable/planning paths | Private plan-sharing/session behavior is not library/global-navigation content. |
| Family & Everyday Support | `self-advocates` | Self-Advocacy & Adult Neurodiversity | `/self-advocates` | `/self-advocates` | Rights & Advocacy; Housing; Assistive Technology & Communication | `/self-advocates/*`, My Life Plan, self-advocacy pack | Keep scope inclusive of disabled self-advocates; do not reduce to neurodiversity. |
| Family & Everyday Support | `foster-care` | Foster & Adoptive Families | `/foster-care` | `/foster-care` | Parents; Education; Rights & Advocacy; Caregivers | `/foster-care/*`, transition planner/pack | Preserve alias `/foster-care/children-with-disabilities` separately as redirect. |
| Family & Everyday Support | `veterans` | Veterans & Military Families | `/veterans` | `/veterans` | Caregivers; Housing; Rights & Advocacy | `/veterans/*` guide libraries/state/resource/crisis content | Keep Veteran vs family/civilian libraries distinct; dedicated crisis route is safety-critical. |
| Learning, Rights & Future Planning | `education` | Education & School Support | `/education` | `/education` | Parents; Rights & Advocacy; Self-Advocacy & Adult Neurodiversity | `/education/*`, education-specific tools/packs/checklists | U.S. school-law material requires clear labels; shared IEP tools may cross-link. |
| Learning, Rights & Future Planning | `funding` | Funding & Benefits | `/funding` | `/funding` | Parents; Caregivers; Housing | `/funding/*`, funding-specific tools | Keep distinct guide products (`/funding/grants`, `/grants`, etc.) separate until editorial scope confirms relation. |
| Learning, Rights & Future Planning | `advocates` | Rights & Advocacy | `/advocates` | `/advocates` | Education; Self-Advocacy & Adult Neurodiversity; Housing | `/advocates/*`, legal navigator/representative finder/pack | Legal scope should be region-marked; IEP analyzer is shared with Education. |
| Health & Wellbeing | `dentistry` | Accessible Dental Care | `/dentistry` | `/dentistry` | Women’s Health; Men’s Health; Assistive Technology & Communication; Funding | `/dentistry/*`, sensory checklist/pack; contextual appointment tool | Directory listing results are not clinical recommendations/ownership. |
| Health & Wellbeing | `womens-health` | Women’s Health & Maternal Support | `/womens-health` | `/womens-health` | Men’s Health; Dentistry; Caregivers; Rights & Advocacy | `/womens-health/postpartum`, postpartum checklist | Do not claim unbuilt pregnancy-loss/prenatal content is assigned. |
| Health & Wellbeing | `mens-health` | Men’s Health | `/mens-health` | `/mens-health` | Women’s Health; Veterans; Caregivers; Dentistry | Root and shared health/appointment/crisis resources only | No deterministic focused Men’s guide family was evidenced; do not invent one. |
| Health & Wellbeing | `medical-tourism` | Care Travel Planning | `/medical-tourism` | `/medical-tourism` | Assistive Technology & Communication; Housing; Dentistry; Caregivers | Root, partner path, context links to verified shared tool/guides | Keep route; label only after coherent sitewide naming update. No fictive verification/aftercare guide. |
| Access & Independent Living | `housing` | Housing & Independent Living | `/housing` | `/housing` | Self-Advocacy & Adult Neurodiversity; Funding; Caregivers | `/housing/*`, comparison planner/provider checklist/pack | Veterans housing page belongs to Housing family but needs contextual Veteran link, not duplicate content. |
| Access & Independent Living | `technology` | Assistive Technology & Communication | `/technology` | `/technology` | Self-Advocacy & Adult Neurodiversity; Education; Housing; Funding | `/technology/*`, needs guide/resource pack | Do not map unverified `/technology/smart-home`; product/vendors are not primary content. |
| Community & Participation | `volunteers` | Volunteering & Contributing | `/volunteers` | `/volunteers` | History; Veterans; Caregivers | `/volunteers` hub/application context and partner path | External opportunity records are review-required; application is not a directory record. |
| Community & Participation | `history` | Accessible History & Storytelling | `/history` | `/history` | Education; Volunteering & Contributing; Parents | `/history/what-was-9-11`; books/partnership context | Future “Coming next” topics are not content families. |

### Presentation-name crosswalk

| Canonical visitor-facing name | Existing/current source label that may remain during copy migration | Canonical route | Instruction |
|---|---|---|---|
| Parents & Families | Parents Resource Hub | `/parents` | Standardize display; retain route. |
| Self-Advocacy & Adult Neurodiversity | Self-Advocates Resource Hub / `Self Advocacy & Adult Neurodiversity` | `/self-advocates` | Add hyphen; preserve broad inclusion. |
| Foster & Adoptive Families | Foster Care Resource Hub | `/foster-care` | Standardize display; retain route. |
| Veterans & Military Families | Veterans Resource Hub | `/veterans` | Standardize display; retain route. |
| Education & School Support | Education Resource Hub | `/education` | Standardize display; retain route. |
| Funding & Benefits | Funding & Grants Resource Hub | `/funding` | Standardize display; retain route. |
| Rights & Advocacy | Advocates & Legal Resource Hub | `/advocates` | Standardize display; retain route. |
| Accessible Dental Care | Dentistry Resource Hub | `/dentistry` | Standardize display; retain route. |
| Women’s Health & Maternal Support | Women’s Health Resource Hub | `/womens-health` | Standardize display; retain route. |
| Care Travel Planning | Medical Tourism Resource Hub | `/medical-tourism` | Keep URL; change visitor label coherently, not piecemeal. |
| Housing & Independent Living | Housing Resource Hub | `/housing` | Standardize display; retain route. |
| Assistive Technology & Communication | Assistive Technology Resource Hub | `/technology` | Standardize display; retain route. |
| Volunteering & Contributing | Volunteers Resource Hub | `/volunteers` | Standardize display; retain route. |
| Accessible History & Storytelling | History Resource Hub | `/history` | Standardize display; retain route. |

## 3. Shared resource families: primary-home and related-hub rules

### 3.1 Core shared families

| Shared resource family | Canonical primary home | Primary-home rule | Related-hub rule | Region/applicability rule | Prohibited treatment |
|---|---|---|---|---|---|
| Start Here | `/start-with-your-situation` with focused guide `/guides/getting-started` | Sitewide orientation, not a hub | Each hub may show **Not sure? Start Here** as secondary only | General | Do not send a visitor back after they select a hub. |
| Hub directory | `/hubs` | Registry-driven directory of all 16 hubs | Link from header/footer/home; do not reproduce full cards on Magazine/Find Help | General | Do not turn group headings into a compulsory navigation layer. |
| Resource index | `/resources` | Shared format/task discovery | Link from hubs to filtered/contextual entries once metadata is real | Record-level only | Do not duplicate `/blog`, `/podcasts`, or directory result sets. |
| Conditions A–Z | `/conditions` and `/conditions/:slug` | Shared condition library | Curate from hub page only where content is relevant and wording/source have been reviewed | Condition-level only | Do not infer a diagnosis, treatment, or local eligibility. |
| Articles & Stories | `/blog` and `/blog/:slug` | Canonical chronological editorial collection | Associate with a hub only via approved primary/related hub metadata | Schema country is not localization proof | Do not fabricate hub shelves or automatic category-to-hub mappings. |
| Podcasts | `/podcasts` and detail routes | Canonical source-attributed audio catalogue | Link/show by exact validated published tag | Exact record region/tag only | Do not copy publisher content or imply local availability. |
| Videos | No verified standalone route | No canonical destination yet | Use only individually verified cards | Per asset | Do not add `/videos` or a global Videos nav item. |
| Printables | `/flyer`, existing packs and tool print actions | Each source route remains canonical | Index as Printable after type/hub/region verification | Per item | Do not promise download if the actual behavior is print/save. |
| Interactive tools | Existing individual tool route | Each tool route is canonical | Cross-link by use case; retain privacy/no-determination notices | Tool-specific | Do not expose private/session/share routes in general navigation. |
| Find Local Support | `/find-help` gateway; `/directory` results | Directory owns results/filter state | Hubs link via one contextual Find Support block | Directory URL determines scope | Do not treat listings as content, endorsement, availability, or guaranteed locality. |
| Crisis/urgent support | `/crisis-support` and validated dedicated/hub safety routes | Safety journey distinct from normal information architecture | Contextual urgent callout can appear in any hub | Explicit regional labeling required | Do not put emergency help into routine task sequence or generic directory result. |
| Events | `/events` / calendar/detail | Event collection owns event discovery | Contextual links only for verified topic/region relevance | Event record location/status | Do not turn into generic local-support claims. |
| Community / support groups | Existing dedicated routes | Separate community journey | Link contextually after destination/content verification | Coverage may vary | Do not make it a default Resources type or substitute for directory. |

### 3.2 Cross-cutting topics that are **not** new hubs

| Topic | Primary-home decision | Related-hub use | Notes |
|---|---|---|---|
| Future planning | Existing `/future-planning`, `/planning-ahead`, `/letter-of-intent`, and focused family/funding content remain separate pending editorial taxonomy | Parents, Caregivers, Self-Advocacy, Funding, Housing, Veterans as appropriate | No new top-level hub; map individual items editorially. |
| Employment | Existing `/employment` and focused self-advocacy/veteran/advocacy/education routes | Self-Advocacy, Veterans, Education, Rights & Advocacy | Route title alone does not determine one hub. |
| Benefits | Funding & Benefits for broad benefit discovery; retain audience-specific guide routes | Parents, Caregivers, Veterans, Housing, Technology | Do not merge paths whose interaction/audience differs. |
| Education / school support | Education & School Support | Parents, Rights & Advocacy, Technology, Foster Care | U.S.-specific law needs exact labels. |
| Rights / legal navigation | Rights & Advocacy | Education, Self-Advocacy, Housing, Foster Care, Veterans | General information is not legal advice. |
| Health visit preparation | Shared `/tools/appointment-preparation` | Dentistry, Women’s Health, Men’s Health, Care Travel, Advocacy | Keep one tool, many contextual links. |
| Funding / technology | Technology has focused `/technology/funding`; Funding owns broader financial navigation | Technology, Funding, Education, Housing | Cross-link; do not merge unless editorial scope is identical. |
| Housing | Housing & Independent Living | Self-Advocacy, Funding, Caregivers, Veterans, Rights & Advocacy | No placement/availability/eligibility claim. |
| Local support | Directory results system | All hubs contextually | One Find Support module per hub, not repeated search blocks. |

### 3.3 Commercial and contribution rules

| Family | Primary home | Related-hub rule | Non-negotiable boundary |
|---|---|---|---|
| Magazine | `/magazine` | A hub may link to a relevant confirmed feature or accurate general preview only | Do not invent article, issue, pricing, launch, checkout, subscription, or hub coverage. |
| Volunteer with Ability Village | `/volunteers#volunteer-application` / Get Involved | Volunteering hub owns application; other hubs may contextual-link only | Keep private application records and outside listings separate. |
| Outside volunteer opportunities | `/volunteers` / verified directory or maintained source | Contextual to Community & Participation | A listing is not placement/availability/endorsement. |
| Sponsorship | `/sponsors` when inventory/provider/auth path is operational | Hub support section only after free guidance | Sponsorship is paid placement, not donation or editorial endorsement. |
| Fundraising | `/give` and child paths | Get Involved only with honest pending state | Do not call disabled/provider-pending flow a working donation journey. |
| Merchandise | `/shop` (external store) | Optional post-guidance link | Use Browse/View wording, current disclosure; never treat as a free resource. |
| Partnership | Existing `/{hub}/partner-with-us` | One Support This Hub link after main content | Not a People/feedback section; do not promise a reply time. |
| Provider/listing submission/claim | `/list-your-practice`, claim paths | Get Involved/Directory support only if label matches working form | Do not route “Submit organization” to browse-only `/directory`. |

## 4. Metadata contract for implementation

Create or govern the following fields before automating `/resources`, hub shelves, homepage latest content, or related-resource cards:

| Field | Required values / rules |
|---|---|
| `contentType` | `guide`, `checklist`, `tool`, `article`, `video`, `podcast`, `printable`; optionally `event` only if the library explicitly supports it. |
| `primaryHubId` | One registry ID or null/`unassigned`; never inferred from article category alone. |
| `relatedHubIds` | Zero or more registry IDs, editorially approved; cannot include duplicate primary ID. |
| `applicability` | `general` or a controlled region/country list; must state when content is not localized. |
| `sourceUrl` / source note | Required for external/current legal, medical, benefit, coverage, provider, or product claims where relevant. |
| `reviewedAt` | Genuine editorial/factual review date; do not use sitemap generation time. |
| `publicationStatus` | Must respect each source’s publication guard. |
| `canonicalPath` | One public route; all aliases/redirects resolve only after verified parity. |
| `audience` (optional) | Controlled label; not a replacement for primary hub. |

### Card display rule

Every library card should show **type**, **primary hub/topic** (only if assigned), and **applicable location** (only if verified). A card with `primaryHubId = null` should present its subject/type without pretending it belongs to a hub.

## 5. Mapping workflow

1. **Inventory:** import only public, published/available records; retain source-native identifiers and canonical route.
2. **Classify:** assign type and applicability first; leave primary hub blank where not certain.
3. **Editorial review:** assign exactly one primary hub only where material is substantively owned by that hub; assign related hubs sparingly.
4. **Validate:** test route, visible label, source/review date, region scope, and existing inbound links.
5. **Publish:** surface in `/resources` and eligible hub sections; hide an empty filtered shelf.
6. **Govern:** update the shared registry, not scattered page lists, for hub name/order/relationships.

## 6. Explicit do-not-map list

Do not assign the following automatically to a hub or surface them in public resource cards:

- private forms, applications, submissions, contact records, petition supporters, claim records, account data, saved items, analytics, or CMS workflow states;
- admin/editor/CMS-preview routes;
- session, share-token, person-specific, dashboard, export, or protected tool-state routes;
- placeholder/future History topics; unverified Videos; unapproved people/leader records;
- generic `reviewStatus` labels from the registry;
- location detection as a content-applicability label;
- product rankings, prices, availability, provider verification, response times, or launch dates that lack current evidence.

## 7. Acceptance checks

- Every hub name/root/related-hub card in header, footer, homepage, `/hubs`, breadcrumb, and hub page comes from the registry.
- Every resource has one primary hub **or** displays Unassigned internally pending editorial review; it never has two primary homes.
- Articles/podcasts/events do not receive fabricated hub assignments.
- A resource linked in multiple hubs uses the canonical URL; no duplicate content page is created.
- Region labels describe the record itself, not merely a user setting.
- Hub-specific Magazine, people, and editorial shelves render only actual approved/published material.
- Shared tools remain one canonical tool with contextual entry points, and private tool-state routes remain excluded.
