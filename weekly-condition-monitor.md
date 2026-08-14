# Weekly Condition Directory Monitor

## Purpose

The Ability Village condition monitor is a **read-only, built-in regression monitor**. It checks all 120 public condition records for the expected Find Support and nearby-provider route contracts, Professional result type, condition context, and directory pagination availability. It records a run summary and one check per condition for administrator review; it does not create listings, edit content, or contact any organization.

## Sunday 3:00 AM Eastern schedule

Two project Heartbeat callbacks are enabled. The callback code accepts only these two stored identities and runs the monitor only when the callback instant is exactly Sunday 3:00 AM in `America/New_York`. The nonmatching seasonal callback exits without running the monitor, which keeps the effective execution time at 3:00 AM Eastern throughout daylight-saving changes.

| Callback | UTC cron | Task UID | Role |
|---|---:|---|---|
| `weekly-condition-directory-monitor` | `0 0 7 * * 0` | `5k26sb8tFqU2YxGDg2NRdf` | Runs during Eastern daylight time; skips during standard time. |
| `weekly-condition-directory-monitor-est` | `0 0 8 * * 0` | `5ep7NFi3AJzaFdoXrFibg4` | Runs during Eastern standard time; skips during daylight time. |

The next configured callback is **Sunday, August 16, 2026 at 07:00 UTC**, which is 3:00 AM Eastern daylight time. The administrator dashboard exposes the last run, failures, coverage gaps, the next intended schedule, and a manual read-only run control.

## Existing automation preserved

The separate **Ability Village Blog Writer** schedule remains active and unchanged. It runs every two days at 9:00 AM UTC under task UID `Ip1NyMGzyBKewBQRcz8vmV`; the weekly condition monitor uses project Heartbeat callbacks and does not replace or modify that blog task.

## Verification record

The monitor recorded successful manual baseline runs with **120 of 120** condition workflow contracts passing, **0 failures**, and 120 persisted condition-level checks. Regression coverage verifies the daylight-saving and standard-time execution windows, no mutation of directory listings, CMS content, or outreach reviews, all 120 rendered condition-page support links, and paginated professional discovery.
