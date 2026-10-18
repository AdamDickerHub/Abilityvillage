# Global 04 — Magazine, contributions, sponsorship, volunteering, and commerce

**Scope:** Ability Village public site paths represented by `AbilityVillageMagazine.tsx`, `GetInvolved.tsx`, `Sponsors.tsx`, `Volunteers.tsx`, `Give.tsx`, `Merchandise.tsx`, `Contact.tsx`, the shared header/footer, and related route tests.

**Audit basis:** Existing source and related tests only; no application code or live data was changed. The supplied sitewide brief requires a hub-first journey, one compact global navigation, a distinct Magazine publication path, a consolidated Get Involved path, working destinations only, preserved URLs/functionality, clear region semantics, and no invented commerce or launch details.

## Executive finding

The site already has the requested top-level labels in the desktop header—**Start Here, Explore Our Hubs, Magazine, Get Involved, About**—and `/magazine` is a distinct, working route. However, the contribution and commerce model is split across several overlapping public destinations: `/get-involved`, `/volunteers`, `/sponsors`, `/give`, `/shop`, `/contact`, plus legacy redirects `/donate` and `/sponsor`. This creates multiple competing “support” meanings (donate, sponsor, merchandise, volunteer, partner) and makes it easy to mistake outside volunteer discovery for volunteering with Ability Village.

The strongest current pattern is **Magazine = publication preview/newsletter**, **Volunteers = outside opportunities plus an Ability Village application**, **Sponsors = operational sponsorship marketplace**, **Give = fundraising shell with several intentionally unavailable actions**, and **Shop = external merchandise catalogue**. Preserve those working URLs, but expose fewer of them in primary navigation and make Get Involved the clear decision page. Keep free resources visibly separate from paid magazine/merchandise and sponsorship.

## Current information architecture and evidence

