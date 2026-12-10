# Ability Village: moving from Manus to Vercel

This file lists every Manus dependency, what replaces it, and where the migration stands.

Owner: Adam Dicker (Jawjjac Inc.). Hub: U-Suite (u-suite.app).
Vercel project: `abilityvillage` (`prj_CfqaH59lr6PLFmJhMA467X8gPN6F`) in team `adamdicker-2132s-projects`.

## Rules for the move

- Every public URL stays the same: routes, `/sitemap*.xml`, `robots.txt`, `ads.txt`, CMS redirects, and `/manus-storage/*` file links.
- AdSense (`ca-pub-6031700177764051`), Google Analytics (`G-DYVCDHKSSE`) and the accessibilitywebsite.com widget stay as they are.
- Manus keeps running until Adam confirms the new site works.

## Dependency map

| Manus piece | Where it is used | Replacement |
|---|---|---|
| Manus hosting (Express on a VM, `pnpm start`) | `server/_core/index.ts` | A Vercel Function. `pnpm vercel-build` writes `.vercel/output` (Build Output API): a static folder from the Vite build, and one function bundled from `server/_core/vercel.ts`, which exports the Express app built by `server/_core/app.ts`. Routing serves real files first, then sends every other path to the function, so the server still renders each page's status code, canonical tag and meta. |
| Manus MySQL (TiDB) | `DATABASE_URL`, Drizzle, 115 tables | TiDB Cloud Starter (free tier, AWS us-east-1). The schema was copied exactly. Data was copied inside a Vercel production function by a temporary per-minute cron, then upserted again after the DNS switch. Row counts matched for every table. The migration code has been removed but stays in git history (`server/_core/migrate.ts`, before commit after f858b73). |
| Manus OAuth (`OAUTH_SERVER_URL`, `VITE_OAUTH_PORTAL_URL`, `VITE_APP_ID`, `/api/oauth/callback`, `sdk.ts`) | Sign-in, session cookie | Site-owned email and password login (`server/_core/passwordAuth.ts`; pages /login, /signup, /forgot, /reset), chosen by Adam on Dec 10. Passwords are hashed with scrypt; verification and reset links go out through Resend; rate limits are stored in the database. Existing members set a password through an emailed link on their first sign-in. Member sync to the hub runs on sign-in and daily. The earlier U-Suite SSO plan was replaced: "Sign in" goes to `u-suite.app`, which sends the person back to `/sso#ticket=<JWT>`. `POST /api/sso/consume` verifies the Ed25519 ticket (key pinned, then `/.well-known/usuite-sso.json`), blocks replays, and signs in the user whose email matches, creating the account if there is none. Existing users keep their row, `openId` and role. The session cookie (`app_session_id`, HS256 JWT with `JWT_SECRET`) works as before. The owner is recognised by `OWNER_OPEN_ID` or by `OWNER_EMAIL`. |
| Manus "cron" sessions (`cron_` openIds, `getUserInfoWithJwt`) | `sdk.authenticateRequest` | Removed. Scheduled work runs through Vercel Cron, below. |
| Forge LLM (`/v1/chat/completions`) | `server/_core/llm.ts`: CMS, AI search, IEP analyzer, speech, blog writer | Vercel AI Gateway (`google/gemini-2.5-flash`), authenticated with the per-request Vercel OIDC token, so no key is stored. Output is capped at 4,096 tokens. If `GEMINI_API_KEY` is set, Gemini is called directly instead. |
| Forge storage (`storagePut`, presign get/put, `/manus-storage/*` 307 proxy) | `server/storage.ts`, `storageProxy.ts`, `petitionFlyerDownload.ts`, `speechAudio.ts` | Vercel Blob (public store). Files keep their key under `manus-storage/<key>`. `/manus-storage/*` now redirects to the Blob URL, so every old link keeps working. Existing files are copied from the live site by `/api/admin/migrate/files`, which finds keys in the code and in the database. |
| Forge Google Maps proxy (server) | `directory.resolveUsZip` | `server/_core/map.ts` keeps the Google response shape. US ZIPs come from an offline centroid table (the `zipcodes` package). Addresses go to OpenStreetMap Nominatim. |
| Forge Google Maps JS proxy (browser) | `Map.tsx`, `DirectoryMap.tsx`, ZIP/address geocoding on Directory, Report Abuse, Veterans listing, Admin provenance | `client/src/lib/leafletGoogleShim.ts`: Leaflet with OpenStreetMap tiles, exposing the small part of the Google Maps API the pages use (Map, InfoWindow, AdvancedMarkerElement, Circle, LatLngBounds, Geocoder). The Geocoder calls `/api/geocode` (ZIP offline, addresses through Nominatim, cached, about 1 request a second). |
| Forge notification service (`SendNotification`) | `notifyOwner` in about 20 routers | A Resend email to the owner. The code already sent one, so the Forge call is removed. |
| Forge voice transcription (Whisper) | `speechAudio.ts` (speech tracker) | Gemini audio understanding (inline audio, same prompt). |
| Forge image generation | `imageGeneration.ts` | Not called by any route. Removed. |
| Forge Data API (`callDataApi`) | Not called by any route | Removed. |
| Manus heartbeat jobs (`heartbeat.ts`, `/api/scheduled/*`, created by the Manus agent per row) | Automated blog writer, foster-care source review, one-off scheduled blog posts | One Vercel Cron job (`/api/cron/daily`, 09:17 UTC) runs each enabled `automated_blog_writers` row and each `foster_care_source_review_monitors` row by its old task uid. It also sends the daily member list to the hub. Handlers accept `Authorization: Bearer $CRON_SECRET`. One-off scheduled blog posts (`publish-blog-post`) carried their article in the Manus job payload, so they can't be recreated; publish from the CMS instead. |
| Manus umami analytics (`%VITE_ANALYTICS_ENDPOINT%/umami`) | `client/index.html` | Removed. GA4 `G-DYVCDHKSSE` stays, and Vercel Web Analytics can be turned on for free. |
| `vite-plugin-manus-runtime`, Manus debug collector, `.manus.computer` hosts | `vite.config.ts` | Removed. |
| `generate-manus-route-manifest.mjs` → `client/public/manus-routes.json` | build | Kept, because it is a harmless static file and some tests read it. It is no longer needed for hosting. |
| `/__manus__/*` static files | `client/public/__manus__` | Kept as static files, so old URLs don't return 404. |
| "Login with Manus" text | `ManusDialog.tsx`, `MyListing.tsx`, `Account.tsx`, `AdminDashboard.tsx` | Now says U-Suite account and Google Analytics. |

