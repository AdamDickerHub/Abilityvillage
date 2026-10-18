# Merge and redirect register

**Status:** planning register only. **No redirects were created, changed, tested in production, or deleted.**  
**Evidence boundary:** explicit in-app redirects are taken from `client/src/App.tsx`; a separate CMS redirect system exists, but its active live records were not read. “Retain” means retain the currently declared behavior pending a private CMS/HTTP/analytics review. It does **not** assert HTTP status code, production chain behavior, inbound-link volume, or query preservation beyond what source shows.

## Decision rules

1. **Presentation consolidation is not a redirect.** Replacing duplicate header/footer/hub modules does not require removing their destination URLs.
2. **Never redirect a path because labels overlap.** Redirect only after source/destination content parity, query conversion, internal-link updates, canonical/indexation behavior, and analytics/backlink risk have been checked.
3. **Avoid chains.** A new CMS redirect must not conflict with a client redirect or create an alias → alias chain.
4. **Preserve meaning and query state.** A directory, country, audience, tool, safety, or application route cannot be redirected if filters, safety context, or privacy behavior would be lost.
5. **CMS redirects are unverified live data.** Do not remove, duplicate, or override them based on this document.

## A. Confirmed source-declared redirects / aliases to retain

These redirects are explicitly declared in `App.tsx`. They should be retained through IA work unless a verified replacement is approved. The “Status” column intentionally distinguishes a source-confirmed mapping from a fully verified production redirect.

| Source | Current destination in source | Reason / notes | Status | Action |
|---|---|---|---|---|
| `/crisis` | `/crisis-support` | Legacy urgent-support alias | Declared in source; safety-route production check required | **Retain; verify urgent content/labels** |
| `/conferences` | `/events` | Legacy event label | Declared in source | **Retain** |
| `/after-parent-dies` | `/planning-ahead` | Legacy planning route | Declared in source | **Retain** |
| `/critical-incident-report` | `/crisis/report-abuse-neglect` | Legacy safety/report route | Declared in source; safety-route check required | **Retain** |
| `/start-here` | `/guides/getting-started` | Legacy Start Here guide alias | Declared in source | **Retain** |
| `/how-to-use` | `/guides/using-ability-village` | Legacy guide alias | Declared in source | **Retain** |
| `/legal-advocacy` | `/advocates/legal-navigator` | Legacy legal navigation alias | Declared in source | **Retain** |
| `/law` | `/advocates/legal-navigator` | Legacy legal navigation alias | Declared in source | **Retain** |
| `/taxes` | `/guides/taxes-credits-records` | Legacy guide alias | Declared in source | **Retain** |
| `/communication-choices` | `/guides/communication-choices` | Legacy guide alias | Declared in source | **Retain** |
| `/spelling-typing-to-communicate` | `/guides/communication-choices` | Legacy guide alias | Declared in source | **Retain; verify scope parity** |
| `/behavioral-assessments` | `/education/evaluations-assessments` | Legacy education guide alias | Declared in source | **Retain; verify subject parity** |
| `/government-reps` | `/advocates/find-representatives` | Legacy representative-finder alias | Declared in source | **Retain** |
| `/top-50-goals` | `/parents/top-50-goals` | Legacy parent tool alias | Declared in source | **Retain** |
| `/community-health-centers` | `/guides/community-health-centers` | Legacy guide alias | Declared in source | **Retain** |
| `/readiness` | `/employment/readiness` | Legacy employment guide alias | Declared in source | **Retain** |
| `/international-rights-benefits` | `/guides/international-rights` | Legacy international guide alias | Declared in source | **Retain** |
| `/store` | `/shop` | Legacy merchandise alias | Declared in source | **Retain** |
| `/sponsor` | `/sponsors` | Singular sponsorship alias | Declared in source | **Retain** |
| `/register` | `/account` | Legacy registration/account alias | Declared in source | **Retain; account/auth check required** |
| `/health/mens` | `/mens-health` | Legacy health hub alias | Declared in source | **Retain** |
| `/health/womens` | `/womens-health` | Legacy health hub alias | Declared in source | **Retain** |
| `/foster-care/children-with-disabilities` | `/foster-care/children-disabilities` | Child-guide canonicalization | Declared in source | **Retain** |
| `/condition/:slug` | `/conditions/:slug` | Singular → plural canonical condition pattern | Declared in source | **Retain** |
| `/professionals/:specialty` | `/directory?type=Professional&specialty={encoded specialty}` | Legacy specialty path to directory filter | Declared in source | **Retain; test parameter/filter parity** |
| `/organization/:slug` | `/directory?q={decoded slug}` | Legacy organization path to directory query | Declared in source | **Retain; query relevance needs verification** |
| `/condition/:slug/directory/:type` | `/directory?condition={decoded slug}&type={encoded type}` | Condition directory handoff | Declared in source | **Retain; type semantics need verification** |

