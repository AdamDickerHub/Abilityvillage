# Volunteering & Contributing hub audit

- **Hub:** Volunteering & Contributing
- **Canonical route:** [`/volunteers`](/volunteers)
- **Audit scope:** shared architecture, actual landing page, shared layout/pathway/local-discovery/related components, public routes, and source tests. No application code was changed.
- **Evidence reviewed:** `shared/hubArchitecture.ts:310-324`; `client/src/pages/Volunteers.tsx:104-272`; `client/src/components/PageLayout.tsx:51-129`; `HubTaskPathways.tsx:23-111`; `HubLocalDiscovery.tsx:19-94`; `RelatedResources.tsx:25-144,248-291`; volunteer/start-path/magazine/partnership/usability tests.

## Existing sections and working destinations

| Current section/component | What it currently does | Working destination or evidence | IA assessment |
|---|---|---|---|
| Shared hero/breadcrumb | H1 “Volunteers Resource Hub,” introduction, badge, hero artwork | `/volunteers`; hero `/manus-storage/section-volunteers_521c056e.jpg` (`Volunteers.tsx:107-115`) | Retain the hero/artwork if it remains approved; rename visitor-facing H1 to **Volunteering & Contributing** while preserving the URL and possibly current title as metadata/redirect-safe copy. PageLayout adds `Home > Community > Volunteers Resource Hub > Volunteers Resource Hub`, not the requested concise `Home > Hubs > [Hub Name]` (`PageLayout.tsx:51-61,97-113`). |
| `GuidedStartCta` | “Explore volunteer roles” jumps to the roles section | `#volunteer-roles` (`Volunteers.tsx:118`); browser test verifies this anchor and exactly one target (`hubStartPathsBrowser.test.ts:23-27`) | Working, but duplicates the shared three-choice pathway and is a generic extra Start Here block. Merge into the canonical three choices; preserve the anchor as an alias/target if existing links depend on it. |
| Shared `HubTaskPathways` | Three architecture choices; related hubs; optional checklist, video, supporter badge | Three architecture choices are in `hubArchitecture.ts:320-324`; component is automatically inserted by PageLayout (`PageLayout.tsx:126-128`) | The three choices are useful and independent in substance, but cards are labeled **Step 1/2/3** (`HubTaskPathways.tsx:27-29`) and the injected checklist repeats them as completion steps (`HubProgressChecklist.tsx:81-99`). Remove step/completion framing for this hub/template; keep the three destinations and safety qualification. |
| Start Here video/transcript | Optional 30-second guide mirroring the same three paths | `/manus-storage/volunteers-start-here_7a731bb8.mp4`, captions and transcript (`HubStartHereVideo.tsx:199-210,227-267`) | Working/accessible, but it is another Start Here block directly under the same choices. Hide or move to a focused guide/media area; do not delete the public asset. |
| Volunteer application | Private application with country, location, interests, availability, accessibility notes, privacy confirmation, honeypot and review notice | `#volunteer-application` (`Volunteers.tsx:50-100`); router `volunteers.submitApplication`; success says review does not automatically place applicant (`Volunteers.tsx:72`) | Retain as the distinct **Volunteer with Ability Village** path. It must remain clearly separate from outside volunteer listings. It currently appears before local support and the core explanatory content, so move below primary guidance/support or link from Get Involved and a concise hub CTA. |
| `HubLocalDiscovery` | Country/region selector and directory launcher | `/directory?q=disability+organization+volunteer+opportunities&region=usa` by default, with country/region/city controls (`Volunteers.tsx:120`; `HubLocalDiscovery.tsx:30-47`) | Working discovery aid with explicit coverage disclaimer (`HubLocalDiscovery.tsx:92`). This is the best **Find Support** mechanism, but it is repeated by the later four-card directory block and organization list. Keep one clearly labeled support block and merge/remove duplicate launchers. |
| Product collection | Book/resource-search promotion for training, coordination and communication | `HubProductCollection` (`Volunteers.tsx:121`) | Not a core Tools & Checklists implementation; it is commercial/promotional and appears before the main hub content. Move below free guidance/support under Support This Hub or label as optional products. Preserve disclosure behavior if present in the component. |
| Impact stats | “Why It Matters” claims: “1 in 4…61 million,” “70%…isolated,” “5M+ Special Olympics volunteers,” “100% free” | `Volunteers.tsx:123-145` | Review/remove unless each claim has authoritative, current source and region/date context. “100% free” is a blanket claim that can be misleading (expenses/background checks may exist). This is not needed for the task flow. |
| Volunteer roles | Six role cards with time estimates and claims about training/background checks | `#volunteer-roles` (`Volunteers.tsx:147-175`) | Useful content, but it belongs in a focused guide/resource linked from Explore Topics or the first task choice, not as an unstructured long landing-page block. Role/time statements need “varies by organization/location” qualification. |
| How to Start Volunteering | Four numbered steps and print/share control | `Volunteers.tsx:177-201` | Duplicate of the three task choices plus Start Here video/checklist. Move to a focused guide without changing URL (retain an anchor or route alias) and use non-sequential language unless it is a genuine sequence. “Most disability organizations provide free training” needs sourcing/qualification. |
| `RelatedResources` | Algorithmic three-card “Related Resources” shelf | `Volunteers.tsx:203-207`; current tags can select community hubs/generic directory/conditions | It is not the requested explicit Related Hubs section and can produce generic/misaligned cards. Replace/merge with the shared architecture’s 3–4 explicit related hubs. |
| Organizations | Six hard-coded external organizations with region labels and descriptions | `volunteerOrgs` and `OrgFilterBar` (`Volunteers.tsx:39-46,208-221`) | Potentially useful, but not a verified live directory. “Actively recruit,” “welcomed worldwide,” “leading,” and regional claims require freshness/source review. Keep only as clearly dated/externally verified examples or move into a maintained resource record. |
| Find Opportunities | Four query links to `/directory` | `/directory?q=...` (`Volunteers.tsx:223-246`) | Working route, but duplicates `HubLocalDiscovery`, and query-only search may not distinguish volunteer opportunities from general organizations. Merge into one support/search block with transparent coverage and active filters. |
| Closing CTA | “Your Time Changes Lives,” `/directory?q=volunteer+disability`, and `#volunteer-application` | (`Volunteers.tsx:248-264`) | Duplicate generic actions. Retain only descriptive actions (“Search published volunteer listings”; “Apply to volunteer with Ability Village”) after support content, not as a second primary pathway. |
| Partnership route | Hub-specific partnership page | `/volunteers/partner-with-us` is registered (`App.tsx:376-388`) and covered by browser tests (`hubPartnershipPagesBrowser.test.ts:6-21,24-42`) | Working and should sit in **Support This Hub** after free support/application guidance. Do not imply it is a volunteer application. |
| Crisis/safety | PageLayout automatically exposes urgent crisis link for community hubs | `/volunteers/crisis-support#crisis-guide` derived by `PageLayout.tsx:62-64,92-95`; global `/crisis-support` also exists | Retain and keep visually/semantically separate from routine volunteering. Do not route a routine task through Start Here or silently replace local coverage with crisis support. |

