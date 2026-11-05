# Seventeen approved hub subdomains — November 5, 2026

The user authorized the complete seventeen-row subdomain table and reiterated the first nine mappings during implementation. The application now maps only those exact hostnames to the existing hub root components. This extends the direct website behavior previously established for Veterans and Caregivers: no redirect/intermediate screen, the alias remains visible, and its Home link returns to `/` on the same hostname.

| Approved hostname | Existing canonical hub |
|---|---|
| parents.abilityvillage.com | /parents |
| caregivers.abilityvillage.com | /caregivers |
| neurodiversity.abilityvillage.com | /self-advocates |
| fostering.abilityvillage.com | /foster-care |
| veterans.abilityvillage.com | /veterans |
| education.abilityvillage.com | /education |
| benefits.abilityvillage.com | /funding |
| advocacy.abilityvillage.com | /advocates |
| dental.abilityvillage.com | /dentistry |
| womenshealth.abilityvillage.com | /womens-health |
| menshealth.abilityvillage.com | /mens-health |
| travel.abilityvillage.com | /medical-tourism |
| housing.abilityvillage.com | /housing |
| assistivetech.abilityvillage.com | /technology |
| volunteer.abilityvillage.com | /volunteers |
| stories.abilityvillage.com | /history |
| newcomers.abilityvillage.com | /new-roots |

Each root reuses its reviewed image, exact requested H1 and SEO title, hub masthead/footer, existing guide paths and urgent-support destination. Canonical metadata remains on the matching `https://abilityvillage.com/<hub>` URL to avoid creating duplicate index targets. Nested guides, API/auth paths, and central-site routes are not rewritten.

At the initial public check, **all seventeen CNAME records already resolved to `cname.manus.space`**. Six domains returned trusted HTTPS 200 responses (Parents, Caregivers, Neurodiversity, Fostering, Veterans, Education). The remaining eleven failed their TLS handshakes at that check; the application mapping cannot create a certificate or register a custom domain with the hosting gateway. Subsequent hosting notifications confirm that additional domains are being connected by the user, including Dental. This is a point-in-time preflight, not the final publication status.

No DNS records, nameservers, main-domain settings, email/MX records, billing settings, provider data, or held Magazine intake state were changed by this implementation. Registrar/DNS and Manus custom-domain registration are separate from application routing. Certificates are never bypassed during verification.

## Validation and publication

TypeScript, the production build, and 424 focused source/behavior checks pass. These cover all seventeen mappings, exact-host and malformed/spoofed-host protections, hub identities, title/crawler metadata, private-page indexing rules, nested guides, central-site behavior, and the unchanged homepage video.

All **34 actual browser journeys** pass: each of the seventeen approved aliases at 1280px desktop and 390px phone widths renders the correct existing hub at `/`, loads its own image, masthead/footer and title, preserves the canonical hub URL, retains the same hostname, reloads correctly, and follows an existing own-menu starting link. The browser harness proxies preview responses while retaining the real alias hostname; these are application-routing tests, not proof of public DNS or certificates. Tests block analytics writes and other mutations and never use a fabricated authenticated session.

The final live-host results are recorded after trusted-HTTPS verification of the deployed update, not assumed from these local tests.