## B. Existing mappings that need explicit review, but must not be changed yet

| Source | Current destination in source | Why it is not approved as a permanent semantic mapping | Status | Required evidence before any change |
|---|---|---|---|---|
| `/business-directory` | `/employment` | Name promises directory search; target is employment. Both `RedirectTo` and direct `window.location.replace` forms appear in route declarations. | **No change—needs verification** | Production behavior, historic intent, analytics/backlinks, intended replacement (`/directory` only if query parity and user intent are proven) |
| `/donate` | `/sponsors` | Donation intent is semantically different from paid sponsorship inventory. `Give` itself has provider-pending flows. | **No change—needs verification** | A verified donation landing/payment journey, legacy traffic/SEO review, and explicit business decision |
| Generic `/:hub/crisis-support` and `/:hub/crisis-situations` | `HubCrisisSupport` | Generic aliases may not represent every hub’s actual dedicated safety route; Veterans has a distinct `/veterans/crisis-situations`. | **No change—needs verification** | Per-hub content/safety review and browser tests; no broad redirect/change without safety approval |
| `/support-hubs` | `SupportHubs` component | Parallel hub-directory route is source-declared but not an explicit redirect. | **No change—needs verification** | Inbound links, canonical tags, sitemap exposure, and desired compatibility policy |
| `/professionals` | Separate `ProfessionalsPage` | It overlaps `/directory?type=Professional` but source audit found differing defaults/query/data presentation. | **No change—needs verification** | State/specialty/query conversion, canonical/SEO analytics, result and filter parity, accessibility/browser tests |
| `/resources/parent-library` | Separate parent library page | May be a distinct curated collection or a duplicate resource index. | **No change—needs verification** | Content comparison, user need, filter parity, inbound links, and redirect destination availability |
| `/blog` vs proposed visible label “Articles & Stories” | Same route | This is naming consolidation, not proof that a replacement URL is needed. | **No redirect needed** | Keep route; update labels and library entry only |
| `/flyer` vs printables discovery | Separate printable route | A printable index/filter parameter is not yet proven. | **No change—needs verification** | Resource filter behavior, route parity, downloads/print controls, inbound links |
| `/find-help` vs `/directory` | Separate entry/results routes | `/find-help` has a viable stable URL but should become a focused decision page; it should not simply disappear. | **No redirect needed** | Reorganize presentation; keep gateway → results pattern |
| `/magazine` vs Magazine preview/status components | One current route | No evidence supports a new magazine URL or a redirect. | **No redirect needed** | Reorganize current page only; confirm any future sales route separately |
| `/give` and child paths | Fundraising information/pending flows | Some actions are intentionally unavailable; redirecting them could hide accurate pending state. | **No change—needs verification** | Provider readiness, functional forms, destination parity, communications/legal approval |

## C. Consolidation opportunities — presentation/content, not a redirect instruction

The following are evidence-led changes to **navigation or content placement**. No redirect should be added solely because of these actions.

