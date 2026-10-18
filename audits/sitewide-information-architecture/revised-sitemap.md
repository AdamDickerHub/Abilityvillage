# Revised visitor-facing sitemap

**Purpose:** target information architecture for implementation. This is a visitor-facing hierarchy, not a promise to create new content, replace working URLs, or redirect any route. Existing direct paths remain valid unless separately verified in the redirect register.  
**Route authority:** canonical hub roots and grouping come from `shared/hubArchitecture.ts`; route availability comes from `client/src/App.tsx`; indexability evidence comes from `server/sitemap.ts`.

## Navigation model

### Primary navigation — the six global destinations

1. **Start Here** — `/start-with-your-situation`
2. **Explore Our Hubs** — `/hubs`
3. **Resources & Tools** — `/resources`
4. **Magazine** — `/magazine`
5. **Get Involved** — `/get-involved`
6. **About** — `/about`

### Secondary controls

| Control | Target / behavior | Implementation rule |
|---|---|---|
| Search Directory | `/directory` | Use this label unless a real whole-site resource/hub search is implemented. |
| Find Local Support | `/find-help` → `/directory` | Keep as a focused local-support entry; Directory is the results destination. |
| Location preference | Existing country/region controls | Preserve general browsing; selection scopes directory results only unless content has explicit locale metadata. |
| Saved Resources | Existing secondary control | Preserve as secondary; verify empty-state, mobile and keyboard behavior. |
| Urgent support | `/crisis-support` plus contextual hub urgent routes | Separate emergency/crisis from routine navigation; label U.S.-specific numbers. |
| Contact | `/contact` | Secondary utility; do not make unverified form-type promises. |

## Site hierarchy

```text
Ability Village /
├── Start Here /start-with-your-situation
│   ├── Getting Started /guides/getting-started
│   └── How to use Ability Village /guides/using-ability-village
│
├── Explore Our Hubs /hubs
│   ├── Family & Everyday Support
│   │   ├── Parents & Families /parents
│   │   ├── Caregivers /caregivers
│   │   ├── Self-Advocacy & Adult Neurodiversity /self-advocates
│   │   ├── Foster & Adoptive Families /foster-care
│   │   └── Veterans & Military Families /veterans
│   ├── Learning, Rights & Future Planning
│   │   ├── Education & School Support /education
│   │   ├── Funding & Benefits /funding
│   │   └── Rights & Advocacy /advocates
│   ├── Health & Wellbeing
│   │   ├── Accessible Dental Care /dentistry
│   │   ├── Women’s Health & Maternal Support /womens-health
│   │   ├── Men’s Health /mens-health
│   │   └── Care Travel Planning /medical-tourism
│   ├── Access & Independent Living
│   │   ├── Housing & Independent Living /housing
│   │   └── Assistive Technology & Communication /technology
│   └── Community & Participation
│       ├── Volunteering & Contributing /volunteers
│       └── Accessible History & Storytelling /history
│
├── Resources & Tools /resources
│   ├── Guides & Checklists
│   ├── Interactive Tools
│   ├── Conditions A–Z /conditions
│   │   └── Condition detail /conditions/:slug
│   ├── Articles & Stories /blog
│   │   └── Article /blog/:slug
│   ├── Videos & Podcasts
│   │   └── Podcasts /podcasts
│   │       ├── Show /podcasts/:slug
│   │       └── Episode /podcasts/:showSlug/episodes/:episodeSlug
│   ├── Printables
│   │   └── Flyers & printable resources /flyer
│   └── Find Local Support /find-help
│       └── Directory results /directory
│
├── Find Local Support /find-help
│   ├── Search Directory /directory
│   ├── Professionals (Directory filter, after verification)
│   ├── Organizations (Directory filter, after verification)
│   └── Regional Directory entry points (existing declared continent paths, only when verified)
│
├── Magazine /magazine
│   ├── Confirmed preview / current status
│   ├── Confirmed reader action only
│   ├── Contribute / advertise (only once a matching intake route is verified)
│   └── Related free website resources (compact contextual links)
│
├── Get Involved /get-involved
│   ├── Volunteer with Ability Village /volunteers#volunteer-application
│   ├── Find volunteer opportunities with other organizations /volunteers or verified directory route
│   ├── Contribute an article or resource (only after destination purpose is verified)
│   ├── Submit an organization /list-your-practice (only if the public form matches the label)
│   ├── Sponsor a hub or resource /sponsors (only when operational)
│   ├── Advertise in Magazine (only after verified intake)
│   ├── Partnership /contact or verified partner path
│   ├── Fundraising information /give (pending flows must remain candid)
│   └── Browse merchandise /shop (external store; below free guidance)
│
└── About /about
    ├── Fact sheet /about/fact-sheet
    ├── Editorial standards /editorial-standards
    ├── Accessibility /accessibility
    ├── Contact /contact
    ├── Privacy /privacy
    ├── Terms /terms
    ├── Urgent support /crisis-support
    └── XML sitemap /sitemap.xml
```