## Other environment variables (unchanged)

`JWT_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY` / `RESEND_FROM_EMAIL`, `FIRECRAWL_API_KEY`, `OUTRANK_WEBHOOK_TOKEN`, `GOFUNDME_PRO_WEBHOOK_TOKEN`, `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`.

New ones: `CRON_SECRET`, `BLOB_READ_WRITE_TOKEN` (set by the Blob store), `MANUS_DATABASE_URL` (temporary, for the copy), `OWNER_EMAIL`, `MEMBER_SYNC_KEY`, `GEMINI_MODEL` (optional).

## Known bug fixed in the move

`sitemap-directory-professionals.xml` and `sitemap-directory-organizations.xml` returned 0 `<loc>`. The directory has no per-listing pages (filters canonicalise to `/directory`), so these sections now list the real indexable directory landing pages: professionals lists `/professionals` and `/directory`; organizations lists the six regional directories (`/directory/africa`, `/south-america`, `/middle-east`, `/asia-pacific`, `/central-america`, `/caribbean`) and `/support-groups`. Per-listing detail pages would be the bigger SEO gain, and are a possible follow-up.

## Dropped or changed features

- Google Maps tiles are now OpenStreetMap tiles. Same markers and info popups.
- Manus "Preview auto-login" through sessionStorage is removed. It only worked inside the Manus editor iframe.

## Switch-over checklist

1. TiDB cluster created; `DATABASE_URL` and `MANUS_DATABASE_URL` set in Vercel.
2. Data copied; row counts match for each table.
3. Files copied to Blob; every `/manus-storage/` key found returns 200.
4. Every route in `hub-reorganization-route-inventory.json` and every sitemap URL is crawled on the preview, and status codes and titles are diffed against the live site.
5. Adam adds `abilityvillage.com` in Vercel and changes the Cloudflare records (steps sent separately).
6. Adam confirms the site works, then Manus is turned off.

## Status (Dec 10 2026)

- DNS switched to Vercel (Dynadot): @ A 216.150.1.1 and 216.150.16.1; www CNAME to Vercel; mail and Resend records kept. SSL is issued and auto-renews.
- Rollback for 7 days: set @ A back to 104.18.26.246 and 104.18.27.246, and www back to cname.manus.space. After that, turn Manus off and delete `MANUS_DATABASE_URL`.
- Resend: abilityvillage.com is verified; the site sends from info@abilityvillage.com.
- Server rendering: public pages are prerendered by React (`client/src/entry-server.tsx`), with database pages filled from public tRPC data, and cached at the edge.