| Destination | Current role/content source | Working/uncertain behavior | Recommended action |
|---|---|---|---|
| `/magazine` | `AbilityVillageMagazine.tsx`; concept cover from `/manus-storage/magazine-concept-reference_0ee1dfa6.png`; hub cards generated from shared `HUB_ARCHITECTURE`; newsletter component | Working preview and hub links. Page says planned for November 2026, but offers no purchase/subscription route. It contains 16 hub cards, which makes it partly a second hub directory. | **Retain and reorganize.** Keep publication explanation, audience, approved cover/preview, confirmed themes/status, newsletter update, and separate contributor/advertiser actions. Replace the full hub grid with a compact “Explore free resources”/related-links treatment; do not invent paid subscription or checkout. |
| `/get-involved` | `GetInvolved.tsx`; six cards: Ability Village volunteer application, `/feature-requests`, `/directory`, duplicate feature request, mailto translation, mailto partnership; merchandise promotion links `/shop` | Working internal links exist, but “Submit an Organization” points to `/directory` (a browse/search destination, not clearly a submission form). “Request a Feature” duplicates “Submit Content” to the same `/feature-requests`. No explicit sponsor or magazine advertiser choice. | **Retain as the single contribution chooser; merge/reorganize.** Choices should be Volunteer with Ability Village, hub leadership (only if available), contribute article/resource, submit organization, sponsor a hub/resource, advertise in Magazine, partnership. Keep outside volunteer listings separate. Remove duplicate feature card or make its distinction explicit. Verify submission destination before surfacing it as “Submit.” |
| `/volunteers` | `Volunteers.tsx`; static role guidance, external `volunteerOrgs`, `OrgFilterBar`, directory query links, local discovery, product collection, and private `trpc.volunteers.submitApplication` form | Working public application flow with explicit review/no automatic placement. External organizations are clearly listed, but page is titled “Volunteers Resource Hub,” also functions as a community hub and contains repeated opportunity paths (local discovery, organization filter, directory cards). Region is embedded in static labels (International, USA–DC, UK–England), not tied to shared country selection. | **Retain URL; reorganize under Community/Participation and Get Involved.** Keep the Ability Village application as a distinct section. Label external listings “Volunteer with other organizations.” Consolidate repeated discovery blocks. Review factual/statistical claims and organization links before treating them as current. |
| `/sponsors` | `Sponsors.tsx`; live `trpc.sponsorship.listInventory`, private sponsor profile, campaign/cart, secure checkout mutation, approval-first disclosure | This is a real operational marketplace when provider/auth/inventory are configured. It has exact placement groups (homepage, hubs, condition pages, guides, legal/financial, directory specialties), prices, cart, and checkout. It is not merely an enquiry page. | **Retain URL/functionality; place behind Get Involved → Sponsor a hub or resource.** Preserve approval-first review and paid-placement disclosure. Do not frame as donation or editorial endorsement. Review whether “Homepage” placement conflicts with the brief’s avoid-duplicate-homepage principle and whether inventory is populated before displaying the destination. |
| `/give` and `/give/*` | `Give.tsx`; fundraising overview and seven child paths; `trpc.fundraising.publicOverview`; `DonationPendingPanel`; campaign/monthly/fundraiser/tribute/corporate/impact/Village Wall | Much of the public journey is intentionally pending: no donation processing until a verified provider; peer-to-peer buttons alert “coming soon”; tribute form does not submit; impact/Village Wall are empty/verification-gated. `/give/build-the-village` contains a configured $100,000 goal but hides progress. | **Retain URLs for discoverability, but review/limit primary exposure.** Treat `/give` as fundraising information and clearly mark unavailable actions. Do not call pending screens “working donation” destinations. Consider one consolidated support route under Get Involved until verified provider and submit/confirmation flows exist. Preserve `/donate` redirect behavior. |
| `/shop` (component `Merchandise.tsx`) | External Polar Magic Designs product links; two shirt records with images, variants, stated prices and donation claims; free-resource CTA to `/resources` | Product links are direct external destinations and page discloses Ability Village does not collect payment/order data. Price `$17.95`, S–6XL, colors, and `$2.00` donation statements are hard-coded and must remain current/verified. `/store` redirects to `/shop`. | **Retain URL; move below free guidance and out of primary nav.** Label as “Browse merchandise”/“View shirts,” not a general resource or donation path. Keep external-store and donation disclosure. Verify price/availability and partner claims; if not current, suppress specifics rather than inventing. |
| `/contact` | `Contact.tsx`; `trpc.contact.submit`, five enquiry types (`general`, `join`, `partner`, `donate`, `media`), directory contact details, crisis text | Working form and success state, but success copy promises “within one to two business days,” contrary to brief’s no response-time promises. Query strings such as `/contact?type=media` appear in Magazine but `Contact.tsx` initializes `type` to `general` and does not read the query parameter. Thus the chosen route is not passed into the form. | **Retain as About/contact endpoint; fix route preselection and confirmation language.** Add distinct contributor, advertiser, sponsorship, partnership, and magazine enquiry types only where the backend accepts them. Remove unsupported response-time promise. Keep urgent support separate from ordinary contact. |

## Navigation audit

### Current primary/header navigation

`Header.tsx` desktop navigation contains the desired labels: `Start Here` → `/start-with-your-situation`, `Explore Our Hubs` mega-panel, `Magazine` → `/magazine`, `Get Involved` → `/get-involved`, and `About` mega-panel. Secondary controls include Search → `/directory`, Support → `/give`, Saved Resources, CountrySelector, Crisis: 988, and Contact Us → `/contact`.

This is close to the requested structure, but there are three IA issues:

1. **Support is ambiguous.** The visible Support CTA goes to `/give`, while Get Involved contains volunteer/content/organization/translation/partnership choices and the footer exposes Magazine/Contact. A visitor looking to support the site may land on a provider-pending fundraising shell instead of the contribution chooser. Keep `/give` available, but label the primary action more precisely or route the decision through Get Involved once the design is consolidated.
2. **Mobile quick paths duplicate/compete with global navigation.** `mobileQuickPaths` includes Start here, Find support, School & IEP, Benefits, Give, Crisis support, and Magazine. “Give” is a second support route separate from desktop Get Involved and can bypass clearer contribution choices. Keep only working, high-priority destinations and avoid creating another catalogue.
3. **CMS main navigation is appended after the static nav.** `cmsMainNavigation` is rendered without a visible deduplication/working-destination guard. It can reintroduce duplicate labels or dead destinations at runtime. Audit its configured public entries before exposing them.