## Hub page hierarchy — applied to every canonical hub root

A hub is a **resource centre**, not a full duplicate of the homepage, `/resources`, or Find Local Support. Every root retains its canonical URL and should follow the same page architecture:

```text
Home > Hubs > [Hub name]
├── Brief description and approved artwork only
├── What would help you today?
│   └── Three direct, independent, unnumbered actions
├── Explore Topics
│   └── Concise links to retained focused guides
├── Tools & Checklists
│   └── Verified tools / printables only
├── Find Support
│   └── One location-aware directory/community pattern; urgent help remains separate
├── Articles, Stories & Media
│   └── Render only verified published content; otherwise omit
├── From Ability Village Magazine
│   └── Render only a confirmed feature or accurate preview/status; otherwise omit
├── People Behind This Hub
│   └── Render only approved profile + genuine feedback route; otherwise omit
├── Related Hubs
│   └── Three to four registry-defined connections, once
└── Support This Hub
    └── Verified partnership/sponsorship/optional product links, after free support
```

### Canonical hub child paths to retain in context

The hierarchy below lists **retained direct content paths**, not a complete rewrite or a guarantee of current content. It uses only source-declared paths; links should surface only after implementation checks.

| Hub | Retained direct guide/tool paths (grouped) | Contextual regional/safety note |
|---|---|---|
| Parents & Families | `/parents/newly-diagnosed`, `/parents/school-rights`, `/parents/therapy`, `/parents/financial`, `/parents/emotional`, `/parents/siblings`, `/parents/single-parents`, `/parents/international`, `/parents/resource-pack`, `/parents/top-50-goals`, `/parents/stories` | Education, rights, benefits and condition claims need content-level region/source review. |
| Caregivers | `/caregivers/family`, `/caregivers/professional`, `/caregivers/burnout`, `/caregivers/respite`, `/caregivers/legal-financial`, `/caregivers/paid-programs`, `/caregivers/end-of-life`, `/caregivers/international`, `/caregivers/resource-pack`, `/caregivers/benefits-guide`; shared planning tools | Program scope varies by country; retain local/private-tool boundaries. |
| Self-Advocacy & Adult Neurodiversity | `/self-advocates/rights`, `/self-advocates/employment`, `/self-advocates/housing`, `/self-advocates/healthcare`, `/self-advocates/voting`, `/self-advocates/college`, `/self-advocates/international`, `/self-advocates/resource-pack`, `/tools/my-life-plan` | Keep inclusive disability scope; legal claims require jurisdiction labels. |
| Foster & Adoptive Families | `/foster-care/parents`, `/foster-care/children-disabilities`, `/foster-care/financial`, `/foster-care/transition`, `/foster-care/legal`, `/foster-care/adoption`, `/foster-care/agencies`, `/foster-care/international`, `/foster-care/support`, `/foster-care/trauma`, `/foster-care/mental-health`, `/foster-care/resource-pack`, `/tools/foster-care-transition-plan` | Preserve child-welfare/trauma safety language and local-tool privacy. |
| Veterans & Military Families | `/veterans/before-discharge`, `/veterans/everyday-support`, `/veterans/civilian-transition`, `/veterans/family-reintegration`, their registered detail patterns, plus state/benefits/resource/crisis routes | Dedicated `/veterans/crisis-situations` stays prominent; clearly label U.S./VA scope. |
| Education & School Support | `/education/early-intervention`, `/education/iep`, `/education/504`, `/education/college`, `/education/vocational`, `/education/homeschooling`, `/education/international`, `/education/evaluations-assessments`, school guides/checklists/pack, `/iep-prep`, `/iep-analyzer` | IEP/504/IDEA routes are U.S.-specific unless the content says otherwise. |
| Funding & Benefits | `/funding/federal`, `/funding/states`, `/funding/waivers`, `/funding/able-trusts`, `/funding/grants`, `/funding/canada`, `/funding/uk-europe`, `/funding/international`, Finder/checklist, `/benefits/appeal-readiness` | Retain country boundaries; no eligibility/amount guarantee. |
| Rights & Advocacy | `/advocates/legal-navigator`, `/advocates/iep`, `/advocates/ada`, `/advocates/employment`, `/advocates/housing`, `/advocates/legal-aid`, `/advocates/international`, `/advocates/find-representatives`, `/advocates/resource-pack` | Legal information is not legal advice; scope/source dates matter. |
| Accessible Dental Care | `/dentistry/sensory-friendly`, `/dentistry/sedation`, `/dentistry/oral-health`, `/dentistry/insurance`, `/dentistry/international`, `/dentistry/resource-pack`, `/tools/appointment-preparation` | Directory is discovery only; use only verified filter links; petition is optional advocacy. |
| Women’s Health & Maternal Support | `/womens-health/postpartum`, `/womens-health/postpartum-checklist`, shared appointment/crisis pathways | Maintain clinician/emergency distinctions and U.S.-specific contact labels. |
| Men’s Health | Shared appointment/crisis tool/condition paths; no invented focused Men’s routes | Do not make unanchored topic fragments primary actions; media/guides require editorial work. |
| Care Travel Planning | `/medical-tourism`, shared appointment tool, contextual `/dentistry`, `/technology/mobility`, `/advocates` | Planned travel is distinct from urgent care; directory does not verify credentials/accessibility. |
| Housing & Independent Living | `/housing/section-8`, `/housing/supported-living`, `/housing/group-homes`, `/housing/aging-out`, `/housing/veterans`, `/housing/senior`, `/housing/modifications`, `/housing/international`, planner/checklist/pack | No availability, waitlist, eligibility, or placement guarantee. |
| Assistive Technology & Communication | `/technology/aac`, `/technology/hearing`, `/technology/vision`, `/technology/mobility`, `/technology/apps`, `/technology/schools`, `/technology/funding`, `/technology/resource-pack`, needs guide | Do not present products as prescriptions or guarantee funding; verify any smart-home link first. |
| Volunteering & Contributing | `/volunteers`, `#volunteer-application`, `/volunteers/partner-with-us` | Separate Ability Village application from outside listings; no placement promise. |
| Accessible History & Storytelling | `/history/what-was-9-11`, contextual books/partnership path | Hide “Coming next” topics until real guides exist; 9/11 resource is U.S.-focused. |

