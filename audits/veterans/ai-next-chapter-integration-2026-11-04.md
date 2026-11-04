# Veterans AI & Next Chapter — integrated first release

**Authorized November 4, 2026:** integrate the veteran AI/transition concept as a program within the existing Veterans Resource Hub. This is a native Ability Village implementation, not an iframe embedding or a claimed source-code migration from Floot.

## Published surface planned for this checkpoint

The new route is `/veterans/ai-transition`, with a prominent `Explore AI & Next Chapter` entry near the top of `/veterans`. The existing crisis, state-benefits, civilian-transition, family-reintegration, employment, and technology destinations remain intact. This program is not a separate top-level hub, and no external preview token belongs in production source.

The six areas are Learn AI, Career & Résumé, Start a Business, Veteran Resources, Accessible Tools, and Peer Mentorship. Each has three concrete starting steps, existing Ability Village onward routes, and dated original-source links. Practice prompts use fictional or general material, never service records. Readiness must not be described as a certification, eligibility decision, clinical recommendation, job offer, funding award, or partner endorsement.

## Working interactions and deliberate limits

`getStartingPlan` is a deterministic function driven by goal, AI familiarity, and optional support preferences. A beginner choosing a career or business goal is also offered safe AI basics. Support preferences produce practical suggestions, not a promise of available audio, media, or accommodations. Answers stay in component state; this release has no database write, saved profile, intake, or account requirement for these tools.

`navigateDemo` is explicitly scripted, not a live AI service. It can match more than one program area, respond honestly when it cannot match, prioritize urgent wording, and ask visitors to remove common identifiers from sample questions. It makes no outside request and logs no question or reply. This is not a complete sensitive-data detector or a crisis service. The general site's existing behavior must not be conflated with these tools' no-submission/no-storage boundary.

The existing AIChatBox was evaluated. Its fixed-height live-chat styling and model-response role are unnecessary for this local demo; a simple, openly labeled sample-guidance panel is used instead. No LLM key, billable service, new authentication system, Firebase change, or mentor-matching endpoint is introduced.

