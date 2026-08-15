# Regression Runbook

## Stable execution path

The project’s browser regressions share one local development server and one Chromium installation. They therefore run **serially** through Vitest’s `fileParallelism: false` configuration. Do not start a second browser suite while one is already running.

| Command | Purpose | Expected behavior |
|---|---|---|
| `pnpm check` | TypeScript validation | Finishes before browser validation begins. |
| `pnpm test:browser` | Browser-only regression suite | Runs one file at a time and prints per-file progress. |
| `pnpm test:full` | Complete project regression suite | Runs serially and currently completes in about four minutes in the managed development environment. |

## Observed completion baseline

On 2026-08-15, the full suite completed successfully with **45 test files and 110 tests passing in 225.61 seconds**. The longest browser checks exercise multi-page flows such as share-link review, crisis hubs, tracker onboarding, and legacy-migration guides. Their duration is expected; they should not be interpreted as a hang while progress continues.

## If a run appears stalled

First inspect the verbose per-file output. A browser test that emits no new progress for longer than its own configured timeout should be run alone with `pnpm exec vitest run <test-file> --reporter=verbose`. Preserve `fileParallelism: false`; parallel Chromium runs can contend for the shared development server and create false failures.