| Opportunity | Evidence | Safest consolidation | URL action | Status |
|---|---|---|---|---|
| Legacy header mega-panels | Conditions, Find Help, Community, Resources, Future Care, About panels overlap compact primary navigation | Put hub discovery under registry menu, format discovery under `/resources`, local results under `/directory`, and contextual links inside hubs | Preserve linked child URLs | **Reorganize navigation; no redirect** |
| Mobile flat legacy list | Mobile menu repeats quick paths, primary destinations, tools, hubs and legacy links | Mirror the six primary destinations plus compact relevant sublinks | Preserve deep links contextually | **Reorganize; no redirect** |
| Oversized footer sitemap | Seven legacy columns repeat header/hubs/tools and contain old labels | Five concise groups: Hubs, Resources & Tools, Magazine, Get Involved, About | Preserve legal/contact/crisis/sitemap links | **Reorganize; no redirect** |
| `/hubs` card content | Cards display detailed task paths, related links, public review/implementation language | One card per hub with badge, name, description, Explore Hub | Keep `/hubs`; preserve `/support-hubs` pending review | **Reorganize; no redirect** |
| Hub landing Start Here blocks | All 16 hub reports identify repeated starts, Step 1/2/3, progress trackers, video transcripts, root-loop shortcuts, or duplicate custom paths | One unnumbered three-choice block plus optional media in its correct section | Preserve child guides/tools/anchors only after testing | **Merge presentation; no redirect** |
| Hub local-support blocks | Hubs repeat launchers, organization lists, query cards, final directory CTAs | One Find Support section per hub; Directory owns results | Preserve existing contextual links until checked | **Merge presentation; no redirect** |
| Generic related-resource modules | May duplicate registry Related Hubs and surface unrelated content | One explicit 3–4-card Related Hubs block; separate verified related resources by type | Preserve linked routes | **Merge presentation; no redirect** |
| Long hub prose vs child guides | Landing pages repeat detailed instructions, FAQs, legal/benefit/product content already associated with focused pages | Keep concise summary on root; move/retain substantive content on existing child routes | No child route deletion | **Move/reorganize; no redirect** |
| `/resources`, `/blog`, `/podcasts`, `/flyer` | Parallel catalogues with different record models | `/resources` indexes canonical collections by type; `/blog` remains Articles & Stories; `/podcasts` remains audio catalogue | Keep existing URLs | **Merge navigation only; no redirect** |
| Conditions discovery | Conditions index appears in legacy menu and hub cards | Keep `/conditions` as Resources & Tools taxonomy entry | Keep canonical plural details | **Reorganize; no redirect** |
| Find Help / professionals | `/find-help`, `/directory`, `/professionals` overlap | `/find-help` gateway; `/directory` canonical results; `Professionals` becomes secondary pending parity review | Do not redirect `/professionals` now | **Reorganize; redirect candidate held** |
| Magazine hub grid | `/magazine` repeats all 16 hub cards | Compact contextual resources/hub link, publication-first content | Keep `/magazine` | **Reorganize; no redirect** |
| Get Involved duplicate cards | “Submit Content” and “Request a Feature” currently point to same `/feature-requests`; organization submission labels point to `/directory` | Use only distinct, verified choices/destinations | No redirect; copy/destination review | **Merge/relabel only after verification** |
| Volunteer discovery | Hub repeats directory blocks, hard-coded external organizations, CTA; application is different job | One external-opportunity section plus separately labeled Ability Village application | Keep route/application anchor | **Merge presentation; no redirect** |
| Commercial support paths | `Give`, sponsors, shop and magazine have different transaction/status meanings | Make Get Involved the decision layer; place commercial paths after free guidance | Keep all URLs while availability is reviewed | **Reorganize; no redirect** |

## D. Candidate future redirects — explicitly not approved

These are implementation hypotheses derived from audit findings. **They are not instructions to implement redirects.** No source/destination is declared safe here unless the exact verification prerequisites are met.

| Candidate source | Candidate destination | Why it could be considered | Mandatory verification before approval | Current status |
|---|---|---|---|---|
| `/professionals` | `/directory?type=Professional` | One professional results system would reduce duplicated discovery | Compare data source/defaults; map `state`, `specialty`, `q`, pagination and filters; test SEO/canonical/backlinks/analytics; test browser result parity | **Needs verification—do not implement** |
| `/resources/parent-library` | `/resources` with an operational parent/topic filter | May be a duplicate audience library | Demonstrate content/filter parity, preserve direct discovery and internal links, choose stable filter URL, review analytics/SEO | **Needs verification—do not implement** |
| Any future duplicate “Articles & Stories” URL | `/blog` | `/blog` is existing editorial route | Ensure the duplicate is actually created, `/blog` content/parity is published, update internal links and canonical tags | **Conditional future policy—not current work** |
| Any future duplicate printable catalogue | `/resources` with an operational printable filter | Central library can index printables | Verify filter behavior, printable route parity and traffic; preserve `/flyer`/packs | **Conditional future policy—not current work** |
| `/business-directory` | `/directory` | Name suggests directory result intent more than employment | Verify historic intent, current behavior/traffic, destination query and content parity, 301 policy | **Needs verification—do not implement** |
| `/donate` | Verified future donation page | Semantically stronger than sponsorship target | Confirm actual funded donation flow, legal/copy approval, traffic migration and no prior CMS conflict | **Needs verification—do not implement** |
| `/support-hubs` | `/hubs` | Canonical visitor label/route is `/hubs` | Confirm existing inbound links, canonical tag/analytics, no CMS redirect conflict, redirect code and test | **Needs verification—do not implement** |
| Broken/unverified path references (e.g., `technology/smart-home`, incorrect funding appeal route, education 504 variant) | Verified canonical route | Broken links should be corrected | First prove actual source route and link intent; correct links before considering alias redirect | **Needs verification—do not add aliases speculatively** |