## Resources & Tools taxonomy detail

### Top-level filters and labels

| Filter | Required behavior | Current evidence / implementation constraint |
|---|---|---|
| Hub or topic | Use controlled canonical hub ID/root and topic taxonomy | Hub registry exists; dynamic content primary hub is not yet structurally complete. |
| Content type | Guide, Checklist, Tool, Article, Video, Podcast, Printable | `/resources` is static; blog/podcast are separate sources. Do not classify without evidence. |
| Country or region | Show only content applicability, not user-detected location as a substitute | Directory has location filters; blog has country enum; most static content needs editorial labels. |
| Format destinations | Articles & Stories → `/blog`; Podcasts → `/podcasts`; Conditions A–Z → `/conditions`; Printables → `/flyer` and verified packs | No verified standalone `/videos` catalogue; do not create one in navigation. |

### Placement decisions

| Family | Canonical home | Library treatment | Do not do |
|---|---|---|---|
| Articles | `/blog` | Link/filter as **Articles & Stories** | Duplicate the full chronological feed at another URL. |
| Podcasts | `/podcasts` | Link/filter under **Videos & Podcasts** only when item is verified | Represent external publisher episodes as locally hosted content. |
| Conditions | `/conditions` | Link/filter as **Conditions A–Z** | Make Conditions a competing primary global menu system. |
| Tools | Existing tool route | Index with accurate privacy/region/task labels | Promote session-only/private route states. |
| Printables | Direct pack/tool/flyer route | Index under Printable with accurate print/save behavior | Call a print view a direct download without evidence. |
| Directory | `/directory` | One clearly marked **Find Local Support** handoff | Count it as an article, resource, or guaranteed local match. |
| Events/community | Existing dedicated destination | Optional separate type/context only after record and route check | Fold into the core free-resource taxonomy by default. |
| Products | `/shop` / external vendor | Optional commercial path after free guidance | Place products ahead of guidance or call them resources. |

