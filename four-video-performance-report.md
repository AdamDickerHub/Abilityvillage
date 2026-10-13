# Ability Village Start Here Video Performance Report

**Review date:** October 13, 2026  
**Videos reviewed:** Parents, Caregivers, Education, and Veterans Resource Hub Start Here guides  
**Reporting status:** First post-launch review; do not treat unmeasured activity as zero audience interest.

## Executive summary

All four 30-second Start Here videos are live, playable, captioned, poster-backed, and accompanied by an on-page transcript. The current launch-period dataset does **not** contain video-specific interaction data. It also contains no aggregate task-card clicks for the four related hubs since the videos launched. That is a useful operational baseline, but it is **not** evidence that nobody watched or found the guides helpful: video playback, completion, transcript opens, and feedback are not currently instrumented.

> **Decision:** Keep all four videos live. Establish a minimal aggregate video-insights measurement layer before using performance data to prioritize a hub or creative direction.

## Production availability

| Resource Hub | Guide status | Runtime | Captions | Visible transcript | Native controls | Autoplay | Poster preview |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| Parents | Live and media-ready | 30 seconds | English WebVTT | Yes | Yes | No | Yes |
| Caregivers | Live and media-ready | 30 seconds | English WebVTT | Yes | Yes | No | Yes |
| Education | Live and media-ready | 30 seconds | English WebVTT | Yes | Yes | No | Yes |
| Veterans | Live and media-ready | 30 seconds | English WebVTT | Yes | Yes | No | Yes |

The four guides are deliberately optional. They sit after the hub’s practical task cards and device-only checklist, preserving a fast non-video route for visitors who prefer text, keyboard navigation, or immediate action.

## Current performance and engagement baseline

### Measured data

The current public aggregate event table (`hub_task_pathway_events`) was queried for the launch period beginning **October 12, 2026** and filtered to the four video hubs.

| Metric | Parents | Caregivers | Education | Veterans | Interpretation |
| --- | ---: | ---: | ---: | ---: | --- |
| Task-card clicks since launch | 0 | 0 | 0 | 0 | No rows were recorded in the relevant aggregate task-card dataset. This is contextual hub-path data, **not** a video-play metric. |
| Video starts | Not collected | Not collected | Not collected | Not collected | No video event is recorded on player play. |
| 25% / 50% / 75% watch milestones | Not collected | Not collected | Not collected | Not collected | Completion quality cannot be assessed. |
| Video completions | Not collected | Not collected | Not collected | Not collected | No completion event exists. |
| Transcript opens | Not collected | Not collected | Not collected | Not collected | Transcript remains available, but use is not measured. |
| Video-specific feedback | Not collected | Not collected | Not collected | Not collected | No guide-level feedback prompt or tagged feedback field exists. |

### What can and cannot be concluded

- **Can conclude:** The videos are technically delivered and media-ready in production; the first review period has no recorded aggregate task-card activity for these four hubs.
- **Cannot conclude:** Which video is most watched, whether visitors complete a guide, whether captions/transcripts are used, whether a video changes task selection, or whether visitors found a guide helpful.
- **Do not infer:** "Zero engagement" or "poor performance" from the absence of video telemetry. Those measures were never collected.

## User feedback review

No dedicated feedback mechanism is attached to any of the four video players. Ability Village has general contact and other review tables, but none tags a message to one of these videos. For privacy and accuracy, this review does not inspect or reinterpret free-text submissions as video feedback.

**Current feedback finding:** No attributable video feedback metric exists yet.

## Recommended privacy-safe tracking specification

Use the same minimum-data posture as the existing hub task insight system. The goal is to inform editorial choices without building visitor profiles.

### Events to aggregate

| Event | When it fires | Stored fields | Purpose |
| --- | --- | --- | --- |
| `video_play` | First intentional playback in a browser session | `hub_id`, fixed `video_key`, fixed action, timestamp | Counts starts by guide. |
| `video_25`, `video_50`, `video_75` | First time each progress threshold is crossed in a session | Same four fields | Shows where viewers remain engaged. |
| `video_complete` | First completion in a session | Same four fields | Counts completed guides. |
| `transcript_open` | First expansion of the transcript in a session | Same four fields | Measures alternative-format use. |
| `helpful_yes` / `helpful_no` | Optional one-question response after the guide | Same four fields | Collects a minimal usefulness signal. |
| `next_step_click_after_video` | Click on a hub task card after a measured video play in the same tab session | Same four fields | Measures broad pathway continuation without recording a user journey. |

### Explicit data exclusions

Never collect names, emails, account or user IDs, IP addresses, browser or device IDs, session IDs, full referrers, free-text answers, playback fingerprints, or visitor histories. Use `sessionStorage` only to suppress repeated counts in the same browser session; do not transmit the storage key.

### Aggregate dashboard measures

Report only 7-, 30-, and 90-day totals:

1. **Starts** per guide.
2. **Completion rate** = `video_complete / video_play`.
3. **Transcript-use rate** = `transcript_open / video_play`.
4. **Helpful rate** = `helpful_yes / (helpful_yes + helpful_no)` when there is enough aggregate volume to avoid over-reading a tiny sample.
5. **Post-video pathway rate** = `next_step_click_after_video / video_play`.

Show a clear “insufficient volume” state rather than ranking guides when counts are very small. This preserves useful reporting without presenting a misleading winner.

## First reporting cadence

| Timing | Review action | Decision use |
| --- | --- | --- |
| Before measurement launch | Confirm event contract, visible disclosure, and no prohibited fields | Privacy and QA gate |
| 7 days after measurement launch | Check technical event delivery and no double-counting | Fix instrumentation only; do not make content conclusions |
| 30 days after measurement launch | Compare starts, completion, transcript use, and post-video pathway rates | Prioritize thumbnail, placement, or topic refinement |
| 90 days after measurement launch | Assess durable hub-level patterns | Consider expanding to another hub only when aggregate results justify it |

## Recommended next action

Implement the aggregate event model above and add an optional one-question prompt: **“Was this Start Here guide useful today?”** with **Yes** and **Not yet** choices. Keep it dismissible, one-time per browser session, and avoid any text box or contact request. That produces a reliable first measurement cycle while respecting the privacy approach already established on Ability Village.
