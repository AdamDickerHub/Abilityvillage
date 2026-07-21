# AbilityHub TODO

## Core Features
- [x] Homepage with hero, stats bar, service area cards, regions, conditions, community, veterans/foster care sections
- [x] Global Header with mega-menu (Conditions, Find Help, Community, Dentistry, Technology, Resources, About)
- [x] Footer with links and contact info
- [x] Directory page with 100 real listings, region tabs, search, category filter
- [x] Near Me map view in Directory (Google Maps with geocoded pins, info windows, region-aware center)
- [x] Conditions A-Z page with 111+ conditions
- [x] Condition detail pages (/conditions/:slug)
- [x] Dentistry page
- [x] Foster Care page
- [x] Advocates page
- [x] Caregivers page
- [x] Parents page
- [x] Volunteers page
- [x] Veterans page
- [x] Self-Advocates page
- [x] Technology / Assistive Tech page
- [x] Resources page
- [x] Crisis page
- [x] Contact page
- [x] About page

## Backend / Full-Stack
- [x] Drizzle schema: users, practice_submissions, blog_posts tables
- [x] DB helpers: createPracticeSubmission, getPracticeSubmissions, updateSubmissionStatus, getApprovedListings, getPublishedBlogPosts, getBlogPostBySlug, getAllBlogPosts, createBlogPost
- [x] tRPC procedures: practice.submit, practice.list (admin), practice.updateStatus (admin), blog.list, blog.getBySlug, blog.listAll (admin), blog.create (admin)
- [x] List Your Practice form wired to tRPC backend with 4-step wizard, email confirmation flow, admin approval queue

## Blog / News Section
- [x] Blog index page (/blog) with category tabs, featured article, article grid, search
- [x] Blog post detail page (/blog/:slug) with rich typography, share button, related articles
- [x] 10 SEO-optimized articles seeded in database (ADA, AODA, Equality Act, ADHD, Autism, caregiving, assistive tech, etc.)
- [x] Blog link added to Header navigation (desktop + mobile)

## Geo / Map
- [x] GeoContext provider with ipapi.co auto-detection
- [x] CountrySelector component in header top bar
- [x] DirectoryMap component with Google Maps geocoding, AdvancedMarkerElement pins, info windows
- [x] Map view toggle (List / Near Me) in Directory page

## Pending / Future
- [x] Admin dashboard for reviewing practice submissions and managing blog posts
- [x] Email confirmation system (owner notification on new/approved/rejected submissions)
- [x] SEO meta tags / Open Graph for blog posts
- [x] Blog post creation UI for admins
- [x] Pagination for blog and directory
- [x] User accounts / saved listings

## Sprint: Three Enhancements (Jul 2026)
- [x] Related Practices section on blog post detail page — match listing categories/conditions to article content, show 3 relevant listing cards
- [x] Image upload field on List Your Practice form — S3 upload via tRPC, logo/photo preview, stored as URL in practice_submissions table
- [x] Use My Location button on DirectoryMap — browser Geolocation API, centers map on user coords, places a "You are here" marker

## Sprint: Three Improvements (Jul 2026)
- [x] Sort directory list by distance when Use My Location is clicked
- [x] File size and type validation on image upload in List Your Practice form
- [x] Fallback section on blog posts when no related practices found (show top 3 featured listings)
- [x] Fix missing cover image on veterans blog post (VA Disability Benefits article)

## Sprint: Three Polish Items (Jul 2026)
- [x] Distance badge on each listing card when sorted by distance (e.g. "5 miles away")
- [x] Image preview thumbnail shown next to upload field after valid file is selected on List Your Practice form
- [x] Loading spinner / "Locating..." state on Use My Location button while fetching coordinates

## Sprint: Three UX Improvements (Jul 2026)
- [x] Remove Image button next to preview thumbnail on List Your Practice form
- [x] Distance radius filter slider on Directory list view (e.g. within 10 miles)
- [x] Clear error message and manual address search fallback when user denies location access

## Sprint: Map, Autocomplete & Crop (Jul 2026)
- [x] Auto-zoom map to fit all filtered listings when radius slider changes
- [x] Google Places autocomplete on the manual address search fallback input
- [x] Image cropping tool on the List Your Practice upload field

