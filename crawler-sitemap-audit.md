# Crawler Sitemap Audit

## Audit and repair — 2026-08-21

The production `robots.txt` permitted public crawling and named `https://abilityvillage.com/sitemap.xml`; however, that sitemap was a single 173-URL `<urlset>`. The intended section sitemap routes did not exist and fell through to HTML, so search crawlers could not discover a clean segmentation of public pages, conditions, articles, events, and directory discovery paths.

The sitemap service now exposes a canonical XML sitemap index at `/sitemap.xml` and `/sitemap-index.xml`. It references six focused XML sections: public pages, condition pages, published blog articles, active events, professional directory discovery, and organization directory discovery. Each route delivers `application/xml; charset=utf-8`, uses `nosniff`, and caches for a short browser period plus an hour at shared caches.

Local smoke validation confirmed HTTP 200 and XML content for the index and every section. At validation time, the sections contained 74 public pages, 94 conditions, 24 published articles, 131 active events, 82 professional discovery paths, and 236 organization discovery paths. The public robots directive continues to point directly to the canonical sitemap index.

## Post-publish observation

Immediately after publication, the public domain continued to serve the prior cached single-URL sitemap and prior robots body, while the preview and local server served the new sectioned XML routes. The next validation step is a cache-bypassed public-domain request after deployment propagation, followed by direct XML-root and content-type checks on each published section route.

Deployment propagation completed shortly afterward. Cache-bypassed HTTPS requests to `https://abilityvillage.com/sitemap.xml`, `https://abilityvillage.com/sitemap-pages.xml`, and `https://abilityvillage.com/robots.txt` then returned the expected sitemap index, section `<urlset>`, and canonical robots directive respectively. This confirms that the public custom domain—not only the preview server—now exposes the crawler-friendly sitemap architecture.
