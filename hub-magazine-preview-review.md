# Ability Village Magazine & Hub Directory — Staged Review

**Status:** Reviewable preview built; not a live magazine store.

The public preview at `/magazine` uses the supplied supporter-art concepts as **review-required artwork**. It does not introduce checkout, pricing, subscriptions, named contributors, confirmed interviews, or a confirmed issue lineup. The planned launch message is **November 2026**.

## Canonical hub reconciliation

All existing hubs, root paths, and underlying content remain intact. Magazine-facing labels are presentation language only; they do not rename, merge, or replace canonical Ability Village Resource Hubs.

| Existing Resource Hub | Public route retained | Magazine-facing presentation | Artwork treatment |
| --- | --- | --- | --- |
| Parents Resource Hub | `/parents` | Parents & Families | Simplified treatment; artwork needed |
| Caregivers Resource Hub | `/caregivers` | Caregivers | Simplified treatment; artwork needed |
| Self-Advocates Resource Hub | `/self-advocates` | Self Advocacy & Adult Neurodiversity | Submitted Adult Life & Independence concept — review required |
| Foster Care Resource Hub | `/foster-care` | Foster & Adoptive Families | Simplified treatment; artwork needed |
| Veterans Resource Hub | `/veterans` | Veterans & Military Families | Submitted Veterans & Transitions concept — review required |
| Education Resource Hub | `/education` | Education & School Support | Submitted Learning & Family Advocacy concept — review required |
| Funding & Grants Resource Hub | `/funding` | Funding & Benefits | Simplified treatment; artwork needed |
| Advocates & Legal Resource Hub | `/advocates` | Rights & Advocacy | Simplified treatment; artwork needed |
| Dentistry Resource Hub | `/dentistry` | Accessible Dental Care | Submitted Dentistry concept — review required |
| Women’s Health Resource Hub | `/womens-health` | Women’s Health & Maternal Support | Submitted Women’s Health/Postpartum/NICU concept — review required |
| Men’s Health Resource Hub | `/mens-health` | Men’s Health | Simplified treatment; artwork needed |
| Medical Tourism Resource Hub | `/medical-tourism` | Care Travel Planning | Simplified treatment; artwork needed |
| Housing Resource Hub | `/housing` | Housing & Independent Living | Submitted Housing concept — review required |
| Assistive Technology Resource Hub | `/technology` | Assistive Technology & Communication | Simplified treatment; artwork needed |
| Volunteers Resource Hub | `/volunteers` | Volunteering & Contributing | Simplified treatment; artwork needed |
| History Resource Hub | `/history` | Accessible History & Storytelling | Simplified treatment; artwork needed |

## Proposed editorial collections

- **Emotional Regulation & Education** cross-links the existing Education, Parents, and Caregivers hubs. It is not a new clinical service or a new Resource Hub.
- **Nutrition & Health** cross-links existing Women’s Health, Men’s Health, Dentistry, and Caregivers content. It is not a new Nutrition Hub or a medical-service claim.

## Review boundaries

1. The submitted *Proud Supporter Of* and badge-style concepts are **not** displayed as official hub marks, certifications, professional qualifications, or endorsements. Compact icons are used for navigation instead.
2. Any later badge placement in a hub introduction or magazine feature needs approval of wording, ownership, accessibility, and supporter relationship disclosure.
3. No contributor, leader, expert, interview subject, testimonial, credential, pricing, issue schedule, subscription term, checkout, or fulfillment promise has been invented.
4. Health, benefits, legal, crisis, and care-travel boundaries remain unchanged. Linking existing content through a magazine feature does not turn it into individualized advice.

## Implemented public paths

- `/magazine` — reviewable November 2026 Magazine preview, artwork review gallery, hub directory, proposed collections, and newsletter updates.
- `/hubs` — searchable and life-area-filterable hub directory for all 16 retained Resource Hubs.
- Header navigation — **Explore Our Hubs**, **Magazine**, **Get Involved**, and **About**, with directory and resource discovery retained inside the hub menu.

## Production verification

Verified on **October 18, 2026** after deployment propagation:

- The live Magazine route displays its November 2026 preview heading, non-commercial review notice, full Hub directory, and existing-hub links.
- The live Hub directory exposes all 16 entries, the new life-area filters, and search. A production `housing` search returned **3 of 16** hubs, preserving the expected housing-related results.
- At a 390px phone viewport, both the live Magazine and Hub directory pages remained free of horizontal overflow.
- All eight supplied concept-art assets (six hub-aligned items and two proposed collection items) loaded from managed storage at their full source dimensions.
- The live Magazine preview exposed no checkout, add-to-cart, or pre-order control.

## Decisions needed before an actual launch

- Approve or revise each supporter-art treatment and the naming conventions.
- Confirm the editorial charter, review/corrections process, and relationships/disclosures.
- Confirm any contributors and required releases or consent.
- Determine whether a magazine will have paid access, and only then define product, pricing, subscription, fulfillment, privacy, and refund terms.