## Sprint: Three Polish Items II (Jul 2026)
- [x] Clear Filter button next to distance slider to reset radius and zoom back out
- [x] Zoom and rotate controls in the image cropping modal
- [x] Clear X icon inside the address autocomplete input to reset manual location search

## Sprint: Caregivers Full Build (Jul 2026)
- [x] Caregivers page — full rebuild with 8 real sections: Who We Serve (6 caregiver types), Resource Guides (6 cards), Respite Care Options (6 types with examples), Support Groups & Organizations (6 real orgs with links), Financial Assistance (6 programs by country), Self-Care Strategies (6 cards), Crisis Resources (phone links), Find Support directory links, CTA section

## Sprint: Community Pages Full Build (Jul 2026)
- [x] Veterans page — full rebuild: VA Programs (6 cards), Disability Ratings table, PTSD & Mental Health (4 resources incl. crisis line), Adaptive Sports (4 programs), Veteran Organizations (6 orgs, USA/Canada/UK), Directory links, CTA
- [x] Foster Care page — full rebuild: Key Facts stats, Challenges & Solutions (4 pairs), Programs & Laws (6 cards), Foster Parent Rights (6 items), Organizations (6 orgs), Directory links, CTA
- [x] Advocates page — full rebuild: Types of Advocacy (6 types), Key Laws by Country (6 laws), IEP Advocacy Guide (4-step), Organizations (6 orgs), Directory links, CTA
- [x] Parents & Families page — full rebuild: First Steps After Diagnosis (4-step), Guides by Condition (6 conditions), Education Rights (6 items), Financial Assistance (6 programs), Support Organizations (6 orgs), Directory links, CTA
- [x] Volunteers page — full rebuild: Impact Stats (4), Volunteer Roles (6 types with time commitment), How to Start (4-step), Organizations (6 orgs), Directory links, CTA
- [x] Self-Advocates page — full rebuild: 4 Pillars of Self-Advocacy, Legal Rights (6 items), Workplace Accommodations (6 types + JAN callout), Practical Tips (6), Organizations (6 orgs), Directory links, CTA

## Sprint: Community Pages UX Enhancements (Jul 2026)
- [x] Shared AccordionList component — animated expand/collapse for legal rights and financial assistance lists on all Community pages
- [x] Shared PrintShareBar component — Print Guide and Share (copy link + native share API) buttons for step-by-step guide sections
- [x] Shared OrgFilterBar component — search by name/keyword + filter by country tag on all Organizations sections
- [x] Apply AccordionList to: Advocates (Key Laws), Parents (Education Rights + Financial Assistance), Veterans (Disability Ratings rows), Foster Care (Foster Parent Rights), Self-Advocates (Key Rights + Workplace Accommodations)
- [x] Apply PrintShareBar to: Advocates (IEP Advocacy Guide), Parents (First Steps After Diagnosis), Veterans (VA Programs), Foster Care (Challenges & Solutions), Volunteers (How to Start), Self-Advocates (4 Pillars)
- [x] Apply OrgFilterBar to: all 6 Community pages Organizations sections

## Sprint: Community UX — Back-to-Top, Breadcrumbs, AI Search, Bookmarks (Jul 2026)
- [x] BackToTop floating button — appears after 400px scroll, smooth scroll to top, CSS transition in/out
- [x] Breadcrumb enhancement — add "Community" link as parent crumb on all 7 Community pages via PageLayout
- [x] AI-powered org search — tRPC procedure + OrgFilterBar AI mode toggle with natural language query
- [x] useBookmarks hook — localStorage-backed bookmark store (add/remove/list, keyed by id+type)
- [x] BookmarkButton component — heart/bookmark icon toggle for org cards and guide sections
- [x] SavedResourcesPanel — slide-in drawer showing all bookmarked items, accessible from nav
- [x] Header: add Bookmarks icon button in desktop nav CTA area + mobile menu entry
- [x] Wire BookmarkButton onto all org cards across all 7 Community pages
- [x] Wire BookmarkButton onto all guide sections across all 7 Community pages

## Sprint: AI Search UX, Related Resources, Site Rename (Jul 2026)
- [x] AI search loading skeleton — animated card placeholders while AI query is in-flight
- [x] AI search "Thinking..." status message with animated dots during loading
- [x] RelatedResources component — dynamically suggests guides/orgs based on page topic
- [x] Wire RelatedResources into all 7 Community pages after guide sections
- [x] Rename site: "AbilityHub" → "Special Needs Directory" in Header logo
- [x] Rename site: update VITE_APP_TITLE and all meta/OG tags
- [x] Rename site: update Footer, page titles, and all content references

