# Ability Village — Verified SEO, AEO, GEO/AIO & Search Experience Program

**Status:** On-site improvements in this document are implemented unless marked as an owner decision or a future engineering milestone. The program prioritizes useful, accurately sourced support content over ranking promises or AI-search “hacks.”

## What is now implemented

| Dimension | Implemented improvement | Visitor and discovery value |
| --- | --- | --- |
| Technical SEO | A Google Search Console sitemap index now separates professionals, organizations, conditions, hubs and guides, general public pages, and dynamic content. `robots.txt` declares the canonical sitemap index. | Keeps large content groups organized for discovery and monitoring. |
| Crawl controls | Public filtered Directory searches and private administration paths now receive `noindex, follow`; the canonical professional and organization collections remain indexable. | Reduces duplicate or private URLs competing with canonical public pages. |
| Route-aware sharing | Priority public routes now receive a crawler-visible title, description, canonical URL, Open Graph card, and valid `@AbilityVillage` Twitter/X identifier before client JavaScript runs. | Gives search and sharing services correct route context instead of homepage metadata. |
| AEO | Benefits, Education, Housing, and Caregivers now have visible, concise “Quick answer” sections with linked official starting points. | Helps visitors act quickly while preserving scope and source context. |
| Structured content | The Benefits Guide includes visible FAQ content, an accurate FAQPage model, and a HowTo model matching the five steps readers see. | Makes page meaning clearer without hiding or inventing markup. |
| Trust and accuracy | The Benefits Guide now identifies an official-source review date, links to SSA and Medicaid, and removes dated ABLE and SSDI maximum claims that were not kept current. | Reduces the risk of stale, high-stakes financial or benefits information. |
| Search experience | Housing optional products now follow free housing, crisis, rights, and related-resource guidance rather than preceding the hub’s core help. | Preserves a task-first, non-commercial pathway for urgent decisions. |

## High-intent content clusters

The primary clusters below already have dedicated hubs, guides, tools, conditions, internal links, and sitemap coverage. The current priority is to improve depth, sources, and clear task paths within these areas—not to create shallow pages for every query variation.

| Cluster | Current public pathway | Next quality focus |
| --- | --- | --- |
| Benefits and funding | `/benefits-guide`, `/funding`, state funding routes, appeal-readiness tool | Refresh official program figures and state references on a documented cadence. |
| Education and school support | `/education`, IEP guide, evaluation guide, school checklists | Continue jurisdiction-aware source links and plain-language decision support. |
| Housing and independent living | `/housing`, waitlist tracker, housing resource pack | Maintain local-program caveats and preserve crisis support above optional content. |
| Caregiving and respite | `/caregivers`, benefits companion guide, preparation tools | Expand source transparency for high-stakes legal, financial, and safety claims. |
| Women’s health and postpartum support | `/womens-health`, postpartum quick-start | Keep official support and crisis paths current; avoid diagnostic or treatment claims. |
| Conditions and professional discovery | `/conditions`, `/directory`, supported collections | Maintain canonical condition guides and clean indexable collections while noindexing arbitrary search filters. |

## AEO and generative-search approach

> Google’s current guidance is clear: ordinary technical SEO, crawlable text, useful internal links, visible content, accurate structured data, and a strong page experience are the foundation for inclusion in Search and its AI features—not special AEO or GEO markup.[1][2]

Ability Village will continue to use concise answers where a clear starting point helps, while keeping the answer visible on the page, linking to a source when a factual claim needs verification, and avoiding statements that imply individual eligibility, legal conclusions, medical diagnosis, or guaranteed outcomes. The site will not create blank “AI” pages, artificial long-tail pages, `llms.txt` files for Google, hidden schema, or automated citation campaigns.[2]

## Credibility and source standards

Google advises people-first content, clear sourcing, and accurate authorship information where readers expect it; these are especially important for content that affects health, safety, or financial stability.[3] Ability Village should therefore maintain the following editorial standard:

| Standard | Required practice |
| --- | --- |
| Official links | Link to the responsible government, program, or recognized organization for deadlines, current amounts, eligibility rules, crisis contacts, and legal processes. |
| Review dates | Display a review date and source list on high-stakes guides when figures or program rules may change. |
| Scope clarity | Use general-information language and direct users to qualified professionals or official agencies for individual decisions. |
| Authorship | Keep accurate bylines and contributor information on editorial material where readers would reasonably expect it. |
| Structured data | Only describe visible page content and validate markup before release.[4] |

## Ethical authority and citation work

Off-site authority cannot be truthfully fabricated or guaranteed. The recommended owner-led work is to publish the accurate site identity and resource pages where the organization genuinely qualifies, including disability nonprofit resource directories, community partner pages, conference or webinar listings, professional association resource lists, and open-data or public-resource catalogs. Each external listing should use the canonical `https://abilityvillage.com` URL and name the correct public page it references.

The team should not buy links, create fake reviews, manufacture forum mentions, impersonate organizations, claim presence in AI training data, or solicit inauthentic citations. Google explicitly advises against pursuing inauthentic mentions for generative-search visibility.[2]

## Full SSR readiness — future engineering milestone

Ability Village currently serves a client-rendered application body. The completed route-aware head injection solves the immediate issue of homepage-only title, canonical, Open Graph, Twitter, and robots values in the raw response, but it does **not** make every route’s body text server-rendered.

The audit found **256 registered routes**, two lazy map imports, and **391 browser-global references** that require careful render-path triage. A full server-rendered-body migration should be a separately scoped engineering project because it must guard browser-only code, handle lazy dependencies, preserve hydration consistency, define true 404 behavior, and verify raw content route-by-route. The implementation should follow the project’s SSR verification checklist rather than be rushed into the SEO release.

## Monitoring and refresh cadence

| Timing | Owner action | Outcome to monitor |
| --- | --- | --- |
| After publish | Submit and inspect `https://abilityvillage.com/sitemap.xml` in Google Search Console. | Sitemaps discovered, valid, and indexed URLs increasing over time. |
| Monthly | Review Search Console Performance by page and query; review generative AI visibility where available. | Clicks, impressions, CTR, engagement, and high-intent query gaps. |
| Quarterly | Recheck official facts on high-stakes benefit, crisis, medical, housing, and legal-resource pages. | Accurate figures, active links, current contacts, and clear review dates. |
| Before major content release | Validate canonical URL, source links, schema, mobile layout, and the relevant sitemap endpoint. | Prevents stale metadata, broken source links, or misleading structured data. |

## References

[1]: https://developers.google.com/search/docs/appearance/ai-features "Google Search Central — AI features and your website"

[2]: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide "Google Search Central — Optimizing your website for generative AI features"

[3]: https://developers.google.com/search/docs/fundamentals/creating-helpful-content "Google Search Central — Creating helpful, reliable, people-first content"

[4]: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data "Google Search Central — Introduction to structured data"
