# Education & School Support hub inventory

> **Scope:** one existing hub only. Evidence was read locally from `client/src/App.tsx`, `client/src/pages/EducationHub.tsx`, `client/src/pages/education/*`, `client/src/components/EducationSchoolSupportTools.tsx`, `client/src/data/communityHubs.ts`, `shared/communityHubs.ts`, and the named Education tests. No application source was changed and no network was used.

## id

`education`

**Evidence:** `shared/communityHubs.ts` is the canonical community registry and declares `{ id: "education", label: "Education Resource Hub", href: "/education" }`. The requested working label **Education & School Support** describes this same hub; the currently published canonical label is **Education Resource Hub**.

## label

`Education & School Support` (published registry label: `Education Resource Hub`)

## primary_href

`/education`

## existing_routes

**Hub and first-step routes:** `/education`, `/education/evaluations-assessments`, `/education/iep`, `/education/504`, `/education/early-intervention`, `/education/college`, `/education/vocational`, `/education/homeschooling`, `/education/international`.

**Planning and meeting routes:** `/iep-prep`, `/tools/education-planning-template`, `/iep-analyzer`, `/education/school-options-guide`, `/education/school-questions-checklist`, `/transition-timeline`.

**Published support assets:** `/education/resource-pack`, `/education/school-safety-emergency-guide`, `/education/therapist-questions-checklist`, `/education/therapist-questions-checklist/export`.

**Relevant compatibility / overlapping routes:** `/behavioral-assessments` redirects to `/education/evaluations-assessments`; `/iep` is a separate published IEP guide alongside `/education/iep`; `/advocates/iep`, `/parents/school-rights`, `/guides/medical-vs-educational-disability`, `/technology/aac`, and `/directory?category=Special%20Education` are valid related destinations.

## published_assets

- **Landing-page school-support start:** stable `/education#school-support-start`, including the ready-to-adapt written evaluation request, immediate-support steps, IEP/504 links, Parent Center link, jurisdiction disclaimer, and state-variation warning. This is a genuine published landing section, not a proposed anchor.
- **Education resource finder and private progress checklist:** evaluation, IEP, 504, meeting, communication, and family-support links; browser-only progress at `av-education-school-support-checklist:v1`; verified printable PDF at `/manus-storage/education-school-support-checklist_2175c572.pdf`.
- **Evaluation guide:** `/education/evaluations-assessments` covers common educational, therapy, private, school-based, and transition assessments plus a written school-evaluation request sequence.
- **IEP / 504 information:** `/education/iep` and `/education/504`; the landing page correctly keeps eligibility and legal-right determinations out of its own claims.
- **Meeting tools:** `/iep-prep` produces a printable, condition/age/state-oriented IEP checklist and saves its in-progress draft locally (`av-iep-prep-draft:v1`); `/tools/education-planning-template` is printable and browser-local (`av-education-planning-template:v1`) with an explicit warning not to enter highly sensitive student identifiers.
- **School choice and life-stage content:** `/education/school-options-guide` provides 19 school types, decision areas including a future pathway, touring questions, red flags, and print/save-as-PDF; `/education/school-questions-checklist` compares up to three schools and is browser-local; `/transition-timeline` covers school transitions and planning from birth through age 22+.
- **Safety, resource-pack, and therapy assets:** the print-ready Education Resource Pack; the School Safety & Emergency Planning guide with both hosted PDFs (`Ability_Village_School_Threats_and_Emergency_Safety_Guide_Families_Students_ab7287fb.pdf` and `Ability_Village_School_Threats_and_Emergency_Safety_Guide_Disabilities_Special_Needs_8f18fe73.pdf`); and the therapist comparison checklist with its structured-PDF export.
- **IEP analyzer:** `/iep-analyzer` supports local PDF/DOCX/TXT text extraction and user review before analysis. Its disclosure says the original file is not uploaded or stored during extraction and only text the visitor submits is sent to AI.

## proposed_shortcuts

| label | target | status | reason |
|---|---|---|---|
| Request support or an evaluation | `/education/evaluations-assessments` | `published` | A direct registered Education route. The guide includes school-based, private, therapy, and transition assessments and a three-step written school-evaluation request. The hub’s existing `#school-support-start` also contains the immediate-support email, but a direct published route is available and is more specific than adding a new anchor. |
| Prepare for an IEP or support meeting | `/iep-prep` | `published` | A direct registered, hub-linked IEP Meeting Prep Wizard. It creates a printable checklist for questions, documents, accommodations, rights, and transition-age needs; local-draft behavior must remain intact. |
| School options & next life stage | `/education/school-options-guide` | `published` | A direct registered parent guide with 19 school options and a documented “Future pathway” decision area covering the next placement, graduation, employment, further education, and adult life. Keep `/transition-timeline` available as the complementary age-by-age tool rather than replacing either asset. |

