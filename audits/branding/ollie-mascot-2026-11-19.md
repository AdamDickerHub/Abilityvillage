# Ollie the Otter — Ability Village mascot

## User-authorized scope

On November 19 the user appointed their supplied red-scarf Ollie the Otter artwork as Ability Village’s mascot, asked for subtle tooltip/other integration without excessive repetition, and supplied a separate toothbrush version for the Dental Hub.

## Implementation

The existing homepage hero, video/poster, menu logo, main emblem, hub badges and navigation remain unchanged. A modest static introduction appears after homepage starting choices and after the About mission; it includes an optional native “A tip from Ollie” disclosure that is closed initially and works with keyboard/touch. Ollie does not appear as an automatic pop-up, chatbot, professional, therapeutic adviser or accessibility/help-control replacement.

Both shared public footers include one small non-floating mascot link using their existing central About destination convention. The About section has a scoped fragment-focus handler; it does not interrupt an active input, button or summary.

The Dental Hub’s existing visit-planning section includes a compact optional “A dental-visit tip from Ollie” disclosure using the supplied toothbrush artwork. Its original short preparation text prompts visitors to ask about accommodations and confirm availability, costs and insurance directly with the practice. Listings, filters, approved workbook collection, badges, petition and Firebase gates are untouched.

## Assets and preservation

Both supplied PNG originals are retained outside the web project at `/home/ubuntu/webdev-static-assets/ollie-mascot-2026-11-19/`. The full general mascot is losslessly re-encoded at1199×1312 with unchanged visible pixels and alpha. The compact general and dental images preserve their full content and transparency at320×350 and320×384. No AI redraw, crop, new pose or invented artwork is used.

Managed website paths:

- `/manus-storage/ollie-the-otter_43ab5e1d.webp`
- `/manus-storage/ollie-the-otter-compact_54ec1aa1.webp`
- `/manus-storage/ollie-the-otter-dental_fcc77e20.webp`

Original sources: `/home/ubuntu/upload/pasted_file_n4dY4L_image.png` and `/home/ubuntu/upload/pasted_file_zU6ogz_image.png`.

## Validation gate

Implementation and pre-release acceptance pass:497 focused source/render/retained route/badge/footer tests, TypeScript, final build and diff checks. All14 preview browser cases pass together:6 Ollie home-to-About/Veterans-to-central/dental desktop1280/phone390 cases plus8 retained compact-footer320/390/768/1280 cases. Actual intro/dental/footer visuals reviewed. The initial extra footer row exceeded the existing320px height limit; Ollie is now a tiny40px full-body image beside the existing footer logo with a short visible label and full accessible name. Original logo URL/alt/link and directory/policy navigation remain intact; the source test permits only this explicit row layout and indentation difference. Preservation uses immutable pre-mascot revision77f88329d5e8ff76c2fdb0e5372716a5a38995c7. Checkpoint and trusted live verification remain pending. No DB/API write, new tracking/storage, DNS, billing, private editorial/service activation or held-material publication is authorized.

## Public first version and subsequent prominence revision

First checkpoint1a4b4591 published as `assets/index-prTgRvvK.js`. All5 trusted central/alias cards, all3 exact artwork files, all6 real live Ollie journeys, and both real320px main/Veterans compact-footer cases passed. This was not delivered as final because the user then requested larger footer Ollie and more prominent Dental Hub artwork, specifically inside its hero.

Current revision increases the footer image from40px to110px, with a128px link and full accessible name; reduces only redundant main-footer row padding to keep the existing narrow-phone height budget. The Dental Hub uses the supplied toothbrush Ollie prominently inside its existing hero at360px desktop/240px mobile, retaining registered title, badge, actions and canonical metadata. The optional dental-tip illustration is112px. Other heroes keep their original photos/captions by default. The higher-resolution800×960 lossless transparent hero artwork is `/manus-storage/ollie-the-otter-dental-hero_22646c43.webp`. New validation, checkpoint and trusted publication checks remain required.

### Revised pre-release acceptance

All499 focused source/render/metadata/route/footer/badge cases pass; TypeScript, final production build and clean diff pass. All20 preview browser cases pass together:6 new prominence main/Veterans/Dental central/exact Dental alias cases,6 retained original Ollie Home/About/alias/tip journeys, and8 compact-footer320/390/768/1280 cases. The larger110px footer initially exceeded the narrow-phone footer budget by11px; reducing only redundant main-footer row padding kept the original threshold intact. Full desktop/phone hero and larger-footer visuals reviewed. Candidate entry is `assets/index-BYpnrKug.js`; fresh checkpoint and trusted revised public verification remain pending.

### Completed public prominence revision

Checkpointf8b04773 published `assets/index-BYpnrKug.js`. All5 trusted public page cards and4 exact managed assets passed. All6 new prominence cases and5 of6 retained Ollie cases passed on the first full live run; one Veterans1280px navigation timed out at90seconds. A focused recheck passed both1280px and390px exact Veterans journeys, and both actual320px compact-footer cases passed. Thus all12 distinct Ollie journeys and2 narrow-footer cases now have successful actual live evidence, with the first transport timeout preserved transparently. This published scope is complete; the subsequent supplied folder-wide request is a separate in-progress revision.