## Current template fit

| Requested template item | Fit | Finding |
|---|---|---|
| Breadcrumb + concise introduction + approved artwork | **Partial** | Hero, intro, and artwork exist. Breadcrumb includes `Community` and repeats the hub title rather than the requested `Home > Hubs > Volunteering & Contributing`; verify artwork approval rather than inventing approval status. |
| Exactly three independent useful task choices | **Partial / needs reorganization** | Shared architecture supplies exactly three relevant choices and source tests cover the compact start path. However, cards say “Step,” the progress checklist turns choices into completion steps, and the page adds a separate `GuidedStartCta`. Remove numbering/completion framing and consolidate to one set. |
| Concise Explore Topics | **Gap** | No explicit Explore Topics section. Six role cards and four “How to Start” cards are long landing-page content. Move detailed instructions to a focused guide while preserving `/volunteers` and `#volunteer-roles`. |
| Tools & Checklists | **Gap** | No volunteer-specific working interactive tool/checklist is exposed. `PrintShareBar` prints the embedded four-step copy, but that is not a distinct tool. Do not invent one; identify editorial/product work needed. |
| Find Support | **Partial** | `HubLocalDiscovery`, hard-coded organizations, and four directory links all exist and routes work, but they duplicate one another. Consolidate to one support section with country/region controls and directory coverage caveat. |
| Articles/Stories/Media | **Partial** | Start Here video/transcript is real media; `RelatedResources` is a generic shelf. No explicit published volunteer articles/stories collection is shown. Hide the section if no verified records, rather than filling it with generic cards. |
| Accurate Magazine connection | **Gap** | `/magazine` is a working global route and magazine visual data includes a Volunteers presentation label (`hubMagazineVisuals.ts:102`), but `Volunteers.tsx` has no hub-specific “From Ability Village Magazine” section or verified feature/preview link. Add only an accurate published feature or general preview; otherwise hide the hub section. |
| People/feedback only when approved and available | **Gap / correctly absent** | No approved people/leader profile or feedback route is present for volunteers. Do not add a “People Behind This Hub” block based on the application email or external organizations. |
| 3–4 related hubs | **Partial** | Architecture declares four: History, Veterans, Caregivers (`hubArchitecture.ts:316-323`), but `HubTaskPathways` renders all four and `RelatedResources` adds a separate generic three-card shelf. Keep the four explicit links (or reduce to the three most useful) and remove the generic duplicate. |
| Support/partnership after main support | **Needs reorder** | Partnership route exists, but the landing page has application/product/CTA content before and after duplicated support. Place Ability Village volunteering, local/outside listings, and safety notes first; partnership/sponsorship/products last. |

## Regional and safety notes

