# Web page

**App name:** No Excuses

## Headline
Cut your habit spending in half. No excuses.

## Subhead
Pick the habits draining your money, from one to five. Log every buy in seconds. Your weekly limit drops every four weeks, hit or miss, until you're spending half of what you started with.

**Trust line under the button:** Free · No account · No bank login · Data stays on your phone.

## The problem, in the user's words
"Honestly, I have no clue what I spend on pizza. I go two to four times a week, it's like twenty bucks each time, and it never feels like a lot, so I just don't add it up. Same with cash. I cut back once because the people close to me got on me about it, but nobody's doing that for pizza."

Shown next to two numbers:
- **$260–$600 a month.** The student's own estimate, and they can't say which end of the range is true.
- **43% of college students surveyed say they don't track their monthly spending.** Source: LendEDU, 2016 College Students and Personal Finance Study, 455 students: https://lendedu.com/blog/college-students-and-personal-finance-study. This is the only research claim on the page, and it was verified word for word.

## How the app helps
1. **You see the real number.** Spend the first four weeks just logging, so you learn what you actually spend instead of guessing.
2. **You feel the limit before you buy.** The app turns your weekly limit into "1 pizza buy left," and the resist button counts the buys you walk away from.
3. **The limit drops whether you're ready or not.** Every four weeks it falls by 10% of your starting number, until you're at half. Missing a target doesn't slow it down.

## Page sections, in order
1. **Hero:** the headline, the subhead, the "Start your plan" button, the trust line, and a phone mockup of Home with a live resist countdown. Two floating cards sit beside the phone: "You held off +$21" and "$19 pizza = 57 min of work" ($20 an hour, the same wage as the ad).
2. **The problem:** a dark section with the quote and the two numbers.
3. **How it works:** three steps (name your habits → log for four weeks → watch the limit drop) and an animated bar ladder: 100 (measure) → 90 → 80 → 70 → 60 → 50 (goal). The note under it: "Miss a block? The next one drops anyway."
4. **What's inside:** the resist button as a large tile, with a working demo. The demo clock shows the real 10:00 countdown at 60× speed (10:00 → 9:59 → …, about 10 seconds total), labeled as sped up. Then a 3 × 3 grid: buys left (with the pace warning), the accountability text (with a sample message including "Why:"), cost in hours, streaks and money kept, private by design, your why, and works with no signal (plus Undo).
   - **Mockup numbers must match the app's math:** Pizza "$22 of $54 left · 1 buy left" (about a $21 average), Cash "$30 of $36 left · 2 buys left" (about a $15 average).
5. **Why not a budgeting app?** A comparison table, "Typical budgeting app" vs. No Excuses: what it tracks, setup, when it helps, cash purchases, the plan, and buys you didn't make. It names no competitors and makes no claim about any specific product.
6. **Do the math:** sliders for buys per week, cost per buy and hourly pay. It shows the yearly cost, the hours of work, and what you'd keep at half. Everything is calculated in the browser.
7. **Questions:** bank connection, where the data lives, going over the limit, holidays, working without signal, logging the wrong amount, cost, and whether you need an app store.
8. **Final call to action:** "Start with the last one you bought," with the "Start your plan" button.

## What to do next
**Two paths:** "Start your plan" (a real setup) or **"👀 Try the demo"** (`../app/index.html?demo=1`, sample data already in week 7). The demo link is in the hero, under the final button, and in a FAQ answer ("Can I try it before I start?").

Open the app, name one to five habits and pick a Monday. The classmate test task is: log a pizza buy and find how many buys are left, in under 30 seconds.

## Look and feel
- **Tone:** direct and a little tough, like a coach, not a bank. Short sentences. No finance jargon and no exclamation points.
- **Colors:** an off-white background (#FAF7F2), near-black text (#1A1A1A), and one accent color: tomato red (#D7392B) for buttons, the "buys left" number and anything over the limit. Green (#1F8A4C) is used only for wins and "saved."
- **Font:** Inter. Headlines are heavy (900) with tight letter-spacing.
- **Layout:** two columns on desktop and a single column on phones. Sections fade up as you scroll.
- **Image:** a phone mockup built in code that matches the real app. No stock photos of people or money, and no pizza clip art.
- **Honesty rule:** no claim the page can't back up. Each research number links to its source. "Typical budgeting app" claims are general, never about a named product.

## Update (Nov 17)
- **Watch section** right after the hero: the 30-second vertical ad (`web/ad-vertical.mp4`, a 1.3 MB web encode of `media/ad/no-excuses-ad-vertical.mp4`, plus `ad-poster.jpg`) in a phone frame. It plays muted when scrolled into view and pauses when scrolled away, with Play/Pause and Sound buttons. Beside it: "$19 = 57 minutes of work · $1,976 a year · 10 minutes keeps the $19" and a "Try the demo" button. A caption under it says "Sample data · timer sped up · music: Mixkit."
- **Copy no longer says "two habits":** it's 1–5 habits throughout (hero, how it works, comparison, final call to action).
- **New tiles:**
  - "Your statement, decoded" (large tile with a sample breakdown)
  - "Up to five habits"
- **New comparison row:** "Bank statements: synced by logging in to your bank through the app" vs. "Optional: open a statement file. It never leaves your phone."
- **FAQ:**
  - "Does it connect to my bank?" now covers statement import.
  - Added "Can I track more than two habits?"
- **Wage matches the ad:** $20/hour, so $19 = 57 min. The calculator defaults to $20 (3 buys × $20 × 52 = $3,120 = 156 hours).

## Update (Nov 17, later)
**No new tiles.** Three existing tiles were rewritten so the page doesn't grow:
- "Accountability, one tap" → **"A report card, one tap"** (a link to a clean report card, no app or account needed, numbers inside the link)
- "Your why, front and center" → **"Your why, with a goal jar"** (the Monday "Move it?" prompt, only money actually moved counts)
- "Works with no signal" → **"Tap to pay, it logs itself"** (an iPhone Shortcut pre-fills Apple Pay buys, plus offline and Undo)

**The sample message** under the report card tile now shows the link-style message.

**New FAQ:** "Can it log my buys automatically?"

**New page `web/card.html`:** the report card a partner opens from the link.