### Footer/navigation duplication

`Footer.tsx` places `Ability Village Magazine Preview`, `About Us`, `Contact Us`, directory links, and a large set of hub/resource links inside a “Tools & Resources” column. There is no concise dedicated **Magazine** or **Get Involved** group matching the brief; commerce and sponsorship are not presented as a coherent contribution path. The footer also contains placeholder social links (`href="#"`) and a broad “100+ countries” claim. Remove placeholder links and use concise groups: Hubs, Resources & Tools, Magazine, Get Involved, About.

## Duplicate or misleading patterns

- `/magazine` repeats the entire hub directory (16 cards). The brief explicitly says the Magazine should build readership/sales while continuing free resources, not become another homepage or hub catalogue. Keep a publication preview and a compact link to hubs/resources.
- `/get-involved` has both “Submit Content” and “Request a Feature,” both `/feature-requests`; these are duplicate cards unless the backend/content distinction is real and explained.
- `/get-involved` calls `/directory` “Submit an Organization,” although the route is a directory browse/search experience. Treat as uncertain/broken until a submission form route is confirmed; otherwise use `/contact?type=join` or the actual submission endpoint.
- `/volunteers` repeats discovery through `HubLocalDiscovery`, `OrgFilterBar`, four `/directory?q=...` cards, and a final directory CTA. Consolidate rather than adding more blocks.
- `/give`, `/sponsors`, and merchandise all appear to be ways to financially support Ability Village, but they represent different states and transactions: fundraising provider pending, paid page placement marketplace, and external shirts. Use distinct plain-language labels and disclosures.
- `/donate` redirects to `/sponsors`, which is semantically misleading: a donation intent lands in a sponsorship purchase marketplace. Preserve the URL for compatibility, but review the redirect target; a future verified donation landing page would be more accurate.
- `/sponsor` redirects to `/sponsors` and is semantically appropriate. Preserve it.
- Magazine CTA `/contact?type=media` does not currently preselect Media because Contact does not parse the query string. This violates the brief’s requirement to pass the chosen enquiry type into the relevant form.

## Content sources and active-region semantics

- Magazine hub names/descriptions/order come from shared `HUB_ARCHITECTURE`, with presentation text from `HUB_MAGAZINE_VISUALS`; this is the correct shared-source pattern. Preserve it, but do not use it to reproduce the full directory on the Magazine page.
- Volunteer listings are hard-coded in `Volunteers.tsx` (`volunteerOrgs`) and mix worldwide, USA, UK, and California/DC labels. The form collects country, state/province/region, and city, but does not visibly reuse the header’s CountrySelector preference. These are not equivalent semantics: a selected country cannot be assumed to localize all static listings or guides.
- Sponsors’ inventory, pricing, and checkout are server-backed via tRPC; availability and working status therefore depend on configured provider/inventory/auth state. Only show marketplace CTAs when inventory is present and the checkout path is operational.
- Give’s overview/designations/monthly levels/Village Wall are server-backed, but provider readiness is explicitly pending in the UI. Do not expose payment language as if donations can currently be completed.
- Merchandise product records and claims are hard-coded, while purchase occurs on Polar Magic Designs. Current price, sizes, availability, shipping and donation claims require ongoing verification; otherwise use “View options” and avoid stale specifics.
- Contact submits to a server-backed tRPC mutation and has an explicit success UI. The backend type union currently supports only five categories; any new contribution category must be mapped to an accepted backend type or kept as a clear general/partner/media enquiry.
- The header displays a CountrySelector, but audited pages do not consistently consume that preference. Keep general browsing available without mandatory location entry; label U.S., UK, Canadian, and international content explicitly and disclose coverage gaps.

## No-invention gaps and uncertain assumptions