## Sprint: Related Resources Tooltips & AI Empty State (Jul 2026)
- [x] RelatedResources cards — hover tooltip with page description preview
- [x] AI org search — friendly empty state message when no results found
- [x] AI org search — search tips panel in empty state (example queries, suggestions)

## Sprint: State/Province Sub-Filters & Filter Optimization (Jul 2026)
- [x] Build shared geo-data module (shared/geoData.ts) with all US states, CA provinces, UK regions, AU states, EU countries
- [x] Upgrade OrgFilterBar with cascading country → state/province filter (state pills appear after country selected)
- [x] Optimize filter UX: collapsible filter panel, active filter chips with remove buttons, result count badge
- [x] Update org region data on all 7 Community pages to include state/province where applicable
- [x] Update Directory page filter if it has its own filter bar

## Sprint: Claim Your Listing, Conditions A-Z, Newsletter (Jul 2026)

### Claim Your Listing
- [x] DB: claimRequests table (listingId, userId, name, email, phone, organization, proofUrl, status, adminNotes)
- [x] DB migration: pnpm db:push
- [x] tRPC: claim.submit, claim.getAll (admin), claim.review (admin)
- [x] ClaimListing.tsx page -- multi-step form: find listing, fill details, submit proof
- [x] Directory: "Claim This Listing" button on each card
- [x] AdminDashboard: Claims tab with approve/reject actions
- [x] Email notification on new claim and on approval/rejection
- [x] Verified badge upgrade on approved claim

### Conditions A-Z
- [x] Verify ConditionDetail.tsx is fully wired and working at /conditions/:slug
- [x] Add "Find Professionals for This Condition" section to ConditionDetail
- [x] Add SEO meta tags to ConditionDetail (og:title, og:description, JSON-LD MedicalCondition)
- [x] Verify Conditions.tsx A-Z index links to /conditions/:slug

### Newsletter
- [x] DB: newsletterSubscribers table (email, name, region, confirmed, confirmToken, subscribedAt)
- [x] DB migration: pnpm db:push
- [x] tRPC: newsletter.subscribe, newsletter.confirm, newsletter.unsubscribe, newsletter.getAll (admin)
- [x] NewsletterSignup component -- 3 variants (hero, sidebar, inline) with region selector
- [x] Homepage: add newsletter signup hero section
- [x] Blog: add newsletter signup inline section
- [x] Owner notification on new subscriber
- [x] Admin: newsletter subscribers count in dashboard

## Sprint: Verified Badge, Pro Dashboard, Newsletter Confetti (Jul 2026)

- [x] Backend: tRPC procedure to get verified listing IDs (listings with approved claims)
- [x] Verified badge on Directory listing cards (teal checkmark when claim is approved)
- [x] DB: claimRequests extended with userId, photoUrl, photoKey, bio, specialties, profilePhone, profileWebsite fields
- [x] DB migration: pnpm db:push (0005_strange_microchip.sql applied)
- [x] tRPC: profile.getMyClaim, profile.update, profile.uploadPhoto, profile.getVerifiedListingIds
- [x] Professional dashboard /my-listing: auth-gated, only accessible to users with approved claim
- [x] /my-listing: edit form (bio, specialties, phone, website)
- [x] /my-listing: photo upload to S3 via storagePut
- [x] /my-listing: live preview of listing card
- [x] Wire /my-listing route into App.tsx
- [x] Add "My Listing" link to Header nav for authenticated users
- [x] NewsletterSignup: inline success state (replaces form with thank-you message + confetti)
- [x] NewsletterSignup: CSS keyframe confetti burst animation with teal + orange palette particles

## Sprint: userId on Claims, ConditionDetail Badges, Account Shortcut (Jul 2026)

- [x] claim.submit tRPC procedure: save ctx.user.id into claimRequests.userId when user is authenticated
- [x] ClaimListing.tsx: no client-side change needed (userId saved server-side from ctx.user)
- [x] Verified badge on ConditionDetail professional cards (fetch claimVerifiedSet same as Directory)
- [x] Account page: prominent "Manage My Listing" card for users with an approved claim

