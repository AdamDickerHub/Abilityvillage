# Global-02 — Resources, articles, stories, podcasts, videos, and printables

**Area:** Resources library and editorial/media destinations  
**Audit scope:** `Resources.tsx`, `Blog.tsx`, `BlogPost.tsx`, `PodcastLibrary.tsx`, public route wiring, server procedures/schema, and related source tests.  
**Method:** Static inspection of existing code/configuration/tests only. No application code or live data was changed.

## Executive finding

The site has working public destinations for `/resources`, `/blog`, `/blog/:slug`, and `/podcasts` (including show and episode detail routes), but these are separate systems rather than one shared library. `/resources` is a hand-maintained catalogue of hard-coded cards grouped into packs, guides/tools, checklists/printables, events/community, and merchandise; it is not searchable or filterable. `/blog` is a paginated published-record feed with category, text search, and sort controls, but the visitor-facing language still calls it “Blog,” “News & Resources,” and “articles” in different contexts. Podcasts have a source-attributed, moderated catalogue and explicit region filtering, but are not integrated into the resources taxonomy. No public `/videos` destination was found in the inspected router; video content appears to be distributed through other pages/components rather than a verified standalone catalogue.

The brief’s intended `/resources` shared library can be achieved by reorganizing these existing destinations, not by adding another catalogue. Preserve all existing public URLs and make `/resources` the format/task entry point; make “Articles & Stories” the consistent editorial label; keep Magazine separate from free resources; keep local support/directory separate from editorial/resource browsing.

## Current information architecture and evidence

### 1. `/resources` is a static catalogue, not the requested shared library

- `client/src/pages/Resources.tsx:93-99` labels the page **“Resources & Guides”** and describes “Free guides, resource packs, interactive checklists, and printable tools.” This correctly distinguishes free material from products at the top of the page.
- The page is composed from local arrays and a shared `ResourceCard` (`Resources.tsx:1-80`): cards expose only title, description, badge, and destination; there is no record-backed content type, hub, country/region, or filter metadata rendered on each card.
- Current sections are **Hub Resource Packs** (`Resources.tsx:135-146`), **Guides, Playbooks & Tools** (`148-159`), **Interactive Checklists & Printables** (`161-172`), **Events, Support Groups & Community** (`174-191`), and **Ability Village Shirts** (`193-205`). The first three are plausible library formats; events/community and merchandise are different journeys and make this page read as a broad promotional catalogue rather than a focused resource library.
- The page’s own content includes a separate community CTA to `/community/ask` and `/directory` (`Resources.tsx:209-217`). `/directory` is local/professional discovery and should remain a distinct support destination, not be treated as a resource card type.
- The page uses “Free Resources,” “Resources & Guides,” “Hub Resource Packs,” “Step-by-Step Guides,” “Interactive & Printable,” and “Community” labels. The brief calls for consistent types: **Guide, Checklist, Tool, Article, Video, Podcast, Printable**, plus hub/topic and country/region metadata.

**IA implication:** retain `/resources` and its useful working cards, but reorganize it into the single library entry point with visible filters for hub/topic, content type, and country/region. Do not create a second “resource and blog center.” Move events/community and merchandise to their appropriate destinations or secondary sections only when their routes are verified; keep local support as a clearly labeled handoff to `/directory`/Find Local Support.

### 2. `/blog` is a record-backed editorial collection with useful mechanics but inconsistent naming

- `client/src/App.tsx:418-419` exposes `/blog` and `/blog/:slug`; these are the working editorial collection and detail URL patterns.
- `server/routers.ts:530-546` provides public `blog.getPosts` with `category`, `page`, `pageSize`, and `sort` (`newest`, `oldest`, `title`), and `blog.getPost` by slug. This is a sound foundation for an editorial library and should be retained.
- `drizzle/schema.ts:644-663` shows the source record is `blog_posts`, with a fixed category enum (`advocacy`, `legislation`, `research`, `technology`, `caregiving`, `education`, `health`, `community`, `veterans`, `foster_care`), free-text `tags`, publication state/date, reading time, and a `country` enum (`all`, `usa`, `canada`, `uk`, `europe`). There is no structured primary hub field in this schema. A hub mapping therefore cannot be assumed from current records; it needs an explicit editorial mapping or a controlled tag migration.
- `Blog.tsx` has category controls, search, sorting, pagination, loading/error states, and a useful empty state (`Blog.tsx:311-328`, `378-424`). Cards link directly to `/blog/${post.slug}` (`Blog.tsx:330-374`) and display category, reading time, publication date, title, excerpt, and author.
- The code explicitly says it uses “One chronological first-party feed” with “no duplicated featured entry” (`Blog.tsx:332-334`), which aligns with the brief’s anti-duplication requirement. Retain this behavior.
- Existing visible language is not normalized: code/test/search evidence includes “Blog,” “Blog & News,” “News & Resources,” and “articles.” The brief specifically asks for **Articles & Stories** and warns against switching among “Blog,” “Resource & Blog center,” and “News, Guides & Resources.”
- The current blog query supports category but not structured hub or region filtering at the UI level. The schema’s country is present but should not be treated as proof that every article is localized.

