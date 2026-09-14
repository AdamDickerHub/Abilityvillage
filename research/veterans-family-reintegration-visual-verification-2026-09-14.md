# Veterans Family Reintegration Visual Verification

## Scope

The family-reintegration update was reviewed locally at 1280×720 desktop and 390×844 phone viewports. The reviewed routes were the Veterans Hub, the family-reintegration library, the Veteran health-and-changing-roles guide, the spouse/family caregiving-roles guide, and the spouse/family crisis, suicide-risk, and family-safety guide.

| Surface | Desktop finding | Phone finding |
| --- | --- | --- |
| Veterans Hub | The new family, relationships, and coming-home pathway appears after the transition and civilian-transition paths without displacing benefits, state, care, or crisis access. Its urgent path is visibly distinct. | The calm shared hero retains readable Start Here actions. The separate family pathway reflows without horizontal overflow. |
| Family-reintegration library | The 21 unique guides are grouped into three standard situation paths plus a separately styled urgent-safety path. Search, audience labels, and original-download actions remain visible. | The search and filters remain readable; cards, source links, and online/download actions stack vertically without clipping. |
| Veteran and spouse/family guide pages | Guide title, labelled audience, three general next-step prompts, original download, and only relevant source links are readable. | Content columns stack cleanly and all action labels remain visible. |
| Urgent-safety guide page | The immediate-help panel appears directly below persistent navigation, before the guide hero. It directs immediate danger to 911 and offers Veterans Crisis Line access without reproducing unsafe instructions. | The same immediate-help panel is first after navigation and retains readable 911, 988 then press 1, text 838255, and crisis-line actions. |

The focused browser regression also confirmed that the floating Ask Anything button is disabled while the Veterans Hub Start Here paths are visible on a 390px phone layout and is enabled after visitors scroll into the main hub content. No change was made to the shared floating-control implementation.

## Automated validation

`pnpm exec tsc --noEmit` completed successfully. `pnpm exec vitest run server/veteransTransitionNavigator.test.ts` completed successfully with four passing tests. The suite asserts 21 distinct records, the four pathways, Veteran and spouse/family audience filters, managed downloads, readable public guide routes, the Veterans Hub entry, urgent-help messaging, source links, and the phone floating-control safeguard.