- The application collects country, state/province/region and city, which is appropriate for routing but does not itself guarantee a local placement (`Volunteers.tsx:85-100`). Keep the explicit review/no-placement language.
- `HubLocalDiscovery` defaults to **United States** and maps country choices to directory query parameters (`HubLocalDiscovery.tsx:13,30-47`). This is a useful control, but the page’s hard-coded list mixes International, USA–DC, UK–England and USA–California. Label every organization’s coverage and review date; do not imply global availability.
- The directory component correctly says results vary by published coverage and are not a recommendation or availability guarantee (`HubLocalDiscovery.tsx:92`). Preserve this language and add the same boundary to any retained organization cards.
- Volunteer roles involving respite, transport, direct care, children, or vulnerable adults can require screening, training, insurance, safeguarding and local legal compliance. Existing copy mentions some background checks/training but presents them as generalized facts; qualify by organization and location.
- Keep PageLayout’s urgent crisis link and the partnership-page urgent-support boundary. Routine volunteering must not be framed as crisis support, and external volunteer listings must remain distinct from applications to Ability Village.
- Avoid unsupported claims in the impact stats and role cards unless sourced and dated. No legal, medical, safeguarding, or placement guarantee should be inferred from a listing.

## No-invention gaps

1. No verified volunteer-specific interactive tool/checklist is present. Do not relabel the progress tracker as a real preparation tool; commission or source one before adding it.
2. No verified volunteer-specific magazine story/feature is present in the reviewed hub implementation. Link `/magazine` only as an accurate preview/publication action until a published feature is confirmed.
3. No approved hub leader/profile/feedback record is available. Keep People Behind This Hub hidden.
4. No evidence of a maintained, canonical volunteer opportunity feed behind the hard-coded organization cards. Treat them as review-required content, not “active” inventory.
5. No published volunteer articles/stories collection was identified in the hub page. Use a genuine `/resources`/article record only if it exists; otherwise hide the section.
6. Do not create new URLs for the focused guide reorganization. Preserve `/volunteers`, `/volunteers/partner-with-us`, `/directory` queries, application anchor, and existing media assets; use redirects/aliases only if a future detail page is actually created.

## Prioritized actions

### Retain

1. Preserve `/volunteers`, the existing hero asset pending approval confirmation, the three architecture destinations, the private application workflow, the country/region selector, directory route, partnership route, and crisis/safety pathway.
2. Retain the application’s privacy, honeypot, admin review, and explicit “not automatically placed” messaging; source tests confirm this workflow (`server/volunteerApplications.test.ts:11-42`).
3. Retain the accessible Start Here video/transcript asset only as optional media, not as another primary navigation block.

### Reorganize

1. Make one canonical **What would help you today?** block from the three shared architecture choices. Remove “Step 1/2/3,” progress completion language, and the separate `GuidedStartCta`; keep `#volunteer-roles` as a compatibility anchor.
2. Change breadcrumb/title presentation to the requested hub naming while preserving the canonical route and current public URL.
3. Add a concise **Explore Topics** section linking to focused detail content: role fit, opportunity search, and safe application/preparation. Move the long role cards and four-step instructions into one focused guide or clearly bounded topic area without duplicating the full text on the landing page.
4. Consolidate `HubLocalDiscovery`, organization examples, four directory query cards, and the closing directory CTA into one **Find Support** section. Distinguish outside listings from the Ability Village application and preserve location/coverage disclaimers.
5. Put the volunteer application after the main local/outside support explanation, with a descriptive label such as **Volunteer with Ability Village**. Place partnership/products after this main support content.
6. Replace the generic `RelatedResources` shelf with the explicit 3–4 related hubs from architecture (History, Veterans, Caregivers, and optionally one reviewed connection); avoid a navigation loop back to Start Here.
7. Hide missing template sections rather than filling them with promotional or invented copy. Add Magazine only when a verified feature/preview target is available; otherwise use the global magazine route in a restrained, accurate CTA.

### Merge / review

1. Merge the three overlapping Start Here mechanisms: `GuidedStartCta`, `HubTaskPathways`, and the progress/video additions. Keep at most one primary choice set and one optional media aid.
2. Review all impact statistics, “every skill set/schedule,” “actively recruit,” training, time estimates, and external organization descriptions for source, date, geography and eligibility. Remove unsupported values.
3. Review whether `/directory` search terms actually return volunteer opportunities; if the directory is professional-only or generic, label the control accurately and avoid promising listings.
4. Review the hard-coded organizations for current links, recruitment status, safeguarding expectations, country scope and editorial provenance; move approved records to the shared resource inventory.
5. Run the existing browser smoke/start-path/partnership tests after changes, then verify desktop/mobile breadcrumbs, keyboard focus, media captions/transcript, directory filters, application confirmation, and crisis link. Do not submit a real application.

**Overall disposition:** Retain the route and safety/application functionality, but **reorganize substantially**. The hub has a sound shared three-choice data model and working application/local-directory/partnership destinations; its landing page currently fails the requested template through duplicate Start Here/search blocks, step/completion framing, missing explicit topic/tools/magazine sections, generic related resources, promotional placement, and several claims requiring verification.
