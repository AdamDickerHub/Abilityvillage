# Account Page React Runtime Error — Verification

## Root cause

The screenshot’s **React error #300** expands to “Rendered fewer hooks than expected.” The account route did not cause the mismatch directly. `FloatingAskAI`, a sitewide component that stays mounted while Wouter changes pages, returned early on `/account` before calling `useLayoutEffect`, yet called that hook on public pages. A public-to-account navigation therefore changed the component’s hook count and triggered the global error boundary.

## Repair

The hidden-route decision now uses `isHiddenRoute`, but it is evaluated only **after** `useLayoutEffect` is called. The layout effect safely exits for hidden routes and resets state. The component then returns `null` to keep the assistant out of Account and administrator pages, without changing its hook order.

## Local validation

On September 22, 2026:

- `pnpm check` completed with no TypeScript errors.
- Three focused Vitest files passed with **4 tests**, including a browser regression that changes the client route from the homepage to Account and asserts that neither React #300 nor the error boundary renders.
- Existing accessibility-launcher coverage remained green.

Production verification remains the final release step after the checkpoint propagates.

## Production verification

On September 22, 2026, Chromium loaded the production homepage, performed a client-side navigation to `/account`, and observed the live route at `https://abilityvillage.com/account`. The page did **not** render the global error boundary and emitted **zero console errors**, including no React #300 / “Rendered fewer hooks” error. This anonymous verification does not create or alter account data.
