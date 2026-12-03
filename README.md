# No Excuses

**Cut your habit spending in half. No excuses.**

MGMT 342, Module 4 · Matthew Masten · Fall 2026

No Excuses is a phone web app for one problem I have myself. I spend money on a couple of habits every week (for me, pizza and cash buys) and I never add it up. The app measures what you really spend for four weeks. Then it gives you a weekly limit that drops 10 points every four weeks, hit or miss, until you're spending half.

**Why this fits my career field:** I'm headed toward starting my own business or working with a startup. This project is the founder's loop on a problem I live with: find a real problem, prove other people have it, build the smallest product that fixes it, then sell it with a website and an ad.

**Live site:** https://mmasten49.github.io/no-excuses/web/index.html

---

## The four pieces

| Piece | Where it is | Start here |
|---|---|---|
| **Web app** | `app/` | `app/index.html` (add `?demo=1` for sample data) |
| **Website** | `web/` | `web/index.html`, built from `web-page.md` |
| **Video** | `media/ad/` | `media/ad/no-excuses-ad-vertical.mp4` (30 s, 1080×1920) |
| **Business case** | the top folder | `business-case.md` (one page), then `problem.md` and `evidence.md` |

They tell one story. The problem in `problem.md` is the persona on the website and the $19 pizza in the video. The demo opens on the same data the video shows.

---

## How to run the app

The app is plain HTML and JavaScript. There is nothing to install, no account and no server, and it costs $0.

### Option 1: open it from this folder (easiest)
1. Unzip the folder.
2. Double-click **`index.html`** in the top folder. It opens the website in your browser.
3. Tap **Try the demo** on the website, or open **`app/index.html`** directly.

Tested in Microsoft Edge. The app uses only standard web features, so Chrome, Safari and Firefox should work the same way. Your data is saved in the browser on that computer.

### Option 2: run it on a local server (to use it on your phone)
From the top folder, with Python installed:

```
python -m http.server 8000
```

Then open **http://localhost:8000/** on the computer. To try it on a phone on the same Wi-Fi, open `http://<your computer's IP>:8000/` on the phone.

### Option 3: the live version
https://mmasten49.github.io/no-excuses/web/index.html. On an iPhone, open the app in Safari, tap Share, then **Add to Home Screen**. It then opens full screen from its own icon, like an installed app.

### Try the demo in 30 seconds
1. On the website, tap **Try the demo**. The demo uses sample data, so you don't need to set anything up.
2. On the Home tab, tap **+ Pizza** and type **19**.
3. Tap **Save $19**. The Pizza card now says **"Last one this week"**: 1 buy left.

To start a real plan instead, tap **Start for real** in the demo bar, or open `app/index.html` without `?demo=1`. The setup preselects **next Monday** on purpose (an honest start), so Home shows a countdown until then. To log right away, pick **this week's Monday** on the setup screen.

---

## What the app does

- **Measures first.** Block 1 (weeks 1–4) only logs. That total becomes your starting number.
- **Drops the limit.** Each 4-week block after that allows 90%, 80%, 70%, 60%, then 50% of the start. A missed block doesn't pause the drop.
- **Shows buys left, not just dollars.** "1 Pizza buy left" is easier to act on than "$35 of $54."
- **The resist button.** "I want one. Help me wait." starts a 10-minute wait and counts the buys you walk away from.
- **Cost in hours of work.** $19 at $20 an hour is 57 minutes.
- **Up to five habits,** each with its own plan, plus a **Habits tab** for adding, editing and deleting them.
- **Bank statement import.** Load a CSV or PDF statement. It finds your habit buys and doesn't double-count the ones you already logged. Try it with `test-data/sample-statement.csv`.
- **Accountability.** Send a weekly report card link to a friend. The numbers ride inside the link, so no server ever sees them.
- **A goal jar.** It only counts money you say you actually moved.
- **Auto-log links** for Apple Pay through the free iPhone Shortcuts app. They fill the form, but nothing saves without your tap.
- **Private.** Everything stays on the device. Backups export to a file.

The full screen-by-screen spec is in `solution.md`, and what the app deliberately does **not** do is listed there too.

---

## The video

| File | What it is |
|---|---|
| `media/ad/no-excuses-ad-vertical.mp4` | **The commercial.** 30 s, 1080×1920, for phones (Reels, TikTok, Stories). |
| `media/ad/no-excuses-ad.mp4` | The same 30 s ad, square 1080×1080. |
| `media/ad-short/no-excuses-12s-loop*.mp4` | A 12 s cut that loops seamlessly, square and vertical. |
| `media/v1/` | The first versions, kept so you can see what changed. |
| `ad-script.md` | The script, scene by scene. |
| `media/ad/CREDITS.md` | The source for every claim on screen, plus the music and sound licenses (Mixkit, free). |

