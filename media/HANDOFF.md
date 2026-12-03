# Ad work: status (final, verified Dec 3, 2026)

## Status
| File | State |
|---|---|
| `ad/no-excuses-ad-vertical.mp4` | **The commercial.** 30.00 s, 1080×1920, 60 fps, with sound. Decodes with no errors. Frames checked across the whole cut. |
| `ad/no-excuses-ad.mp4` (square) | 30.00 s, 1080×1080. Decodes clean. Frames checked. |
| `ad-short/no-excuses-12s-loop-vertical.mp4` | 12.00 s, 1080×1920. Decodes clean. The first and last frames match, so it loops cleanly. |
| `ad-short/no-excuses-12s-loop.mp4` (square) | 12.00 s, 1080×1080. Decodes clean. It loops cleanly. |
| `../web/ad-vertical.mp4` | A 1.3 MB web copy of the vertical ad, played on the website. Checked playing in the page (autoplay muted, Pause, Play, Sound). |
| `ad-script.md` | Matches v2. |
| `ad/CREDITS.md` | Every on-screen claim and its source, plus the audio licenses. |
| `v1/` | The first versions, kept for comparison. |

**Resolved:** the website and the ad both use $20 an hour, so $19 is 57 minutes of work everywhere.

## What v2 is (so nothing gets redone)
- **The engine:** `ad/ad.html`, one file for every version.
  - `?cut=12` gives the loop, and `&fmt=v` gives 1080×1920.
  - `ad-short/ad-short.html` is a copy with `data-cut="12"`. **Regenerate it after any edit to ad.html:**
    `sed 's/<html lang="en">/<html lang="en" data-cut="12">/' ad/ad.html > ad-short/ad-short.html`
- **Music:** "Need for speed" (Mixkit 369), measured at 140.00 BPM. Video 0:00 = track 12.002 s (the drop). All cues are on beats, and `B(k)` = k × 60/140.
- **Wage:** $20/hour. $19 → 57 min, and $1,976/yr → ≈ 99 h. Cash $20 → 1 hour.
- **Persuasion levers, all honest and research-backed** (sources are in CREDITS.md):
  - money converted to hours of work
  - an annual total
  - opportunity cost: "…or keep the $19"
  - progress rings
  - a commitment device
  - one CTA, with the cursor clicking "Start your plan"
  - no fake stats or urgency
  - sample data and the sped-up timer are labeled on screen
- **Audio:** built by a mixer script from Mixkit sfx placed on the cue map, with onset-corrected timing.

## Render tools
They were installed in a session scratchpad that may be gone. To reinstall in any folder:
```
npm i playwright ffmpeg-static
npx playwright install chromium
```
Copy `ad/render.mjs` into that folder. Then:
```
node render.mjs <media>/ad/ad.html <media>/ad/audio/ad-mix.wav <media>/ad/no-excuses-ad.mp4 30 12
FMT=v node render.mjs <media>/ad/ad.html <media>/ad/audio/ad-mix.wav <media>/ad/no-excuses-ad-vertical.mp4 30 12
node render.mjs <media>/ad-short/ad-short.html <media>/ad-short/audio/ad-short-mix.wav <media>/ad-short/no-excuses-12s-loop.mp4 12 12
FMT=v node render.mjs <media>/ad-short/ad-short.html <media>/ad-short/audio/ad-short-mix.wav <media>/ad-short/no-excuses-12s-loop-vertical.mp4 12 12
```
The soundtracks (`ad/audio/ad-mix.wav` and `ad-short/audio/ad-short-mix.wav`) are already final. They only need rebuilding if cue timings change. The mixer script lived in the scratchpad, so ask before rebuilding it.

## Key dates
- **Nov 17:** classmate test of the app and web page.
- **Nov 19:** the ad was due.
- **Dec 11:** final build due.