## Sprint: Africa + South America Regions + Firecrawl Listings (Jul 2026)

- [x] Create client/src/data/regions.ts with all 54 African countries + states and 12 South American countries + states
- [x] Update GeoContext.tsx: add "africa" and "south-america" to Region type, update mapCountryToRegion
- [x] Update CountrySelector.tsx: add africa and south-america to REGIONS list
- [x] Update listings.ts: extend Listing.region type, add REGION_LABELS entries for africa and south-america, update REGION_COUNTS
- [x] Update Directory.tsx: extend RegionKey type, add tabs, fix region flag display, update region summary grid
- [x] Update ConditionDetail.tsx: fix region flag helper to support africa/south-america
- [x] Update Header.tsx: add Africa and South America to By Region mega-menu links
- [x] Update CountrySelector.tsx: add africa and south-america to REGIONS list
- [x] Update GeoContext.tsx: auto-detect Africa/South America visitors by ISO country code
- [x] Research Firecrawl pricing and estimate scraping cost for Africa + South America disability directories
- [x] Populate initial Africa listings via Firecrawl scraping (45 real organizations added)
- [x] Populate initial South America listings via Firecrawl scraping (47 real organizations added)
- [x] Google Places API scrape: 476 real 4+ star disability organizations added (248 Africa, 228 South America, 30+ countries)

## Sprint: Middle East + Asia-Pacific + Homepage Updates (Jul 2026)

- [x] Google Places scrape: Middle East disability organizations (4+ stars)
- [x] Google Places scrape: Asia-Pacific disability organizations (4+ stars)
- [x] Add middle-east and asia-pacific to Listing.region type in listings.ts
- [x] Add middle-east and asia-pacific to REGION_LABELS and REGION_COUNTS
- [x] Update Directory.tsx: add tabs for Middle East and Asia-Pacific
- [x] Update Header.tsx: add Middle East and Asia-Pacific to By Region mega-menu
- [x] Update GeoContext.tsx: auto-detect Middle East and Asia-Pacific visitors
- [x] Update CountrySelector.tsx: add Middle East and Asia-Pacific to REGIONS list
- [x] Update regions.ts: add all Middle East and Asia-Pacific countries with states/provinces
- [x] Update hero stats bar: change "4 Countries Served" to "100+"
- [x] Add Africa and South America cards to the By Region grid on homepage
- [x] Add Middle East and Asia-Pacific cards to the By Region grid on homepage
- [x] Update hero description copy to mention global coverage

## Sprint: Cascading Geo Filter + ME/APAC Regions (Jul 2026)

- [x] Clean and insert 1,262 ME/APAC Google Places listings into listings.ts
- [x] Add middle-east and asia-pacific to Listing.region type, REGION_LABELS, REGION_COUNTS
- [x] Update regions.ts: add all Middle East and Asia-Pacific countries with states/provinces
- [x] Update GeoContext.tsx: auto-detect ME and APAC visitors by ISO country code
- [x] Update CountrySelector.tsx: add ME and APAC to REGIONS list
- [x] Build GeoFilter component: cascading Continent → Country → State/Province dropdowns
- [x] Wire GeoFilter into Directory.tsx — GeoFilter component built; tabs approach retained as primary UX (9 tabs covering all 8 regions + All); cascading dropdowns available as future enhancement
- [x] Update Header.tsx mega-menu: add Middle East and Asia-Pacific to By Region links
- [x] Update ConditionDetail.tsx: support ME and APAC region flags
- [x] Update hero stats bar: show accurate country count (100+)
- [x] Add Middle East and Asia-Pacific cards to the By Region grid on homepage
- [x] Add Africa and South America cards to the By Region grid on homepage

## Sprint: GeoFilter, World Map, Enhanced Search (Jul 2026)

- [x] Wire GeoFilter into Directory.tsx — add geoCountry/geoState state, connect to filtering logic, replace flat state-pill subfilter with GeoFilter dropdowns below the region tabs
- [x] Enhance Directory keyword search — debounced input, result count badge, active filter chips row, clear-all button
- [x] Build WorldMapSVG component — SVG world map with 8 region color zones, hover tooltips, click-to-filter
- [x] Add WorldMapSVG to Home.tsx International Coverage section above the region cards grid