## E. Known destination/query checks before consolidation

| Current path / link pattern | Evidence issue | Required action | Status |
|---|---|---|---|
| `/directory?type=orgs` | Audited normalizer accepts organization/professional/healthcare, not `orgs` | Test parser and correct visible link to proven canonical organization filter only | **Needs verification** |
| `/directory?view=regions` | No reviewed source establishes this as a working mode | Replace only with a tested location entry point | **Needs verification** |
| Find Help `type=` cards (therapy, education, advocates, social-work, caregivers, dentist, etc.) | Top-level `type` may not map to actual service/profession filters | Test each card’s actual results/label; use supported params or clear query | **Needs verification** |
| Generic dentistry `/directory?category=dentistry` | Audited canonical inclusive-dentistry query uses professional type + `Inclusive Dentistry` category | Use only tested query; do not silently broaden local scope | **Needs verification** |
| `/benefits-appeal-readiness` | Audit says source link is wrong; registered route is `/benefits/appeal-readiness` | Correct surfaced link and stale test in approved code change; do not add alias without reason | **Needs verification** |
| `/education/504-plan` | Footer reference differs from registered `/education/504` | Verify whether an existing CMS/legacy route handles it; correct new links to actual canonical route | **Needs verification** |
| `/parents` condition fragments and `/plan-ahead` reference | Condition index anchors and planning path not proven as targets | Verify detail slugs/aliases before changing links | **Needs verification** |
| `/veterans/crisis` / generic Veterans hub crisis alias | Audit identifies dedicated `/veterans/crisis-situations` as tested route and generic alias risk | Point primary urgent CTA to dedicated tested route after browser validation | **Needs verification** |
| `/community` breadcrumb in History | No explicit `/community` route reviewed | Verify route/intent before treating it as breadcrumb parent | **Needs verification** |

## F. CMS redirect-control checklist

Before deploying any redirect change:

1. Export **active CMS redirect records privately**; do not place private administrative data in public documentation.
2. Compare CMS sources/destinations to all explicit App redirects above.
3. Check GET and HEAD behavior, 301/302 intent, relative/HTTPS destination validity, and query preservation.
4. Crawl for redirect chains, loops, self-redirects, collisions with static routes, and destination 404s.
5. Check analytics, search console, backlinks, paid/partner campaign links, and in-product links.
6. Update internal links, canonical tags, sitemap inclusion, and navigation before enabling a 301.
7. Run browser tests for representative path and query cases; test urgent, legal, benefit, directory, and private-tool boundaries especially carefully.
8. Retain a rollback record and do not redirect private/admin/account/submission paths.

## G. Redirect acceptance criteria

A redirect is ready only when all conditions are met:

- The source is truly duplicate, retired, or a legacy spelling—not merely an alternate navigation surface.
- The target meets the visitor’s original intent and contains equivalent or better content.
- Any filters, locale, audience, query, anchors, and safety context are preserved or intentionally mapped.
- The destination is a verified publicly available page with correct canonical/indexing policy.
- No chain/loop/CMS conflict exists.
- Internal links and sitemap/navigation are updated.
- A 301/302 decision is documented and browser/HTTP-tested.

## Bottom line

**Retain all source-declared redirects, but implement none of the candidate redirects yet.** The principal IA work is to consolidate navigation and page presentation while preserving canonical routes. The only safe immediate URL behavior is what the source already declares; even that behavior requires production verification before claims are made about status codes or redirect chains.
