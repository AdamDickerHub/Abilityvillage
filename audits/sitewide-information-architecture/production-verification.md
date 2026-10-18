# Sitewide Information Architecture — Production Verification

**Verified:** October 18, 2026  
**Release checkpoints:** `6a73b373` (sitewide reorganization), `fa7de9f7` (desktop-menu interaction repair)

## Public journey checks

| Journey | Result |
| --- | --- |
| Home | HTTP 200; one H1; no desktop or 390px horizontal overflow |
| Explore Our Hubs | HTTP 200; concise grouped hub directory and working life-area filter |
| Resources & Tools | HTTP 200; working resource search and an explicit no-results state |
| Find Help | HTTP 200; location and directory-first routes available |
| Magazine | HTTP 200; current stories/resources framing present |
| Get Involved | HTTP 200; active, transparent contribution routes present |
| Mobile menu | Keyboard opens the dialog and the Explore Our Hubs disclosure; all canonical hub links remain available; no 390px overflow |
| Desktop hub menu | Click opens the complete hub panel with all canonical hubs; the hover/click race was repaired and covered by browser regression testing |

## Canonical hub integrity

All 16 canonical hub roots returned HTTP 200 at a 390px mobile viewport. Each root exposes exactly one primary, independent choice module and has no horizontal overflow:

- Parents & Families, Caregivers, Self-Advocacy & Adult Neurodiversity, Foster & Adoptive Families
- Veterans & Military Families, Education & School Support, Funding & Benefits, Rights & Advocacy
- Accessible Dental Care, Women's Health & Maternal Support, Men's Health, Care Travel Planning
- Housing & Independent Living, Assistive Technology & Communication, Volunteering & Contributing, Accessible History & Storytelling

## Local release checks

- `pnpm check` passed.
- Focused source and browser suites passed for the sitewide information architecture, navigation, hubs, Magazine, homepage, Start Here, resources/find-help journeys, and the all-16-hub primary-choice audit.
- Representative desktop and 390px visual checks passed for Resources, Find Help, Explore Our Hubs, Magazine, shared hub pages, and custom hub pages.
- `git diff --check` passed.

## Deliberate boundaries

The inventory and audit materials report only published/public content or aggregate counts. They do not expose private leads, support submissions, administrative queues, or visitor histories. The merge/redirect register remains a review register; no public route was removed or redirected without a verified destination and explicit release scope.
