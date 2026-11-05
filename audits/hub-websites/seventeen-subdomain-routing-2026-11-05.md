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

Release checkpoint: `a07c3177`. The public gateway initially still served the preceding release while deployment completed. The initial verifier also used obsolete per-hub masthead/footer test IDs; this was corrected to the actual shared IDs plus exact `data-hub-website` identity. The manifest supplies all seventeen current `seoTitle` values, matching `shared/hubTitles.ts`; no title-source repair was needed. Neither old-release responses nor an outdated test selector are treated as DNS/certificate evidence.

## Public verification — completed November 5, 18:11 UTC

Eight exact hostnames are **live and correct**: `parents.abilityvillage.com`, `caregivers.abilityvillage.com`, `neurodiversity.abilityvillage.com`, `fostering.abilityvillage.com`, `veterans.abilityvillage.com`, `education.abilityvillage.com`, `advocacy.abilityvillage.com`, and `dental.abilityvillage.com`.

All **16 public desktop/390px journeys** for those eight pass with default trusted HTTPS and no preview proxy. Checks confirm HTTP 200, the retained alias at `/`, one correct H1, the exact SEO title, the matching main-site canonical URL, the correct loaded managed image, own masthead/footer identity, same-host Home at `/`, the approved urgent-support link, no interstitial, no horizontal root overflow, and a working same-host Start Here navigation/real content fragment. Analytics and API mutations are suppressed; no authenticated user or submission is created.

Nine exact hostnames remain **unavailable over trusted HTTPS**: `benefits.abilityvillage.com`, `womenshealth.abilityvillage.com`, `menshealth.abilityvillage.com`, `travel.abilityvillage.com`, `housing.abilityvillage.com`, `assistivetech.abilityvillage.com`, `volunteer.abilityvillage.com`, `stories.abilityvillage.com`, and `newcomers.abilityvillage.com`. Each returned `ERR_SSL_VERSION_OR_CIPHER_MISMATCH` in all three bounded attempts. These failures occur before the application can render and are not hub-route failures. The CNAME preflight already confirms Manus targets, but these nine are absent from the latest hosting-domain notification. They must be connected/registered in this Ability Village project's custom-domain settings, then receive HTTPS certificates. DNS CNAME resolution alone is not completion; they must be rechecked after connection.

Full evidence is saved outside the deployed project in `/home/ubuntu/reports/hub-websites/approved-subdomains-production.json`, with the run log at `/tmp/approved-subdomains-production.log`. The corrected reusable checker is `/home/ubuntu/reports/hub-websites/verify-approved-subdomains.mjs`. Application implementation, release, verification of all currently available aliases, and blocker reporting are complete. Public activation of the nine held names is not claimed. No main/www domain, registrar DNS, nameserver, MX/email, billing, Firebase, provider records or held Across the Miles workflow changes were made.

Official domain guidance reviewed for the next step: Manus supports connecting owned domains or subdomains, and its support guidance recognizes this exact HTTPS error as a certificate-provisioning problem. The support article's advice for reconnecting `www` does not authorize touching this site's main/www domains; only the nine approved aliases are in scope.

## References

[1]: https://manus.im/docs/website-builder/custom-domains "Manus custom domain and subdomain connections"
[2]: https://help.manus.im/en/articles/11711203-how-can-i-connect-manage-the-website-created-by-manus-to-my-custom-domain "Manus custom-domain connection and HTTPS troubleshooting"
