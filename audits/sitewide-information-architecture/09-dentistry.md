# Accessible Dental Care — sitewide information-architecture audit

- **Hub:** Accessible Dental Care (`dentistry`)
- **Canonical route:** [`/dentistry`](/dentistry)
- **Audit scope:** `shared/hubArchitecture.ts`, `client/src/pages/Dentistry.tsx`, `PageLayout`, `HubTaskPathways`, shared discovery/product components, registered public dentistry/tool/campaign routes, and source tests. No application code changed.

## Existing sections and working destinations

| Current area | Evidence / destination | Assessment |
|---|---|---|
| Shared hero | `PageLayout` supplies `Home > Dentistry Resource Hub > Dentistry Resource Hub` from `breadcrumb={[{label: "Dentistry Resource Hub", href: "/dentistry"}]}`; approved artwork `/manus-storage/section-dentistry_f5baa58d.jpg`; subtitle at `Dentistry.tsx:228-242` | Working, but breadcrumb repeats the current page name and does not use the requested visitor-facing **Accessible Dental Care** consistently. |
| Shared task block | `PageLayout` automatically renders `HubTaskPathways` for community hubs. `shared/hubArchitecture.ts:208-222` defines exactly three choices: prepare (`/dentistry#topic-1`), find care (`/directory?type=Professional&category=Inclusive%20Dentistry`), coverage (`/dentistry/insurance`). | Strong structural fit; the first destination is an in-page anchor rather than the working appointment worksheet, and the page also repeats these tasks elsewhere. |
| Task-block extras | `HubTaskPathways.tsx:65-108` adds “Browse all Support Hubs,” `HubProgressChecklist`, `HubStartHereVideo`, supporter badges, and four related hubs. | Useful shared behavior, but Start Here/video and related hubs are embedded in the task block instead of being separate concise template sections. No completion/progress tracker should imply a course. |
| Campaign / advocacy | The first custom section (`Dentistry.tsx:245+`) promotes **Dental Access petition**, with consent/privacy/aggregate reporting, private story/professional feedback, safe embed and flyer paths. Legacy public route `/petiton_for_dental_care` is registered. | Preserve as an optional advocacy section; move below the three independent task choices. It should not be the first task in the hub TOC. |
| Preparation and access | “Finding a sensory-friendly dentist” (`#sensory-dentist-start-heading`), “Open the Dental Chair family access pathway” (`#open-dental-chair-pathway`), cautious directory launcher (`HubLocalDiscovery`), and New York source-published discovery links. | Safety language is strong: listings are discovery only, not recommendations/certifications; call to verify fit, availability and wait times. Keep anchors and routes. |
| Working tools | `/tools/appointment-preparation` via `AppointmentPreparationCta`; `/dentistry/sensory-friendly` contains the three-office comparison checklist, print/share/clear behavior and `av-dental-checklist-v1`; `/dentistry/resource-pack` is printable. | These are genuine tools/assets. The landing page repeats the checklist CTA after already exposing the same pathway in the shared task block. |
| Topic/guide cards | Six registered public child routes: `/dentistry/sensory-friendly`, `/dentistry/sedation`, `/dentistry/oral-health`, `/dentistry/insurance`, `/dentistry/international`, `/dentistry/resource-pack`; the “Everything You Need in One Place” cards link to subpages. Condition cards link to `/conditions/:slug`. | Good source inventory, but “Explore the Hub,” condition cards, preparation tips, FAQ and funding prose make the landing page a long duplicate of focused guides. |
| Funding and regional content | USA/Canada/UK/Australia funding cards; `useGeo()` prioritizes detected country and offers voluntary “Compare international funding options”; all cards link `/dentistry/insurance`. | Retain with explicit region labels and authoritative-source review. Do not imply universal eligibility; verify volatile amounts, dates and programme rules. |
| Find support | Two additional directory CTAs use `/directory?category=dentistry`; New York links use published query qualifiers; final “Need More Help?” links `/contact`, directory, and insurance. | Directory discovery works only when using the published `Inclusive Dentistry` category/filters. The generic `category=dentistry` links are inconsistent and potentially misleading. |
| Commercial/product content | `HubProductCollection` “Books and practical resources” searches product resources before the stats/subpage area. | Move below free guidance/support, use “Browse Books/View Options,” retain disclosure; do not let it substitute for tools or support. |
| Related hubs | Architecture lists four: Women’s Health, Men’s Health, Assistive Technology (`technology`), Funding (`funding`). Shared task block renders all four. | Within the requested 3–4 limit, but relevance/order should be reviewed; Care Travel Planning may be more useful than Men’s Health or Funding for some dental journeys. Do not add more. |
| Magazine / people | No dentistry-specific “Articles, Stories & Media,” “From Ability Village Magazine,” or approved people/feedback section is present in `Dentistry.tsx`; shared header has global `/magazine`; architecture has `contentOwner: null`. | Hide absent sections rather than inventing content. Link to Magazine only when a verified dental feature/preview exists. No hub leader/profile or hub-specific feedback should be shown without approval. |

## Current template fit