## navigation_risks

1. **Duplicate IEP destinations must not be silently collapsed.** `/education/iep` and `/iep` are both routable, substantial IEP guides with overlapping request/evaluation, meeting, and dispute content. The landing hub and shared hub data favor `/education/iep`; `/iep` remains a published legacy/standalone route. Preserve both until a deliberate content, redirect, and canonical-URL decision is made.
2. **Preserve the evaluation alias.** `/behavioral-assessments` explicitly redirects to `/education/evaluations-assessments`. It is a compatibility alias and should remain functional if links are reorganized.
3. **Potentially misleading cross-hub button:** `/education/iep` contains a prominent link labeled “Explore Veterans Benefits & Back Pay for a Child” to `/veterans/benefits-back-pay`. It is a valid route but is not an IEP or education support destination; retain the underlying Veterans guide, but review placement and wording before it is surfaced in school-support shortcuts.
4. **A published but under-surfaced tool:** `/education/therapist-questions-checklist` and its export route are registered and working, but are not in the Education landing page’s main `SUB_PAGES` or its finder resources. Preserve both and consider discoverability separately; do not treat absence from the card grid as unpublished.
5. **Privacy-sensitive sharing behavior requires clear preservation-aware review.** The school comparison checklist saves locally but its Share action serializes the comparison, including entered school fields and notes, into a `cmp` URL parameter. Do not remove the working checklist; if its sharing presentation changes, retain function while clearly warning that a shared URL may contain the entered comparison. By contrast, the therapist checklist deliberately copies a **blank** URL and states that names, notes, ratings, and answers are excluded—preserve that distinction.
6. **Static hosted PDFs are assets, not missing app routes.** The family checklist and the two school-safety PDFs are `/manus-storage/...` downloads rather than `App.tsx` routes. Tests explicitly verify their presence; do not classify them as broken because they are absent from the router.
7. **Do not substitute generated anchors for direct destinations.** The landing page already has the stable explicit `#school-support-start` section. `HubHeroTableOfContents` also generates heading IDs at runtime, so its generated IDs should not be treated as permanent shortcut contracts.

## preservation_actions

1. Keep `/education` as the hub’s primary path and preserve the shared registry record (`education`, `Education Resource Hub`, `/education`) so navigation, metadata, and sitemap parity remain aligned.
2. Preserve all direct Education routes listed above, especially the three shortcut targets: `/education/evaluations-assessments`, `/iep-prep`, and `/education/school-options-guide`. No new topic anchor is needed.
3. Preserve the landing-page `#school-support-start` guidance, ready-to-adapt request email, Parent Center path, informational/legal disclaimer, and state-specific-procedure warning. These are test-backed school-support behavior.
4. Preserve the private/browser-local and print/reset behaviors for the school-support checklist, IEP Prep Wizard, Education Planning Template, school comparison checklist, and therapist checklist. Do not convert these to account- or school-record storage without a separate privacy/consent design.
5. Preserve all working downloads and print paths: the Education family checklist PDF, both School Safety PDFs, Education Resource Pack print/save flow, School Options print/save flow, and therapist structured-PDF export.
6. Preserve IEP Analyzer’s user-review step and its privacy disclosure: local document extraction, no original-file upload/storage at extraction, and submission only of visitor-selected text. Do not reduce the ability to clear reviewed content.
7. Preserve `/iep` and `/behavioral-assessments` as aliases/legacy routes pending an explicit migration plan; use `/education/iep` and `/education/evaluations-assessments` as the hub-facing routes.
8. Preserve the safety guide’s emergency/988 framing, non-stigmatizing disability language, family and individualized-support pathways, and its linked IEP/504/meeting-prep routes.

## evidence_notes

- `App.tsx` registers every direct route above; it declares the `/behavioral-assessments` redirect and the legacy `/iep` route.
- `EducationHub.tsx` supplies the hub start section, Education pathway cards, resource finder component, main guide library, resource pack, and explicit links to `/iep-prep`, the school-options guide, safety guide, and transition timeline.
- `EducationSchoolSupportTools.tsx`, `educationSchoolSupport.test.ts`, `educationSchoolSupportTools.test.ts`, and `educationHousingMvp.test.ts` establish the browser-local, download, accessibility, and informational-status behaviors described above.
- `schoolSafetyEmergencyGuide.test.ts` and `iepAuditUploadBrowser.test.ts` verify the safety downloads/paths and local IEP document-review behavior.
