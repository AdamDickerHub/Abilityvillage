# Veterans and Caregivers: distinct Ability Village websites

Date: November 5, 2026

## Authorized scope

The user requested proper image headers for the Veterans and Caregivers hubs, then clarified that they should be redone as if they were their own websites. This release changes the two existing hub experiences and the two already-connected HTTPS subdomains. It does not create another organization, claim a government affiliation, create another database, activate new collection forms, or alter DNS, billing, Firebase, editorial publication, or live-AI settings.

## Website identities

| Website | Home content | Identity | Starting actions |
| --- | --- | --- | --- |
| veterans.abilityvillage.com | Existing Veterans & Military Families hub | Navy, cream, warm wood; community/transition photograph; “Your service. Your next chapter.” | Existing transition guide and Veterans AI & Next Chapter program |
| caregivers.abilityvillage.com | Existing Caregivers hub | Teal, cream, warm wood; family-support photograph; “Support for them. Support for you.” | Existing family-caregiver starting guide and respite/backup care guide |

Both receive their own masthead, scoped guide menus, and footer while retaining clear Ability Village ownership and links to the wider platform. Each root hostname directly mounts its existing hub homepage without a handoff, intermediate redirect screen, or a change to the browser address. Child guide paths remain available.

## Images and reading access

Original illustrative images were generated specifically for these two websites. They are not photographs of real Ability Village members, staff, mentors, or service users; the caption identifies their illustrative status. They contain no government marks, uniforms, certification marks, or embedded text.

The original 2304 × 1536 assets are retained outside the project directory. Web copies preserve the entire 3:2 composition at 1536 × 1024 and use managed storage. Live headings and paragraph text are on a solid light surface next to, rather than over, the photography. Photos remain visible and full-color on phones instead of becoming hidden faded background decoration. The image design is opt-in for these two homepages; other hub hero presentation is unchanged.

## Preserved services and safety

Existing Veterans benefits, transition, family, condition, housing, resource, and AI-program content remains in place. The AI Navigator remains a labeled demonstration, not a newly activated live service or mentor-matching system. The prior Veterans Day external-product feature remains labeled as a separate optional product feature.

Existing caregiver starting-plan, respite, question-building, medication-change, printable care-information, and secure account features are not reimplemented or duplicated. Existing source-review and privacy restrictions remain in force. Urgent links retain a direct route to the existing crisis guide rather than adding a new emergency intake.

Exact hostname matching accepts only the two authorized hosts, with routine case/port/trailing-dot normalization, not URL parameters, lookalike hosts, or forwarded-header input. Previous redirect-only modules and scenarios are replaced by direct website-routing and actual standalone browser tests.

## Validation

TypeScript, the final production build, and `git diff --check` pass. Four source/behavior suites pass 54 cases, and the ten-journey browser suite passes without unhandled request errors. Browser coverage checks the canonical homepages and both direct subdomain roots at 1280px and 390px, loaded full-color images, one homepage H1, non-overlaid live text, correct starting links, mobile menu/Escape and keyboard access, same-host nested guide navigation, retained program discovery, working urgent routes, and unchanged default treatment for unrelated hubs.

Four additional explicitly named keyboard-only journeys pass in a targeted run for both owned hostnames at desktop and phone widths. They verify Tab movement between starting actions, actual masthead/menu DOM order, Enter activation, Escape closure with focus returned to the menu button, and Enter navigation to an existing starting guide without changing the hostname. The earlier ten journeys and the additional four passed across separate runs; none is represented as an unexecuted assertion.

Final desktop and phone visual captures show both identities, readable starting actions, and zero horizontal overflow. The urgent-link check identified the older Veterans crisis-support alias uses a different destination: the new Veterans header, hero, and footer now consistently open `/veterans/crisis-situations#emergency-hotlines`. Caregivers retains `/caregivers/crisis-support#crisis-guide`, which intentionally omits its large hero when opened at urgent information.

Public deployment and accepted-certificate HTTPS verification remain the final release gate and will be recorded after checkpoint publication.