**Partial fit, with a solid shared foundation.** The hub has a breadcrumb-capable shared hero, approved artwork, concise intro, exactly three architecture-defined task choices, working child routes, working tools, location-aware funding, safety warnings, and four related hubs. It falls short of the requested landing-page role because the shared task block is followed by a very long custom page containing repeated task CTAs, an advocacy campaign, local discovery, product promotion, stats, six subpage cards, condition links, preparation prose, funding summaries, directory CTAs, FAQs, and a generic contact panel. This is closer to a resource catalogue/marketing page than a concise hub organizer.

The three choices are independent in wording, but **“Plan a dental visit” currently goes to `/dentistry#topic-1`**, while the actual private worksheet is `/tools/appointment-preparation`. The page also repeats “find a dentist,” “use checklist,” and insurance actions. Remove duplication by retaining one shared task set and moving detailed instructions into child guides without changing URLs.

## Regional and safety notes

- Preserve the directory’s published-evidence boundary: a listing is not a clinical recommendation, certification, availability guarantee, or proof that an office can meet a person’s needs. Keep “call to ask” and changing-wait-time language.
- Keep New York query links source-scoped (special-needs dental care, published sedation, published oral-surgery/extraction) and clearly regional; do not present them as national coverage.
- USA EPSDT/adult Medicaid, Canadian Dental Care Plan, UK NHS charges, Australian CDBS/NDIS and all benefit amounts/eligibility are country- and time-sensitive. Add/retain region labels and re-check authoritative sources before editing. Detected location must remain a convenience, not a claim that all content is localized.
- Preserve urgent/safety pathways, the petition’s explicit consent and privacy/aggregate-only behavior, safe embed, flyer download, and legacy typo route `/petiton_for_dental_care`.
- Review unsupported or stale quantitative claims in the stats bar (`1 in 3`, `3×`, `50+`, `100+`) and medical/coverage FAQ assertions before presenting them as current facts. The source tests verify presence of evidence for the petition, but do not establish freshness of every landing-page statistic or funding statement.

## No-invention gaps

- No verified dentistry article/story/media collection is identified in the hub implementation; do not manufacture cards or repeat generic blog content.
- No approved dentistry hub leader/profile or feedback route is available (`contentOwner: null`); hide “People Behind This Hub.”
- No verified dentistry-specific Magazine feature/preview is shown. Use a confirmed publication asset or hide the section; do not imply that `/magazine` contains dental coverage.
- Do not invent a new dental provider availability guarantee, clinical recommendation, local coverage, prices, wait times, or checkout/purchase behavior.
- Do not add a second local-search block, a second Start Here path, or duplicate guide copies. Preserve existing focused guide URLs and route users back to `/dentistry`.

## Prioritized actions

### Retain
1. Keep `/dentistry` and all registered child routes unchanged: sensory-friendly, sedation, oral-health, insurance, international, resource-pack, and `/dentistry/partner-with-us`.
2. Keep the shared architecture’s three task choices, approved artwork, breadcrumb behavior, directory discovery qualifiers, regional funding toggle, New York discovery links, appointment worksheet, comparison checklist, printable pack, petition/embed/flyer/privacy controls, and urgent support links.
3. Keep 3–4 related hubs only; retain the current four provisionally pending relevance review.

### Reorganize
1. Make the first visible hub journey: breadcrumb + short intro/artwork → exactly three task cards. Move petition participation below these as optional advocacy, not a first-choice pathway.
2. Change the prepare task’s primary destination to the existing `/tools/appointment-preparation` (or clearly label the anchor as an orientation and give the worksheet as the next action); preserve `#sensory-dentist-start-heading` and `#open-dental-chair-pathway` for deep links.
3. Replace the long custom sequence with concise **Explore Topics**, **Tools & Checklists**, **Find Support**, **Articles, Stories & Media** (only if populated), **From Ability Village Magazine** (only if verified), **Related Hubs**, and **Support This Hub**. Put partnership/product promotion after free support.
4. Move detailed condition, preparation, funding and FAQ prose into the existing focused guides; retain a short summary and one next action on the hub. Keep `/dentistry/resource-pack` discoverable as a printable rather than duplicating it.

### Merge / remove duplication
1. Consolidate the shared `HubTaskPathways` cards, the “Search Our Dental Directory” panel, the “Not sure what to ask” checklist CTA, and the final “Need More Help?” directory/insurance buttons into one task/tool/support presentation.
2. Replace both generic `/directory?category=dentistry` links with the published `/directory?type=Professional&category=Inclusive%20Dentistry` destination or a deliberate, tested filtered route. Do not silently broaden geography.
3. Remove or relocate the `HubProductCollection` and four-stat bar if they cannot show current sources and clear non-promotional purpose.

### Review / verify
1. Verify all quantitative, medical, coverage and programme claims against current authoritative sources; add genuine review dates on focused guides.
2. Run link/browser checks for the three task destinations, all six child guides, worksheet storage/print/clear behavior, directory loading/no-results states, petition consent/embed/flyer, breadcrumbs, mobile keyboard focus and return-to-hub links. The focused test command was unavailable in this sandbox because the runner rejected the repository as a webdev project; source tests inspected include `server/dentalHubRefinement.test.ts`, `server/nyDentistryDiscovery.test.ts`, petition tests, and public hub smoke coverage.
3. Confirm whether an approved dentistry Magazine feature, article/media records, hub leader and feedback route exist in CMS; otherwise keep those sections hidden.