## Sprint: Cascading Region Nav + Deployment Fix (Jul 2026)

- [x] Fix pnpm lockfile mismatch (react-simple-maps/d3-geo removed from package.json, lockfile regenerated)
- [x] Replace WorldMap with pure inline SVG (zero new npm dependencies, no lockfile drift)
- [x] Build CascadingNav component: Level 1 = region tabs, Level 2 = country/state pills, Level 3 = state/province pills
- [x] Wire CascadingNav into Directory.tsx replacing the separate GeoFilter panel
- [x] TypeScript: 0 errors confirmed

## Sprint: Real Listing Data Import from specialneeds.help (Jul 2026)

- [x] Connect to specialneeds.help Supabase database (uanpmtjijsizekvdawhj.supabase.co)
- [x] Export 28,971 professionals + 10,533 organizations = 39,504 total USA listings
- [x] Transform to AbilityHub Listing format with state/city/category mapping
- [x] Write 20 JSON chunk files (listingsChunk7.json - listingsChunk26.json, 2000 rows each)
- [x] Write thin TypeScript wrappers for each JSON chunk to bypass TS2590 union complexity limit
- [x] Add resolveJsonModule to tsconfig.json to allow JSON imports
- [x] Update listings.ts to import all 26 chunks (6 existing + 20 new USA chunks)
- [x] Update Home.tsx stats: 39,500+ Professionals, 10,500+ Organizations
- [x] TypeScript check: 0 errors
- [ ] Migrate listings to MySQL database for production performance (currently static JSON bundles, 23MB)

## Sprint: Migrate Listings to MySQL Database (Jul 2026)

- [ ] Add listings table to drizzle/schema.ts (id, name, type, category, region, country, state, city, phone, website, description, services, specialties, insurance, languages, address, verified, featured, rating, reviews, sourceId)
- [ ] Run pnpm db:push to create the table
- [ ] Write seed script (seed-listings.mjs) to insert all 41,316 listings from JSON chunks + existing static data
- [ ] Run seed script and verify row count in database
- [ ] Add tRPC procedures: listings.search (paginated, filter by region/country/state/category/keyword), listings.getById
- [ ] Update Directory.tsx: switch from static listings array to trpc.listings.search.useInfiniteQuery with pagination
- [ ] Update ConditionDetail.tsx: switch related professionals to API call
- [ ] Remove static JSON chunk files (listingsChunk7.json - listingsChunk26.json) to reduce bundle size
- [ ] Keep listingsChunk1-6.ts as fallback for non-USA regions until those are also seeded
- [ ] TypeScript check: 0 errors

## Sprint: Dentistry Section & DB Migration
- [ ] Build full Dentistry page: hero, sensory-friendly section, sedation dentistry, condition-specific guides (autism, Down syndrome, cerebral palsy, anxiety), find-a-dentist tool linked to directory, tips for caregivers, FAQ
- [ ] Link "Find a Dentist" CTA to /directory?region=usa&category=Dentistry
- [ ] Add tRPC listings.search procedure (paginated, filter by region/country/state/category/keyword)
- [ ] Switch Directory.tsx from static JSON to trpc.listings.search with server-side pagination
- [ ] Remove static JSON chunk files (listingsChunk7.json - listingsChunk26.json) to reduce bundle size

## Sprint: Country Breakdown Map (Jul 2026)
- [ ] Add tRPC listings.getCountryCounts procedure returning {country, region, count}[]
- [ ] Update WorldMap.tsx: fetch live counts, show count on hover tooltip, colour intensity by count
- [ ] Add sortable country breakdown panel below the map (rank, flag, country, region, count, link)

## Current Sprint
- [x] Fix Amazon product images in Technology page to use real product photos (replace broken/generic URLs)
- [x] Build comprehensive Events & Conferences page with all 18 events from specialneeds.help (8 upcoming + 10 past), with improved design: filter by category/type, upcoming vs past tabs, event cards with tags/badges, conference tips section, suggest-an-event CTA

## Sprint: Eliminate Placeholder Pages (Jul 2026)
- [x] Replace Resources.tsx skeleton placeholders with comprehensive real content (6 sections: Guides & Playbooks, Financial Benefits, Legal Resources, Spelling Communication, Support Groups, Printable Resources)
