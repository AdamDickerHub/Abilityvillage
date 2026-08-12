# Speech Progress Tracker Onboarding Visual Verification

## Authenticated Desktop Transition

The browser test captured the dashboard after activating the first-visit prompt’s **See the detailed guide** action. The first-visit prompt is no longer rendered, while the detailed onboarding guide is visible above the profile dashboard. The detailed guide’s controls and profile call to action remain fully visible without overlap.

## Authenticated Phone Transition

At a 390px viewport, the first-visit prompt fits within the page width and keeps its three actions visible: **Create first profile**, **See the detailed guide**, and **Dismiss**. The card stacks cleanly above the dashboard heading and empty-profile call to action without horizontal page overflow. Browser coverage confirms the same mobile action transitions into the detailed guide state.

## Verification Scope

The authenticated browser regression test verifies first-view visibility, the create-profile dialog action, guide action, dismissal persistence after reload, the independent detailed-guide dismissal behavior, and desktop/mobile rendered container states.