**IA implication:** retain the URLs and record-backed feed; present it within the shared `/resources` library as the **Articles & Stories** type/collection, with `/blog` preserved as the canonical legacy/public editorial route. Add or derive structured hub/region metadata only from verified records; do not invent mappings. Keep empty/loading/error states and hide any homepage latest-content heading if the published result is empty.

### 3. `BlogPost` is a detail page with useful article affordances; its related support cards can blur IA boundaries

- `BlogPost.tsx:122-145` constructs canonical article metadata at `/blog/${post.slug}` and sets article Open Graph metadata. This confirms `/blog/:slug` is the stable detail destination.
- `BlogPost.tsx:229-231` sends missing/removed articles back to `/blog` with “Back to News & Resources,” a label that should become “Back to Articles & Stories” while preserving the route.
- The detail implementation sanitizes Markdown/HTML and generates heading IDs/table-of-contents support (`BlogPost.tsx:655-711`), supporting the brief’s scannable long-form guide requirements. Preserve this behavior and retain source attribution/metadata where present.
- The article page also renders related directory listings and a “Browse all listings” link to `/directory` (evidence in `BlogPost.tsx` around the related-practices section). This is a useful contextual handoff, but it must remain clearly labeled as local/professional support—not a substitute for article/resource related content. The fallback to “most popular verified organizations and professionals” is an assumption that should be reviewed for relevance and region before being presented as related support.

**IA implication:** retain direct article URLs, TOC/print/source behavior, and contextual support only when genuinely related. Separate “Related resources” (first-party library items) from “Find local support” (directory listings), and do not silently imply that a directory fallback is locally relevant.

### 4. Podcasts are a separate, source-attributed library with region semantics

- `client/src/App.tsx:400-403` exposes `/podcasts`, `/podcasts/:slug`, and `/podcasts/:showSlug/episodes/:episodeSlug`; `/podcasts/submit` is a contributor/submission route. These are working destinations and should be preserved.
- `server/routers/podcastEpisodes.ts:9-28` serves only published shows/episodes, parses JSON tag arrays, supports featured episodes, and can filter featured episodes by exact case-insensitive hub tag. This is a usable content source, but it is a separate model from blog posts and static resources.
- `drizzle/schema.ts:230-280` (as covered by `server/podcastLibrary.test.ts`) defines `podcast_shows` and `podcast_episodes`; tests also verify source URL/approval safeguards. The public detail view links out to the publisher rather than pretending Ability Village hosts the episode.
- `PodcastLibrary.tsx`/detail behavior labels the collection as informational, provides “Visit publisher,” uses “All regions,” and supplies `countryRegions`; `server/podcastLibrary.test.ts:27-49` specifically protects the library, source attribution, region controls, sitemap publication filtering, and moderation expectations.
- The detail continuation links to “Related podcasts,” `/directory` (“Directory support”), and `/resources` (“Guides & resources”). These are good cross-links in principle, but “Related podcasts” should not imply a second catalogue and `/directory` must be labeled as local support.
- The public show detail states that publisher episodes remain on the original source and new records require review/source-backed entry (observed in `PodcastLibrary.tsx` detail output). This is an important no-invention boundary; retain it in plain public language if surfaced.

**IA implication:** retain `/podcasts` as the canonical podcast format destination and include it as a Videos & Podcasts/filter type under `/resources` only as a cross-link or shared index, not by duplicating the show catalogue. Preserve `All regions` semantics; show country/region tags only when supplied by the published record. Do not infer local availability from a hub tag.

### 5. Videos and printables have incomplete/fragmented public IA