1. No confirmed paid Magazine issue, subscription, price, format, sample contents, or checkout route exists. Current page is a preview/launch-update page; retain that status.
2. No confirmed Magazine contributor submission form or advertiser intake route exists. `/contact?type=media` is the nearest working contact path, but query preselection is not implemented.
3. Hub leadership opportunities are requested by the brief but no audited public route or form was found. Do not add a card until a working destination exists.
4. `/feature-requests` is used for both content/resource contribution and feature requests; confirm whether this is intentional before labeling it “Contribute an article or resource.”
5. `/directory` does not evidence organization submission on the audited page. Do not promise submission until a working form is identified.
6. `/give` includes disabled/provider-pending flows, a non-submitting tribute form, and an unpopulated Village Wall. Keep factual status copy, but do not promote these as completed donation journeys.
7. The `/donate` → `/sponsors` redirect may be legacy compatibility rather than intended IA; its semantic mismatch should be reviewed before changing, with redirect preservation as the default.
8. Volunteer impact statistics and external organization records are static; currentness, sourcing, and regional coverage need editorial review.
9. Footer social `#` links are placeholders and should not be surfaced as working destinations.
10. Contact’s “one to two business days” confirmation is an unsupported response-time promise under the brief and should be removed or backed by an approved service standard.

## Recommended action plan

### Retain

- `/magazine`, `/get-involved`, `/volunteers`, `/sponsors`, `/give` and its child URLs, `/shop`, `/contact`.
- `/store` → `/shop`, `/sponsor` → `/sponsors`, and other existing public compatibility URLs unless a verified replacement is available.
- Magazine concept artwork and shared hub source; free-resource links and sponsorship disclosure.
- Private volunteer application, sponsor approval workflow, secure checkout integration, contact form, and explicit pending-state copy.

### Reorganize

- Make `/get-involved` the single chooser with seven or fewer direct choices: Volunteer with Ability Village; hub leadership (only if working); contribute article/resource; submit organization (only if working); sponsor hub/resource; advertise in Magazine (only if working); partnership/contact.
- Separate “Volunteer with Ability Village” from “Find volunteer opportunities with other organizations” on `/volunteers`.
- Keep `/magazine` publication-first; link to free Resources & Tools and relevant hubs without reproducing the hub catalogue.
- Put merchandise and fundraising after free guidance and distinguish external merchandise, donations, and paid sponsorship.
- Use shared region/country semantics and explicit region badges/labels where content is localized.

### Merge or redirect (subject to link verification)

- Merge duplicate Get Involved cards for “Submit Content” and “Request a Feature,” or give them genuinely distinct working destinations.
- Consolidate repeated volunteer discovery blocks into one local-support/discovery section and one external-organization section.
- Preserve `/donate` for URL compatibility but review redirect away from `/sponsors` if/when a verified donation destination exists; do not silently break the redirect.
- Keep `/store` redirect to `/shop`; use “Browse merchandise” language rather than a donation or resource-library label.

### Review before publishing/promoting

- CMS main-navigation entries and all public footer links for duplicates/dead routes.
- Magazine launch date and any future purchase/subscription claims.
- Sponsor inventory population, checkout/provider readiness, and homepage placement policy.
- Give provider readiness, tribute submission, fundraiser registration, and Village Wall status.
- Merchandise price, size/colour availability, external-store URLs, and donation claims.
- Volunteer static statistics, external organization URLs, and region coverage.
- Contact query parameter handling, accepted enquiry types, and response confirmation language.

## Routes to preserve

- `/magazine`
- `/get-involved`
- `/volunteers`
- `/sponsors`
- `/give`
- `/give/build-the-village`
- `/give/monthly`
- `/give/fundraise`
- `/give/tribute`
- `/give/corporate`
- `/give/impact`
- `/give/village-wall`
- `/shop`
- `/store` → `/shop`
- `/contact`
- `/donate` (existing compatibility redirect; review destination, do not remove without replacement)
- `/sponsor` → `/sponsors`

## Evidence reviewed

- `client/src/pages/AbilityVillageMagazine.tsx`
- `client/src/pages/GetInvolved.tsx`
- `client/src/pages/Sponsors.tsx`
- `client/src/pages/Volunteers.tsx`
- `client/src/pages/Give.tsx`
- `client/src/pages/Merchandise.tsx`
- `client/src/pages/Contact.tsx`
- `client/src/components/Header.tsx`
- `client/src/components/Footer.tsx`
- `client/src/App.tsx`
- `server/hubMagazinePreview.test.ts`
- Related route/navigation and volunteer/sponsorship tests discovered under `server/`
