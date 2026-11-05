# Legal Rights & Resources — November 5, 2026

## Scope and placement

The user's six proposed pathways are implemented as a discoverable public area at `/advocates/legal-rights-resources` within the existing Rights & Advocacy hub. The main hub retains its exact established name, URL, approved `advocacy.abilityvillage.com` alias, image, canonical metadata, menus, urgent support and existing guides. No eighteenth hub, new domain, DNS record, redirect, database migration or private intake is created.

The new page links from the main advocacy hero action and an early six-topic section. It provides official/nonprofit resource cards, search, U.S. national versus North Carolina filtering, accessible anchor links, empty states, and a local-memory-only filter. It collects no legal/medical records, documents or feedback. This is an educational resource page, not a policy draft review form.

## Six pathways and verified scope

1. Disability rights and accommodations.
2. Education rights and advocacy.
3. Benefits and appeals.
4. Housing and employment rights.
5. Guardianship and supported decision-making.
6. Injury, insurance, and legal recourse.

Six independent source-review agents searched and fetched official or nonprofit sources. Evidence files are saved outside the deployed project at `/home/ubuntu/reports/legal-rights/{disability,education,benefits,housing-employment,decision-making,injury-insurance}.md`. Initial reviewed coverage is United States federal/national information plus North Carolina-specific services; no U.S. rules are presented as Canadian, British or worldwide law. Existing international guidance remains linked but is not falsely relabeled as freshly reviewed by this work.

National free/low-cost help discovery is supported by the official USAGov legal-aid page and the nonprofit NDRN P&A/CAP member directory. Direct extraction of the LSC directory encountered a site-load challenge, so no unsupported LSC service details are used; the verified USAGov page remains the public starting link and itself links to LSC and LawHelp.

Every new resource card displays jurisdiction, costs of information versus services, authorship, relevant commercial/funding disclosures, and source-checked date November 5, 2026. Agency enforcement is not described as personal legal representation. Nonprofit acceptance and eligibility are not guaranteed. Unsupported fee-free filing claims, universal deadlines, donor independence, insurer jurisdiction, and universal special-needs support are not inferred.

## Important findings included in the page

- Legal Aid of North Carolina's own services page excludes personal-injury and traffic cases; the page labels this explicitly instead of implying a free personal-injury referral.
- North Carolina Department of Insurance cannot represent the visitor, determine fault or claim value, or handle plans outside its authority.
- HealthCare.gov internal/external health-plan review is not injury compensation. External-review fees vary by review process; a blanket free review claim is avoided.
- Disability Rights NC is a nonprofit P&A organization with no-cost services but selective, capacity-limited representation. An outdated holiday/intake notice encountered in source review does not establish current availability; visitors must confirm directly.
- Supported decision-making preserves the person's control and is considered before restrictive guardianship. Disability alone does not establish incapacity. State law and individual circumstances require qualified local help.
- IDEA and Section 504/ADA have different coverage and enforcement routes; school type and eligibility matter.

## Justice Counts: held editorial decision

**Declined for the dementia page. Do not publish or relocate automatically.** The user permits only possible consideration under Injury, Insurance & Legal Recourse after vetting.

No actual Justice Counts article URL, complete text, named individual author or medical-review evidence was supplied in this message. No matching article reference was found in the inspected project source; a narrowly scoped read-only blog-status query was executed, but its tool response supplied no row data, so this audit does not claim the database contains no such article. This work does not move, publish, endorse, promote or add a backlink to the article or a private firm, and does not change dementia content.

Before any future consideration, require:

- Actual article URL/text, title, date, individual author and law-firm identity.
- Verified North Carolina legal jurisdiction, service scope and licensing information for any provider listing.
- Explicit law-firm-authored/commercial-information label, fees or consultation terms, sponsorship and referral disclosures, and conflicts.
- Relevant North Carolina legal aid, P&A and free/low-cost alternatives beside any separately approved private provider.
- Separate assessment of medical claims and documented qualified medical review where needed. Reclassification is not medical review and must not be described as such.
- Copyright/republication permission if reproducing any text or artwork; otherwise do not republish.
- An explicit final editorial publication decision after review. Potential placement does not equal approval.

The public page explains the contributor standard generically; it does not advertise an unvetted named article.

## Sources for national discovery

- USAGov: https://www.usa.gov/legal-aid — verified by page extraction November 5, 2026; explains free/low-cost help, income limits and links to local search programs.
- NDRN: https://www.ndrn.org/about/ndrn-member-agencies/ — verified by page extraction November 5, 2026; nonprofit P&A/CAP directory by state and territory, including a Native American-serving Four Corners agency.

## Validation and publication

- `pnpm check` passes; production `pnpm build` passes with the existing large-bundle warning; `git diff --check` passes.
- 499 focused assertions pass across legal-rights content/filtering/metadata, existing hub titles, share-card proxy safeguards, exact-host routing and all-hub source protections.
- All four new complete browser journeys pass: main hub versus hostname-preserving advocacy alias, each at 1280px desktop and 390px phone. They verify main-hub discovery, six pathways, disclosure cards, filtering/counts/reset/no-results, explicit accessible labels, forward Tab navigation, 16px-or-larger body text, image load, zero horizontal overflow, anchor-to-content navigation, same-host back navigation and urgent support.
- The existing child-and-spouse family-advocacy browser regression also passes.
- Desktop and phone screenshots are visually reviewed. Preview test harness repairs preserve the functional assertions: explicit filter labels fix a genuine accessibility issue, the font-size selector targets a paragraph rather than a heading, and anchor geometry waits for native scrolling to settle.
- Application checkpoint `b1968f2b` is published. All four real production browser journeys pass on the main hub and `advocacy.abilityvillage.com`, each at desktop and 390px phone, preserving exact host identity and all assertions including filtering, keyboard, disclosure cards, no intake controls, anchors, and crisis navigation.
- Trusted public HTTPS confirms both hosts' new route-specific title, description, advocacy illustration, indexable robots and central canonical `https://abilityvillage.com/advocates/legal-rights-resources`. The managed share-image redirect resolves to actual image content under normal certificate validation. The public pages sitemap includes the new canonical route.
- Production evidence is saved outside the deployed project at `/home/ubuntu/reports/legal-rights/legal-rights-production-verification.json`, `/tmp/legal-rights-production-browser.log`, and the four `legal-rights-production-{main,alias}-{1280,390}.png` screenshots. The bounded metadata/image/sitemap verifier is `/home/ubuntu/reports/legal-rights/check-public-metadata.py`.
- The requested legal-rights area is complete. Any Justice Counts article consideration remains held and requires the article itself and the separate legal/commercial/medical editorial review described above; this release is not article approval.

No held Dentistry/Firebase, Across the Miles intake, disabled scheduled-task, billing, provider data, nameserver, email or hosting settings are changed.
