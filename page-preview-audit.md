# Shared-Link Image Preview Audit

## Live shop page — August 25, 2026

The public `https://abilityvillage.com/shop` page already exposes canonical, Open Graph, and Twitter card metadata. However, both `og:image` and `twitter:image` currently point to the generic homepage hero (`/manus-storage/hero-main_4305d6b6.jpg`) rather than the shop's product image.

The repair will retain a site-wide branded fallback for pages without their own preview visual and allow public pages to provide a page-specific image. The shop will use its Ability Village shirt image as its dedicated preview, while existing page-level cover images will continue to take precedence where supplied.

## Verification after implementation

The server-delivered HTML now provides crawler-visible Open Graph and Twitter title, description, image, image-alt, canonical, and URL metadata before the client application loads. The shop uses the dedicated 1200×630 product preview image. Conditions, directory discovery, resources, blog routes, and all other public routes have a compact branded fallback image instead of the prior multi-megabyte hero asset.

## Live follow-up

After deployment, the browser-visible hydrated shop DOM continued to show the previous client-side generic image metadata. Because social crawlers use the initial HTTP HTML rather than hydrated client state, raw-response verification is required next. The client-side metadata is also being corrected so browser inspection and crawler delivery agree.

Following deployment propagation, direct live HTTP checks confirm the shop now uses the dedicated `ability-village-shop-preview_92b590c7.jpg` image in Open Graph and Twitter metadata. Live condition, directory, resources, and blog checks confirm the optimized branded fallback image and route-aware titles. A fresh browser load also displays the updated shop title and page correctly after hydration.
