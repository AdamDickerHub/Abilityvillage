# Graphic Hub Map & Production-Only Page Interest — Verification

**Release date:** October 18, 2026  
**Implementation checkpoint:** `2928407e`

## Live Explore Our Hubs verification

The public `/hubs` route now is the direct destination for **Explore Our Hubs** in the primary navigation. It presents one graphic, life-area route map instead of a grid of repeated white cards.

On the canonical production domain, the release was checked at desktop and 390px phone widths:

- the page rendered the H1 **“One village. Many ways in.”**;
- the Health & Wellbeing route-map element rendered;
- all five life areas and 16 canonical Resource Hub links were present;
- Search and life-area filtering remained available;
- no horizontal overflow occurred at either viewport;
- the Start Here alternate path remained visible; and
- the mobile main-menu entry and desktop Explore Our Hubs entry both lead to `/hubs`.

## Page Interest boundary verification

Page Interest remains limited to daily aggregate counters for Home, Explore Our Hubs, and canonical hub roots. The deployed tracker now permits recording only from `abilityvillage.com` and `www.abilityvillage.com`.

Production visual verification used a pre-seeded same-session de-duplication marker so it created **no** tracking call. Local and preview browser coverage confirms those hosts make no recording request. One request made while checking a stale pre-rollout deployment was removed before this verification completed; the aggregate table was then cleared again so the post-fix baseline contains no validation data.

The Page Interest dashboard should remain unreviewed for prioritization until genuine production counts accumulate. It is a directional aggregate planning signal only, not visitor, audience, path, conversion, or unique-visitor analytics.

## Validation

- TypeScript check passed.
- 14 focused page-interest and hub-map source/browser assertions passed.
- Local desktop and 390px graphic-map checks passed without overflow.
- Live desktop and 390px graphic-map checks passed without overflow.
- The test-only launch baseline was reset after verification.
