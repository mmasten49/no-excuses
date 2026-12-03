# CLAUDE.md: Module 4 app

MGMT 342, Fall 2026. Matthew Masten's Module 4 project: **No Excuses**, a small phone web app that helps a college student track and cut spending on one to five habits they name themselves. Matthew's are pizza and cash purchases, and those are the public example used on the web page and in the ad.

## The map: which file holds what

| File | What it holds | What gets built from it |
|---|---|---|
| `README.md` | How to run the app, where each of the four graded pieces lives, and the decisions behind them | Nothing. Start here. |
| `problem.md` | Who has the problem, what it costs, how it's handled today, and how we'd know it's solved | Nothing. It's the reference for every other file. |
| `business-case.md` | The business case on one page: problem, proof, market, competition, risks, metrics | Nothing. It sums up problem.md and evidence.md. |
| `evidence.md` | Research with sources, survey results, my own statement check, behavior science, market, competition, risks | The business case |
| `solution.md` | What the app does, step by step, screen by screen, and what it does **not** do | **The app. This is the build file.** |
| `web-page.md` | The copy for the page that explains the app | The web page |
| `ad-script.md` | A 30–60 second commercial, scene by scene | The ad (Nov 19) |
| `app/` (`index.html` + `logic.js`) | The working app, built from solution.md. `logic.js` holds all the math. | n/a |
| `web/index.html` | The marketing page, built from web-page.md. Its button links to `../app/index.html`. It embeds `web/ad-vertical.mp4` and `web/ad-poster.jpg`, a small web copy of the vertical ad. | n/a |
| `web/card.html` | The weekly report card a partner opens from a shared link. It reads the numbers packed after "#" and uses `app/logic.js` to decode them. | n/a |
| `test-sheet.md` | The printable sheet for the Nov 17 classmate test. Its results go into evidence.md. | n/a |
| `no-excuses-links.txt` | The live links to the landing page, the app and GitHub | n/a |
| `media/ad/` | The motion graphic ad, built from ad-script.md (Session 25) | n/a |
| `survey-form.md` / `survey-form.gs` | The survey, as instructions for browser Claude or as an Apps Script | The Google Form |

## Rules for building
- **Build the app from `solution.md` only.** If something isn't in solution.md, don't build it. Ask.
- **"What it does not do" in solution.md is a hard limit.** Never add a feature that's on that list, or one that isn't written down.
- **Keep it tiny.** The app has to run in a phone browser on its own computer. No accounts, no server and no paid services. It costs $0.
- **When files disagree,** stop and point out the conflict. Don't pick a side.
- **Never invent numbers, survey results or research.** If something is missing, leave it blank and say so.

## Key dates
- **Nov 10:** problem.md, evidence.md and solution.md drafted, and the survey sent.
- **Nov 12 (Thu):** survey answers are due. The agent builds the first version from solution.md plus the survey answers.
- **Nov 17:** a classmate reads the web page and tests the app. web-page.md has to be done before then.
- **Nov 19:** the ad gets produced from ad-script.md (done: `media/ad/no-excuses-ad-vertical.mp4`).
- **Dec 11, 11:59 PM:** the final build is due, as one .zip of this folder (app, website, video, business case).
