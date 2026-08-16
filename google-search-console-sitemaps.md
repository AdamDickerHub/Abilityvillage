# Ability Village — Google Search Console Sitemap Submission Guide

**Prepared:** August 16, 2026  
**Primary submission URL:** `https://abilityvillage.com/sitemap.xml`

> Submit the **sitemap index** as the primary entry in Google Search Console. Google states that a sitemap index can be submitted as a single file and can be used to track individual child sitemaps in Search Console.[^1]

## Segmented sitemap set

| Sitemap | Purpose | Submission guidance |
| --- | --- | --- |
| `https://abilityvillage.com/sitemap.xml` | Root sitemap index referencing every approved set below. | **Submit this first.** |
| `https://abilityvillage.com/sitemap-general.xml` | Homepage, directory overview, events, blog, crisis, resources, Spanish hub, and other general public routes. | Automatically discovered from the index; optionally submit separately for diagnostics. |
| `https://abilityvillage.com/sitemap-hubs-guides.xml` | Community hubs, their principal sub-pages, printable tools, guides, benefits paths, and the postpartum support quick-start. | Automatically discovered from the index; useful as a separate Search Console performance segment. |
| `https://abilityvillage.com/sitemap-conditions.xml` | The authoritative condition dataset, with one canonical route per condition. | Automatically discovered from the index; useful for condition-coverage monitoring. |
| `https://abilityvillage.com/sitemap-professionals.xml` | Canonical Ability Village professional-collection pages. | Automatically discovered from the index; useful for directory collection monitoring. |
| `https://abilityvillage.com/sitemap-organizations.xml` | Canonical Ability Village organization-collection page. | Automatically discovered from the index; useful for organization discovery monitoring. |
| `https://abilityvillage.com/sitemap-content.xml` | Published blog posts, upcoming approved events, and published indexable CMS pages. | Automatically discovered from the index; useful for monitoring fresh content. |

## What is intentionally excluded

The sitemap does **not** include administrative screens, editor workspaces, account pages, submission forms, previews, protected trackers, redirect-only legacy URLs, past events, or unapproved community submissions. It also does not generate individual professional or organization listing URLs because the current Directory experience does not yet expose canonical public detail pages for each listing. Listing non-canonical search results or redirects would create low-value duplicate URLs rather than improve indexing.

## SEO and AEO coverage in this release

| Area | Implementation |
| --- | --- |
| Canonical sitemap architecture | Only public, canonical routes are included. The root index is declared in `robots.txt`. |
| Directory collections | Professional and organization collection URLs now receive distinct canonical metadata and titles, matching their respective sitemap entries. |
| Content freshness | The dynamic content sitemap uses actual modification dates for published blog posts, upcoming events, and published CMS pages. Static route groups omit unsupported or unverifiable modification dates. |
| Structured discovery | The postpartum quick-start includes `Article`, `FAQPage`, and breadcrumb structured data; the page is linked from Women’s Health, Parents, and the Parent Resource Library. |
| AI search alignment | The approved postpartum route is included in the private AI search content map, alongside its clear emergency and non-diagnostic boundaries. |

## Submission steps

1. Sign in to [Google Search Console](https://search.google.com/search-console/) and select the verified `abilityvillage.com` property.
2. Open **Indexing → Sitemaps**.
3. Enter `sitemap.xml` and select **Submit**.
4. Wait for Google to fetch the sitemap index and child sitemaps. Review any processing errors before resubmitting.
5. Use the child sitemap entries for diagnosis only when needed—for example, to distinguish a condition-indexing issue from a published-content issue.
6. Use **URL Inspection** for a specific newly published public page when a direct crawl request is appropriate; sitemap submission is a discovery signal, not a guarantee of indexing.[^1]

## Validation completed before publication

All sitemap and robots endpoints returned **HTTP 200** with the expected XML or plain-text content type in the running application:

- `/sitemap.xml`
- `/sitemap-general.xml`
- `/sitemap-hubs-guides.xml`
- `/sitemap-conditions.xml`
- `/sitemap-professionals.xml`
- `/sitemap-organizations.xml`
- `/sitemap-content.xml`
- `/robots.txt`

[^1]: [Google Search Central — Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
