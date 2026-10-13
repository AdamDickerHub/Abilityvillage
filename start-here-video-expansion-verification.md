# Start Here Video Expansion & Homepage Notice Verification

**Verified:** October 13, 2026  
**Release checkpoint:** `48f8c4ba`

## Delivered scope

All 16 canonical Ability Village Resource Hubs now offer an optional, silent **30-second Start Here video**. Each player provides:

- A 16:9 managed MP4 with native controls, `playsInline`, metadata preload, and **no autoplay**.
- A managed poster preview.
- A visible, expandable transcript that mirrors each hub's three existing task paths.
- English WebVTT captions served from the **Ability Village site origin** at `/start-here-captions/…` so browser caption tracks do not fail on a signed cross-origin media redirect.
- No audio track. The guide's text is visible in the motion-graphics video and available as native captions and a transcript.

### Newly added in this release

- Self-Advocates
- Foster Care
- Funding & Grants
- Rights & Advocacy
- Dentistry
- Women's Health
- Men's Health
- Care Travel Planning
- Housing
- Assistive Technology
- Volunteers
- History

The prior Parents, Caregivers, Education, and Veterans guides remain available and now use the same origin-served caption delivery.

## Validation record

| Check | Result |
| --- | --- |
| Video streams | All 12 new MP4s inspected with `ffprobe`: 1280×720, exactly 30 seconds, video-only (no audio). |
| Source/browser regression coverage | `pnpm check` passed; 10 focused source, browser, and privacy tests passed before the caption delivery repair; the final caption-focused suites passed with 4 assertions. |
| Local interaction | All 12 newly added players loaded at 390px with a 30-second stream, caption track, poster, no autoplay, transcript, and no horizontal overflow. |
| Production media delivery | Every one of the 12 new hubs was checked at `https://abilityvillage.com` for final MP4 suffix, poster, same-origin WebVTT path, caption-track readiness, 30-second playable stream, and no autoplay. |
| Existing four guides | Parents, Caregivers, Education, and Veterans were rechecked in production for same-origin caption readiness and no autoplay. |
| Visible transcripts | The transcript disclosure was opened on all 16 live hub players at 390px; each exposed the final “Choose one next step.” item. |
| Visual review | Final production desktop and 390px phone frames on Women's Health show the lower high-contrast reading area, readable wrapped on-screen text, native captions, and controls clear of the content. |

## Homepage dental petition promotion

The managed site announcement titled **“New: Dental Access petition”** (homepage placement, CTA `/petiton_for_dental_care`) was changed from `published` to `archived`.

- The homepage was checked after the change and no longer shows the petition announcement.
- The public petition route and the Dentistry Resource Hub campaign callout were intentionally retained.