The ad was built as an animated web page (`media/ad/ad.html`) and rendered frame by frame to video. Every cut lands on a beat of the 140 BPM track. The only statistic on screen ("43% of students don't track it") is sourced on screen. The sample data and the sped-up timer are labeled. There are no fake stats or fake urgency.

The website plays a smaller copy (`web/ad-vertical.mp4`) inside a phone frame.

---

## The business case

- **`business-case.md`**: the whole case on one page.
- **`problem.md`**: who has the problem, what it costs (guessed at $260–600 a month; measured at about $410–420 a month, ~$5,000 a year, ~250 hours of work), who else has it, how it's handled today (memory only), and the exact test for "solved."
- **`evidence.md`**:
  - research with sources, rechecked Dec 3, and what each one does and doesn't prove
  - the survey (3 responses)
  - **my own card statement run through the app** (16–18 pizza charges, $262–272 in 31 days, about 4 trips a week: more often than I guessed, at a lower price)
  - the behavior science behind each feature, including where it pushes back on the 10-minute wait
  - the market (19.66M US students) and the competition (YNAB, Monarch, Copilot, Rocket Money)
  - the risks, how it could make money, and the metrics that would prove it works

Supporting files: `survey-form.md`, `survey-form.gs` (the Google Form), and `test-sheet.md` (the classmate test script).

---

## How it was built: the decisions that are mine

I used Claude Code agents to build it. The calls below are the ones that shaped it:

- **The problem is mine.** The pizza and cash numbers are my own spending.
- **The schedule fits my week.** Weeks run Monday 8 AM to Monday 8 AM. Blocks are 4 weeks, not calendar months. There's one skip per block for break weeks like Thanksgiving.
- **Tough love.** I first asked for a missed block to repeat, then changed my mind: the limit drops anyway. It forces me to be better.
- **Accountability comes from my own history.** I already cut my cash spending in half once, because my dad and my best friend kept on me about it. That's why the report card and the resist button exist.
- **I cut a feature.** "Danger times" (warning you at the hours you usually buy) was planned, then cut. People don't log at the exact moment they buy, so the times would be wrong.
- **I rejected the first version.** It looked cheap, was pizza-only, and had no way to trust the saved history. It was rebuilt with tabs, saving you can check, undo, and any habits you name.
- **The ad is persuasive but honest.** I asked for maximum persuasion. It uses only real levers (cost in hours of work, the yearly total, "…or keep the $19") with nothing invented.

### Timeline
| Date | Step |
|---|---|
| Nov 10 | Problem, evidence plan and solution written. Survey built and sent. |
| Nov 12 | First app and website. Rebuilt the same day after my review. Resist button, cost in hours, accountability text. |
| Nov 16 | Survey results logged. Demo mode for the classmate test. Ad v1, then v2. |
| Nov 17 | Classmate test. More than two habits, statement import, ad on the website, auto-log, goal jar, report card. |
| Dec 3 | Final check of all four pieces. See below. |

---

## Testing (Dec 3, 2026)

- **End-to-end, from this folder and on the live site.** It opens the website, plays the video, opens the demo, logs $19 and confirms "Last one this week." It also checks that the save survives a reload, all four tabs, the logo back to the website, and the report card page and its buttons, at phone width. **28 of 28 checks passed** in both places, with no console errors and no sideways scrolling.
- **A real setup at laptop width (1280 px),** as a grader would do it. It clicks "Start your plan," names two habits, starts next Monday (Home shows the countdown) or this week (it logs a $6 buy and checks the buy survives a reload). **14 of 14 checks passed,** with no errors.
- **Video files.** All four decode with no errors: 30.00 s and 12.00 s, with sound. Frames were checked across each cut, and the 12 s loops start and end on the same frame.
- **Earlier rounds (Nov 12–17):** unit tests for the math, statement import and hostile report card links, plus a crawl that tapped every button on 17 screens and found 0 dead ones.

## Folder map

```
module4-app/
├── index.html          opens the website
├── README.md           this file
├── business-case.md    business case: one page
├── problem.md          business case: the problem
├── evidence.md         business case: the evidence
├── solution.md         the app spec (the app is built from this)
├── web-page.md         the website copy (the site is built from this)
├── ad-script.md        the video script
├── test-sheet.md       the classmate test
├── survey-form.md/.gs  the survey
├── app/                the web app (index.html, logic.js, icons, offline support)
├── web/                the website, the report card page, the web copy of the ad
├── media/              the video files and the files they were made from
└── test-data/          a fake bank statement to try the import with
```