## Original-source review — November 4, 2026

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): official voluntary AI risk-management background and a generative-AI profile. Not a beginner training course or endorsement. The beginner practice task is Ability Village editorial content.
- [U.S. DOL Veterans’ Employment and Training Service](https://www.dol.gov/agencies/vets): official employment/training starting point. Individual program eligibility, services, availability, and outcomes are not inferred from this link.
- [SBA veteran-owned business guidance](https://www.sba.gov/business-guide/grow-your-business/veteran-owned-businesses): explicitly discusses Boots to Business, Reboot, and VBOC business workshops, counseling, mentorship, and training. No guaranteed financing or eligibility claim is published.
- [VA accredited-representative guidance](https://www.va.gov/get-help-from-accredited-representative/): official representation pathway. VA distinguishes free accredited VSO claims help from potentially fee-charging attorneys and claims agents; availability must be confirmed directly.
- [VA Rehabilitation and Prosthetic Services](https://www.prosthetics.va.gov/): official clinical rehabilitation and sensory-aid program information. Not an individualized device prescription or coverage determination.
- [American Corporate Partners](https://www.acp-usa.org/): ACP describes free career mentoring for transitioning service members, Veterans, and active-duty spouses. Check precise eligibility/availability on ACP's site. ACP is not asserted to be an Ability Village partner; its mentors are not necessarily peers. Ability Village matching is not live.

The primary program/service links are labeled United States. AI-learning practices are general, but U.S. benefits and business guidance are not represented as Canadian rules. Visitors outside the U.S. have the existing international Veterans route. Resource concerns use the existing `/resource-concerns` process and `/resource-standards` editorial policy.

## Prototype observations and review limits

The main browser successfully tested Career & Résumé → completely new → short written steps in the original starting-point flow. The original Navigator’s civilian-job chip produced a job-focused sample with a DOL link. A combined AI-learning/job question produced the same job-focused reply in that observation, rather than a combined sequence. Independent sessions encountered preview initialization failures; this is a review-environment limitation, not a claim that the six program areas are missing or broken. The native implementation provides multi-goal local matching and does not depend on that environment.

## Next-phase collaboration gates

The content/program team must own lessons, resource review, and real referral agreements. Development owns typed APIs, authorization, private retention, tests, and deployment. Veteran and disability-accessibility reviewers should validate task completion, keyboard focus, screen-reader output, readable typography, zoom/reflow, and mobile flows.

Optional saved plans require server-enforced member ownership and a retention/withdrawal policy. Live AI requires an approved resource retrieval/allowlist, source/date output validation, failure fallback, abuse controls, and a privacy decision that does not silently inherit raw-query logging. Real mentorship requires screening, a code of conduct, available people, consent-based introductions, reporting, and escalation. Paid-service activation or new billing requires separate user approval. None is implied by this first program release.

## Verification

Final behavioral, browser, visual, and production results are appended after the implementation checks complete.

### Completed independent six-area review

The six-area review finished November 4. Learn AI, Career & Résumé, and Resources detail views were observed. The lesson-preview toggle worked locally; Career was a short Navigator-dependent landing page; Resources displayed five original-provider links without dated review metadata. Business, Accessible Tools, and Peer Mentorship were visible as home cards, but their detail views could not be reliably opened through the preview wrapper. Those detail experiences remain unverified, not proven missing or defective.

The native first-phase program avoids the preview’s demonstrated navigation dependency by providing direct educational steps and existing hub routes in all six areas. It adds source dates/scopes, an honest unknown-topic response, direct program-lesson links, and explicit absent-live-service boundaries. It does not assert parity with unobserved prototype screens or migrate their unseen code.

### Pre-release remediation

The initial development screenshots revealed missing new-page utility styles in the running preview: the navy hero panel was transparent and the responsive columns did not activate. Theme variables and the production-build stylesheet contained the correct definitions. A managed development-server restart regenerated the stale preview stylesheet; no global palette change was made. A new browser test checks actual panel opacity, body-text contrast of at least 4.5:1, and right-side desktop geometry.

An older Veterans browser assertion expected the floating assistant to be disabled for legacy `hub-hero-start-paths` navigation, which the current shared PageLayout no longer renders. The shared layout already uses `HubTaskPathways` below the hero. The regression now checks the actual task-pathway presence and assistant availability before and after scrolling into the transition section. No global launcher code or existing pathway behavior is changed by this integration.

### Final preview verification

- `pnpm check` and the production application build passed.
- The new program suite passed 41 actual-function/source tests and nine browser journeys. The browser suite includes multi-area matching, goal-first plan order, direct lesson navigation and focus, honest unknown/sensitive/urgent replies, no tool-question transmissions, no live enrollment/uploads, local reset and reload clearing, all six source disclosures, 390px zero-overflow layouts, and the hero's computed contrast/desktop placement.
- Existing Veterans directory/badge/product hero and homepage-video tests passed. The corrected existing transition/state-benefits/family/civilian-guide browser journey also passed all five cases. Guide destinations, source links, and original downloads are preserved.
- Desktop hero and phone hero were visually reviewed after the managed stylesheet refresh. No accessibility certification is asserted; these are focused implementation checks, not a full WCAG audit.
- Preview privacy tests block Manus's development-only debug recorder and test page-interest writes, but leave application requests observable. Synthetic test examples were used only; no real submissions, private plans, or mentor records were created.

### Production verification complete

Checkpoint `bef4594e` reached `abilityvillage.com`; the deployment success notification was received. The public Veterans hub entry and program route were verified signed out. Eight of nine full production journeys passed; the remaining combined-question test initially timed out during page navigation before interacting with the tool. The test now allows 30 seconds for network navigation while retaining the 15-second interaction assertions. Its targeted production recheck passed, including AI-learning plus career, business plus mentorship, direct focused lesson navigation, honest unmatched guidance, and clear/reset. Thus all nine production journeys were verified across the full run and that targeted recheck, not falsely described as a single all-pass batch.

Production also passed actual navy-panel contrast/right-side geometry, goal-first beginner and experienced plans, all six source disclosures, sensitive/urgent local-only response boundaries, keyboard navigation, 390px no-overflow, and reload clearing. The site was opened at the new program’s top after release. No account, contribution, mentorship, or personal-data record was created. Live AI, saved plans, real mentoring operations, and paid-service activation remain outside this approved first phase.
