# Start Here video production verification

**Release date:** October 12, 2026  
**Implementation checkpoint:** `e2707de2`

## Scope shipped

Four optional, approximately 30-second Start Here guides are live on the leading Ability Village Resource Hubs:

| Hub | Public route | Video characteristics |
| --- | --- | --- |
| Parents Resource Hub | `/parents` | Silent 16:9 MP4, managed poster, default English captions, visible transcript |
| Caregivers Resource Hub | `/caregivers` | Silent 16:9 MP4, managed poster, default English captions, visible transcript |
| Education Resource Hub | `/education` | Silent 16:9 MP4, managed poster, default English captions, visible transcript |
| Veterans Resource Hub | `/veterans` | Silent 16:9 MP4, managed poster, default English captions, visible transcript |

All four appear directly after the established practical task cards and device-only progress checklist. They are optional, native-control videos with no autoplay, no account connection, no analytics instrumentation, and no browser-storage dependency.

## Accessibility and media checks

- Each MP4 is 1920 × 1080, 30 seconds long, and has **zero audio streams**.
- Each player uses a managed visual poster, native keyboard-reachable controls, `playsInline`, `preload="metadata"`, a specific accessible label, and a default English WebVTT captions track.
- Each guide includes a persistent, expandable visible transcript that mirrors all three hub-specific next steps.
- The source and browser test suites check approved-hub scope, captions, transcript, controls, no autoplay, poster presence, accessible labels, and 390 px no-horizontal-overflow behavior.

## Validation completed

- `pnpm check` passed.
- Focused Vitest coverage passed: **10 assertions across 3 suites**, including the existing privacy regression suite.
- Local desktop review confirmed the title-card opening frame and caption treatment.
- Local 390 px review confirmed the video preview, transcript control, and no horizontal overflow.
- Local playback verification confirmed a 30-second guide advances after an intentional user action.

## Production verification

The public custom domain was checked after deployment on all four routes. Each live player exposes a valid managed MP4 source, caption track, poster, accessible label, visible transcript, native controls, and no autoplay attribute.

A direct live Veterans player interaction was also verified: the 30-second public video loaded at ready state 4 and advanced beyond 8 seconds after a user-initiated click. No authenticated or administrative production session was used.