- No `Videos.tsx` or `/videos` route was found in the inspected `client/src/App.tsx` route entries. Video references exist in broader page/component content, but a verified standalone public video catalogue/destination was not established by this audit.
- `/flyer` is a public route (`App.tsx:680`) and its page title/content identify “Ability Village Flyers & Printable Resources” / “Free Printable Downloads” (observed in `Flyer.tsx`). It is therefore a working printable destination, but it is separate from `/resources` and is not visibly represented as a structured `Printable` type in the static resource card model.
- `/resources` also contains hub resource packs and interactive checklists/printables (`Resources.tsx:135-172`), creating at least three printable patterns: resource packs, interactive printables, and `/flyer`. These should be consolidated in the shared library by format and hub, while preserving `/flyer` as a URL and using redirects only if a later merge is confirmed.

**IA implication:** do not add a `/videos` link until a working public destination and content set are verified. Surface existing videos only through verified cards or a future shared type. Consolidate the discoverability of `/flyer`, resource packs, and checklists under **Printables** without deleting their URLs.

## Duplicate or misleading navigation risks

1. **Resources vs Blog:** Both are top-level content destinations, but there is no shared content taxonomy. Visitors can interpret `/resources` as the whole library while Articles & Stories live separately under `/blog`.
2. **“Blog,” “News & Resources,” “Blog & News,” and “Articles”:** inconsistent labels obscure whether content is editorial, guidance, or news. Standardize visitor-facing collection language to **Articles & Stories**; keep `/blog` URL for compatibility.
3. **Static resource catalogue vs `/flyer`:** multiple printable entry points can look like duplicate catalogues. Use one library filter/section and preserve direct legacy destinations.
4. **Resources page’s Community and shirts sections:** events, support groups, community Q&A, and merchandise are not the same content type as free guides/tools. They compete with the requested library role and should be reorganized or moved to their owning journeys.
5. **Local support cross-links:** `/directory` appears from resource and article/podcast contexts. It is a valid destination, but must be labeled **Find Local Support/Search Directory**, not as another guide/resource catalogue.
6. **Podcast “Related podcasts” plus `/resources`:** both are reasonable onward links, but the former should remain within the podcast format and the latter should be the shared library entry point, not a duplicate podcast catalogue.
7. **Homepage/latest feed risk:** Blog has a safe empty state, but the brief requires the homepage latest-content section to be hidden or replaced when no published records exist. This should be verified in the homepage implementation before surfacing a heading.

## Content sources and active region semantics

| Destination | Source | Current region semantics | Confidence / gap |
|---|---|---|---|
| `/resources` | Hard-coded local arrays in `Resources.tsx` | None rendered per card; descriptions may mention audience but not country | **High confidence** in static catalogue; needs controlled hub/type/region metadata |
| `/blog` and `/blog/:slug` | Published `blog_posts` via `blog.getPosts/getPost` | Schema country enum: all/usa/canada/uk/europe; UI evidence shows category/search/sort, not a complete region filter | **High confidence** in route/source; do not assume localization without record review |
| `/podcasts` and detail routes | Published `podcast_shows`/`podcast_episodes`; source URLs and moderated publishing | Explicit `All regions`, country tags, hub/topic/audience tags; publisher remains source of listening | **High confidence**; preserve exact record tags and source attribution |
| `/flyer` | Static page/download content | No demonstrated country selector | **Working route; region applicability must be stated per printable where relevant** |
| Videos | Distributed references; no verified `/videos` route found | Unknown | **Uncertain; do not surface a standalone destination** |
| `/directory` | Professional/organization directory | Location-specific search/results | **Separate local-support system; not a library content type** |

## Recommended actions

### Retain

- Preserve `/resources`, `/blog`, `/blog/:slug`, `/podcasts`, `/podcasts/:slug`, `/podcasts/:showSlug/episodes/:episodeSlug`, `/podcasts/submit`, `/flyer`, and `/directory` URLs and existing functionality.
- Retain the blog’s published-only query, category/search/sort, pagination, loading/error/empty states, canonical article metadata, sanitized article rendering, TOC support, and direct slug links.
- Retain podcast publication moderation, source attribution, publisher links, exact region controls, and published-only sitemap behavior.
- Retain useful static resource cards and working tools/checklists; do not invent content records or video destinations.

### Reorganize