## Find Local Support hierarchy

```text
Find Local Support /find-help
├── Enter a need or location
├── Choose Professionals or Organizations
├── Browse by a verified need/category only
├── Directory results /directory
│   ├── Active filters + reset
│   ├── Location scope (region/country/state/city)
│   ├── Loading / no matches / limited coverage / error states
│   └── Listings are discovery information, not endorsements or availability promises
├── Urgent help /crisis-support (clearly scoped)
└── List, claim, or partner (separate contribution pathways)
```

`/professionals` remains an existing route during query/SEO parity review. It is not a peer top-level destination in the revised hierarchy. `/directory?type=orgs` and `view=regions` require verification before any visitor-facing label relies on them.

## Magazine, Get Involved, and About — availability rules

| Destination | Include now | Hold/hide until evidence exists |
|---|---|---|
| Magazine | Publication explanation, approved cover/preview, confirmed status, newsletter/update where working, compact links to relevant free resources | Paid issue details, price, purchase/subscription, launch commitment, sample content, hub-specific feature, contributor/advertiser intake absent a verified route |
| Get Involved | Verified volunteer route/application, verified partnership route, sponsorship only if operational, clearly labeled external merchandise/fundraising information | Hub leadership, organization submission, contributor/advertiser form, or form preselection behavior not confirmed by source |
| About | Mission, fact sheet, editorial standards, contact, accessibility/privacy/terms and urgent support | Unsupported counts, broad coverage claims, placeholder social links, response-time promise |

## Footer hierarchy

```text
Hubs
  └── Registry-derived 16 hub links, grouped compactly
Resources & Tools
  └── Resources, Conditions A–Z, Articles & Stories, Podcasts, Printables, Find Local Support
Magazine
  └── Magazine, confirmed newsletter/update action only
Get Involved
  └── Volunteer, sponsor (if operational), partnership, Browse merchandise, fundraising information
About
  └── About, Contact, Editorial standards, Accessibility, Privacy, Terms, Sitemap
Utilities
  └── Urgent support, location preference, Saved Resources
```

Do not retain the current multi-column legacy sitemap as a second content architecture. Do not show `#` social placeholders. Keep every direct path discoverable contextually, through library filters, hub topic cards, or sitemaps rather than exposing all routes globally.

## Implementation checkpoints

1. Confirm every primary/secondary nav link loads a relevant public destination.
2. Confirm header/mobile/footer consume the same shared names and root paths.
3. Confirm a hub page exposes exactly one unnumbered three-choice block, with direct working destinations.
4. Confirm resource cards expose only verified content type, hub/topic, and region fields.
5. Confirm Find Local Support carries a user-selected query/location into `/directory` without silently broadening geography.
6. Confirm Magazine/Get Involved CTAs do not claim unavailable content, pricing, forms, or response commitments.
7. Confirm canonical direct content routes remain linked from their hub/context even after visual consolidation.
