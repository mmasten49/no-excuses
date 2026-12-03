# No Excuses ads (v2): credits, claims and how they were made

## Every claim on screen, and where it comes from
| On screen | Source |
|---|---|
| "$19" for one pizza | The example purchase used throughout the app, web page and ad (sample data). |
| "= 57 minutes of work" | $19 ÷ $20/hour = 57 min, rounded the same way the app's `workTime` does. The wage is shown on screen ("at $20 an hour"). |
| "Twice a week, all year: $1,976" | $19 × 2 × 52 = $1,976. Simple arithmetic: no investing, no compounding. |
| "≈ 99 hours of work" | $1,976 ÷ $20/hour = 98.8 hours, rounded and marked with ≈. |
| "43% of students don't track it." | LendEDU, 2016 College Students and Personal Finance Study, 455 college students. This is the same verified claim the web page uses. Cited on screen. https://lendedu.com/blog/college-students-and-personal-finance-study |
| Phone screens | The real app (`app/index.html`), rebuilt at 1:1 with **sample data**. Labeled "Sample data." on screen. |
| 10-minute countdown | The app's personal cooling-off timer (the resist button). It is **not** an offer deadline. It's shown sped up, and labeled "Timer shown sped up." |
| "Free · No account · No bank login" | True of the app as built. It's the web page's trust line. |
| mmasten49.github.io/no-excuses | The live site. |

**What the ad does not do:** no testimonials, no invented stats, no fake urgency or scarcity, no "you'll save $X" promise. These follow the FTC's deception standard and its 2022 dark-patterns report.

## Why it's built this way (research)
- **Proposition plus product in the first 2 seconds, readable with sound off.** Facebook IQ, "Capturing attention in feed" (2016). TikTok creative best practices. Google/Kantar ABCD.
- **Opportunity cost ("…or keep the $19").** Frederick et al. 2009: naming the alternative use of money cut purchase intent.
- **Progress monitoring as the hero (rings, buys left).** Harkin et al. 2016 meta-analysis of 138 RCTs, d = 0.40.
- **The limit as a commitment device you choose.** SEED commitment-savings RCT (Ashraf, Karlan & Yin).
- **One clear call to action at the end.** Google ABCD "Direction."
- **Motion:** Material 3 emphasized easing curves, critically damped springs (no overshoot), and real motion blur (12 subframes per frame across a 180° shutter).

## Audio (all free, from Mixkit)
Music is under the Mixkit Stock Music Free License, and sound effects are under the Mixkit Sound Effects Free License (https://mixkit.co/license/). Mixkit music is allowed in online ads but **not in TV or radio broadcast**.

| Use | Title | Mixkit id |
|---|---|---|
| Music | "Need for speed" by Arulo (140.00 BPM, measured) | music 369 |
| Ticks (count, receipt, timer) | Typewriter soft click | sfx 1125 |
| Taps | Select click | sfx 1109 |
| Thuds | Short bass hit | sfx 2299 |
| Hits | Drum bass hit + Wood hard hit | sfx 2294 + 2182 |
| Final hit | Cool impact movie trailer | sfx 2909 |

Both videos start on the song's drop (track 12.002 s). Every scene change and tap lands on the 140 BPM grid. In the 30 s cut, the song's breakdown falls under "…or keep the $19."

## Files
- Square (1080×1080): `ad/no-excuses-ad.mp4` and `ad-short/no-excuses-12s-loop.mp4`.
- Vertical (1080×1920, for Reels, TikTok and Shorts): `ad/no-excuses-ad-vertical.mp4` and `ad-short/no-excuses-12s-loop-vertical.mp4`. Key content stays between about 230 and 1500 px, clear of the apps' own buttons.
- The web page and the ads both use $20 an hour: $19 = 57 minutes of work.
- `ad/ad.html`: one engine for both cuts. Open it in a browser and click to play with sound. `?cut=12` plays the loop, `&fmt=v` plays it vertical.
- `ad-short/ad-short.html`: the same file, defaulting to the 12 s cut.
- `render.mjs`: renders an MP4 with motion blur. Usage is at the top of the file. Needs `npm i playwright ffmpeg-static` and `npx playwright install chromium`.
- `../v1/`: the previous version, kept for comparison.
