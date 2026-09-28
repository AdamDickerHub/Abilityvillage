# Veterans Partner with Us — Verification

## Purpose and editorial handling

The supplied partnership material was adapted into a **public, fair, review-first partnership standard** rather than publishing it as a request directed at a named organization. The page gives Veterans-serving organizations a clear explanation of what Ability Village may ask when reviewing services, costs, travel or retreat programs, relationships, methods, credentials, safety procedures, outcomes, and referral fit.

It does not promise inclusion, a listing, a supporter badge, endorsement, certification, or a particular outcome.

## Public experience

- New public route: `/veterans/partner-with-us`
- Veterans Resource Hub network section now includes a visible **Partner with us** entry point.
- Calls to action open the existing private Veterans Resource Directory submission form at `/veterans/directory/submit`.
- The page clearly states that partnership and directory submissions are not monitored for emergencies, with a direct urgent-support route.
- Crawler-visible title, description, canonical URL, Open Graph, and Twitter metadata are delivered before the client application loads.

## Review categories represented

1. Veteran access, free services, and referral fit
2. High-need access and practical barriers
3. Retreats, travel, and what “free” means
4. Organizational transparency and conflicts of interest
5. Methods, evidence, and professional scope
6. Safety, informed consent, and crisis planning
7. Outcomes and accountability

## Local validation

On September 28, 2026:

- `pnpm check` passed.
- Vitest passed: 5 files / 24 tests, including the new page, responsive browser journey, Veterans intake regression suite, Veterans Hub route check, and page-preview metadata suite.
- `git diff --check` passed.
- Local crawler metadata delivery was checked at `/veterans/partner-with-us`.
- Full-page desktop views covered the new page and the Veterans Resource Hub entry point.
- A 390 × 844 mobile full-page view was reviewed. The page stacks content without horizontal overflow; the dedicated browser test confirms `#root` remains within the viewport.

## Production verification

Pending the checkpoint-triggered production deployment. The final production check will confirm the public route, home-hub entry point, canonical metadata, review standards, private intake link, and responsive layout on `abilityvillage.com`.

## Production verification

On September 28, 2026, the public custom-domain release was verified with Chromium after edge propagation.

- `/veterans/partner-with-us` delivered the public partnership page, its review standards, the private Veterans-resource intake link, and the urgent-support boundary.
- The Veterans Resource Hub's Resource Network section exposed the new **Partner with us** entry point to `/veterans/partner-with-us`.
- The server-delivered page included the specific title, review-first description, and canonical URL before client JavaScript loaded.
- At 390 × 844, the public partnership page loaded without horizontal overflow.

The first four checks saw the previous cached version; the fifth check passed all expected live markers. The release is complete.
