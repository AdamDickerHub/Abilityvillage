# Ability Village Magazine & Hub Directory — Approved Implementation

**Status:** The Magazine preview and hub-specific badges are approved for public display. The Magazine remains an editorial preview rather than a checkout or subscription storefront.

## Hub badge placement

All existing hubs, root paths, and underlying content remain intact. The approved badge artwork has been removed from the Magazine gallery and is displayed only in the matching Resource Hub’s practical-pathway area.

| Badge artwork | Matching Resource Hub | Public route |
| --- | --- | --- |
| Adult Life & Independence | Self-Advocates Resource Hub | `/self-advocates` |
| Veterans & Transitions | Veterans Resource Hub | `/veterans` |
| Learning & Family Advocacy | Education Resource Hub | `/education` |
| Emotional Regulation | Education Resource Hub | `/education` |
| Dentistry | Dentistry Resource Hub | `/dentistry` |
| Women’s Health, Postpartum & NICU | Women’s Health Resource Hub | `/womens-health` |
| Nutrition & Health | Men’s Health Resource Hub | `/mens-health` |
| Housing | Housing Resource Hub | `/housing` |

Small navigation controls continue to use compact readable hub marks rather than full artwork badges.

## Magazine page

- The supplied Ability Village Magazine cover is displayed in the `/magazine` hero.
- The Magazine preview links readers to all 16 existing Resource Hubs.
- The Magazine page no longer includes a badge gallery, review-only wording, or the prior review disclaimer.
- The preview still does not present checkout, pricing, subscription, contributor, or fulfillment claims that have not been configured.

## Production verification

Verified on **October 18, 2026** after deployment propagation:

- The live Magazine route displays the approved cover, November 2026 heading, and all existing Hub links.
- The live Hub directory exposes all 16 entries, life-area filters, and search. A production `housing` search returned **3 of 16** hubs, preserving expected housing-related results.
- At a 390px phone viewport, the Magazine, Hub directory, and representative Dentistry/Education badge placements remained free of horizontal overflow.
- All eight approved badge assets load from managed storage at their full source dimensions on their matching hub pages.

## Future launch decisions

Magazine publication, contributor workflow, editorial charter, and any future commerce details can be added in a later phase once their requirements are confirmed.
