# Hub-specific Ollies — November 19, 2026

## User request and source

The user supplied the public Drive folder `https://drive.google.com/drive/folders/1tXO9eWBQ7FTOpR7R3DQtfP_mexTF3vFC?usp=sharing` and asked to use the labelled distinct Ollies for the different hubs. This extends, rather than rolls back, the already published larger footer and Dental Hub hero release f8b04773.

The enabled Google Workspace connector listed 33 files with no remaining page token. All originals were downloaded read-only and verified against their Drive MD5 checksums; no source Drive file, permission, account or connector was changed. Originals and processing manifests are outside the website project under `/home/ubuntu/webdev-static-assets/hub-ollies-2026-11-19` and `/home/ubuntu/reports/hub-ollies-2026-11-19`.

## Crosswalk and assets

Twenty-eight canonical hubs have distinct themed artwork. Two further variants are specifically matched to the existing Veteran Entrepreneurship & Business Development and Veterans AI & Next Chapter program pages. Each identity has a full 800×960 hero image and a 320×384 compact image. All 60 WebP files were uploaded successfully to managed website storage; exact public paths and digests are in `public-manifest.json` in the external report directory. Full original canvas, aspect ratio, pose, props, tail and transparency are preserved. Lossless output is compared against the resized source; only invisible RGB pixels whose alpha is zero are sanitized.

The crosswalk follows supplied filename themes and the embedded artwork: health calendar → Men’s Health; family portrait → Parents; family album → Foster & Adoptive Families; family-fun learning cards → Children’s Education; veteran flag → Veterans; veteran venture → Entrepreneurship; veteran planner → AI & Next Chapter; communication board → Communication & Accessibility. This is branding artwork, not a credential, medical claim, service guarantee or endorsement.

There are no distinct files clearly labelled for **Kinship Care** or **Assistive Technology & Communication**, which is a separate hub from Communication & Accessibility. A deferred clarification was sent; their existing hero illustrations remain intact. No duplicated or manufactured variant fills those gaps. The generic waving Ollie remains for main Home/About/central footer branding. The additional kindness artwork and real otter reference photo are not silently treated as new hub-specific mascots.

## Integration boundaries

Shared hero rendering selects only a registered hub whose existing title and image identify it. Text, taglines, actions, badges, crisis links, canonical/social metadata and routes are retained. A supplied explicit page hero still takes priority. Shared hub footers select their own compact Ollie at the approved 110px width, with the original logo, accessible link name, 30-hub navigation and all safety/policy links retained. Home/About/main footer keep the general mascot. Program mascots use their existing headers; business tools, eight Academy modules, no-live-AI boundaries and privacy are unchanged.

No DNS, domains, menu-bar logo, homepage hero video, directory/provider records, medical/financial claims, database, Firebase policy, private Magazine intake, scheduled writer, billing, credentials or held services are changed.

## Validation and release

In progress. TypeScript and 520 retained source/render/route/footer/badge/business safeguards passed after integration. Focused hub/program browser verification, full candidate build, checkpoint and trusted public asset/page/browser checks remain required. Missing-artwork clarification remains separate from the clearly matched work.

### Completed candidate browser validation

All36 combined cases passed: four representative Parents desktop/Communication phone/Mental Health phone/exact Veterans alias phone journeys, plus all30 actual canonical hub roots and both veteran program roots at390px. The all-root audit caught the separate Additional Hub and Gardening headers; those now contain the correct Ollies. The custom Additional Hub retains its full original heading, intro, urgent band and controls; Gardening retains Patrice’s exact portrait/collaborative credit in the following community section. Two final Gardening/Kinship rechecks passed. All14 retained dental-prominence/compact-footer cases, all4 decoded business-image central/alias desktop/phone cases, three retained AI program layout/forms/privacy cases and both Communication library keyboard/guide cases passed. Desktop/phone representative artwork screenshots were reviewed. A harmless Prettier line-wrap broke one existing conditional-source string assertion; it was converted to a whitespace-tolerant regex preserving the exact Communication-only guard. Final590 source checks and fresh build are running before checkpointing.

### Checkpoint readiness

Final TypeScript, all590 focused source/render/route/badge/footer/Communication/business safeguards, the complete production build and `git diff --check` passed. All32 actual roots plus four detailed journeys passed; retained dental/footer, program-image, AI interaction/privacy and Communication keyboard/guide checks passed as documented above. Current source/artwork boundaries are ready for checkpoint. Trusted public checks are still pending and no live folder-wide claim is made yet.