- Make `/resources` the shared library entry point with the brief’s filters: **Hub/topic**, **Content type**, and **Country/region**. Display type, primary hub, and applicable location on every card when verified.
- Use consistent types: **Guide, Checklist, Tool, Article, Video, Podcast, Printable**. Treat resource packs as Printable/Guide only where their actual destination supports that classification.
- Add an **Articles & Stories** section/filter that links to the existing `/blog` feed and preserves `/blog/:slug` details; do not duplicate the article feed on `/resources`.
- Add **Videos & Podcasts** as one library grouping only when each card points to a verified working destination. Keep `/podcasts` as the canonical podcast catalogue.
- Bring `/flyer`, hub resource packs, and interactive printables into a consistent Printable discovery path while preserving their direct URLs.
- Keep **Find Local Support** as a clearly separate handoff to `/directory`; carry topic/location only where the directory actually supports it.
- Remove or relocate Events, Support Groups, Community Q&A, Spanish Hub, and shirts from the core resources taxonomy; they are separate journeys, not library content types.

### Merge / redirect (only after destination parity is verified)

- **Merge navigation presentation, not URLs:** `/resources` should be the shared index; `/blog` and `/podcasts` remain canonical format destinations linked from it. No redirect is required solely for naming.
- Consider a future redirect from any newly created duplicate “Articles & Stories” URL to `/blog`, rather than creating a second editorial catalogue.
- Consider a future redirect from any duplicate printable catalogue to `/resources?type=printable`, while retaining `/flyer` and existing tool URLs. Do not implement this without confirming query/filter behavior and link discoverability.

### Review / verify

- Inventory every static resource card destination in `Resources.tsx` and verify it returns a public page; the brief says only working destinations should be surfaced.
- Verify the homepage latest-content feed against published blog records; hide the section or provide a useful empty state when none exist.
- Review blog categories and records for primary hub assignment and country applicability; schema currently has country but no structured primary hub.
- Review article-related directory fallbacks for actual topical and geographic relevance; do not present generic “popular” organizations as local matches.
- Confirm whether any public videos exist and where they live before adding “Videos” to global navigation or a library filter.
- Check `/flyer` downloads/print controls and label each printable’s applicable region; do not imply universal legal/benefit applicability.
- Verify all resources/cards have direct, working links and that any external publisher/product link is labeled accurately.

## No-invention gaps and broken/uncertain assumptions

- **No verified standalone Videos destination** was found; a “Videos” navigation item would currently be an unsupported assumption.
- `/resources` currently has no shared content records or explicit hub/region fields, so card-level hub and regional labels cannot be generated without editorial mapping.
- Blog `country` values do not prove that article content is localized to that country; applicability must be reviewed per article.
- Podcast region/tag fields are record-supplied; an “All regions” filter means no region restriction, not universal local support.
- The static resource page’s “events/support groups/community” claims should not be treated as library content without verifying each destination and its content type.
- Product/shirt content is commercial and should remain below free guidance with accurate external-store language and disclosures; it should not be counted as a free resource.
- Do not invent magazine content or place Magazine material into the free resource library. Magazine remains a separate publication journey; link only to confirmed preview/issue/purchase actions.
- Do not claim that directory listings are resources, articles, or local matches unless the directory’s underlying data and active filters support that claim.

## Short list of routes to preserve

- `/resources`
- `/blog`
- `/blog/:slug`
- `/podcasts`
- `/podcasts/:slug`
- `/podcasts/:showSlug/episodes/:episodeSlug`
- `/podcasts/submit`
- `/flyer`
- All existing static guide/tool/checklist/resource-pack URLs referenced by `Resources.tsx`
- `/directory` (as the distinct local-support results destination)
- `/magazine` (as the separate publication journey, not part of the free library)

## Acceptance checks for this area

1. A visitor can reach guides, checklists, tools, articles/stories, podcasts, and verified printables from one `/resources` library without seeing a duplicate catalogue.
2. Every displayed card has a working destination, clear type, primary hub/topic, and region label only when evidence supports it.
3. “Articles & Stories” is used consistently in visible navigation while `/blog` URLs continue to work.
4. `/directory` is clearly local support/search, not a general content library.
5. Podcast publisher/source attribution and region semantics remain intact.
6. No standalone Videos link is exposed until a working public video destination is verified.
7. Empty published article results do not leave a misleading homepage/library heading.
8. Magazine promotion remains separate from free resources and does not invent preview, issue, price, or checkout details.

**Audit status:** Complete for the specified code/configuration/test scope; live destination/link verification and content-record inventory remain implementation follow-ups, not performed here.
