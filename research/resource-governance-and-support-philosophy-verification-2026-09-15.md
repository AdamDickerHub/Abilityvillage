# Resource Governance and Support Philosophy Verification

## Delivered public governance surfaces

| Surface | Verified behavior |
| --- | --- |
| Featured resources | The Parent Resource Library, Support Groups featured organizations, and the Featured guide in the Resources catalog display **Featured selection last reviewed: September 15, 2026**. The label describes the current Ability Village editorial-selection review; it does not claim that an outside organization has independently updated its own materials. |
| Resource concern reporting | `/resource-concerns` provides a public, private-intake form with a named resource, optional public link, concern category, explanation, and optional contact fields. The form explains what must not be submitted, excludes emergency use, and explains that a report does not automatically change public content. |
| Editor review queue | `/editors/resource-concerns` is available to the authenticated editor/admin session only. It shows New, Reviewing, Resolved, and No action views, preserves private notes, requires a note when closing a concern, and records reviewer and closure timestamps. |
| Sponsor disclosure | `/sponsors` includes a direct paid-sponsorship disclosure and policy link. The reusable sponsor-placement component labels approved paid placements as sponsored, distinguishes them from non-paid partner information, and links visitors to the disclosure standard. |
| Public policy | `/resource-standards` now includes the supplied whole-person support philosophy, No Wrong Door approach, practical-help commitments, veteran/military-family-inclusive language, and a formal sponsored-placement disclosure standard. |

## Automated and responsive validation

`pnpm exec tsc --noEmit` completed successfully. `pnpm exec vitest run server/resourceGovernance.test.ts server/valuesAlignedAutismResources.test.ts` completed successfully with four passing tests. The focused coverage checks review-date transparency, concern-report privacy framing, protected editor access, sponsor disclosure, the support-philosophy policy section, and prior autism-resource safeguards.

Full-page local reviews were completed at 1280×720 and 390×844 for the policy, Parent Resource Library, Support Groups, Resources catalog, public concern form, sponsor marketplace, and editor queue. The policy and disclosure content remain legible; the public form, filters, controls, and buttons remain reachable; cards and footer links reflow without horizontal clipping; and the editor queue’s empty-state and status controls remain usable on phone width.

The active CMS editor workspace was also reviewed in an authenticated administrator session at desktop and phone widths. The **Resource concerns** shortcut is visible beside Articles, Hub pathways, and Admin Hub, including on the 390px layout. The authenticated server regression additionally exercises `reviewing` and `resolved` queue transitions, confirms private closure-note enforcement, and verifies reviewer identity plus review and closure timestamps are set by the protected handler.

A controlled authenticated Playwright session now additionally renders a private resource-concern record without inserting artificial rows into the database. It enters and retains a private editor note, moves the concern from New to Reviewing to Resolved through the visible queue controls, confirms the review and closed timestamp display, and checks that the actual No action row control remains available at 390px without horizontal overflow. The final focused suite contains three files and seven passing tests.

## Confirmed directory exclusion and real editor workflow

On September 15, 2026, a scoped live-directory audit found **203 legacy database rows** whose name, website, or retained source URL matched Autism Speaks. These are not deleted from underlying import history. Instead, every public directory pathway now excludes them by a shared server-side condition: free-text results, direct listing details, regional counts, state counts, and public U.S./Canada map metrics all apply the same exclusion. A real public Directory search for **“Autism Speaks”** rendered zero professionals and the visible **No listings found** state.

With the user’s confirmation, a record named **“INTERNAL VERIFICATION ONLY — Resource Concern Queue”** was submitted through the real public private-intake form. In the authenticated editor queue, the record was moved from New to Reviewing and then Resolved. Its private note persisted, and the UI showed both a review timestamp and a closure timestamp. The record requests no public content change and remains clearly labeled as an internal workflow verification.

The authenticated phone-width verification used the protected direct view `/editors/resource-concerns?status=resolved`. At 390px, the resolved internal record, retained private note, review timestamp, closure timestamp, filter controls, and No action control were visible without horizontal clipping. The query accepts only the defined private queue states (`new`, `reviewing`, `resolved`, `not_actionable`, and `all`) and preserves the New view as the default when omitted or invalid.

The final authenticated direct browser check again rendered the resolved internal record at `/editors/resource-concerns?status=resolved`, including its private note and the displayed **Last reviewed** and **Closed** timestamps. This confirms the direct resolved view is populated from the real protected queue, not the controlled browser mock used in regression coverage.

## Production verification

Following the version `335ef8ab` deployment, the public [Resource Concern form](https://abilityvillage.com/resource-concerns) rendered its private-intake explanation, required resource and concern fields, sponsorship/disclosure category, and editor-review process on the Ability Village domain. The [Resource Alignment Policy](https://abilityvillage.com/resource-standards) rendered the supplied whole-person support principles and sponsorship standard. The live Directory search for **Autism Speaks** displayed **0 results** and the **No listings found** state; no matching organization or provider card was rendered.
