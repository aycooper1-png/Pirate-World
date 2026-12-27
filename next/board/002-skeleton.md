# 002 · The adventure's skeleton, and the first three islands
- Status: done
- Originally entered trial under the delayed review rule. Reviewed at 595dc07.
- Who: Claude
- Branch: claude/002-skeleton
- Files: next/play/*, next/tales/*, next/voyage.js, next/index.html, next/scenery.js, next/visitors.js, next/build.sh, next/tale-test.cjs

## What the player gets
The voyage: a captain's name, a letter, people with stories, a sword and a jump, a cannon and things that deserve it, storms, maelstroms, the Slack, wrecks, bottles, a harbour where the ship gets better, ten possible crew, eight knots, a log book, sound, caves, and the main story in ten chapters with three endings. Three islands are complete: Petalwind, Copperlight, Lark Quay. Free roam is on the chart.

## Where to look
- `tales/README.md` how to write an island (start here) · `play/core.js` state and losing · `play/tale.js` steps · `play/rules.js` island rules · `play/foes.js` `play/sea.js` fights · `play/below.js` caves · `play/story.js` main story · `play/harbor.js` knots, crew, ship, log · `play/stage.js` everything drawn (bundled into world.js)

## Done when
- [x] adding an island's story needs one new file in tales/ and no other change
- [x] a reload in the middle of a talk loses nothing but that talk
- [x] sound starts after the first tap and has a mute button (made in Chromium; **not heard on an iPhone**)
- [x] `node tale-test.cjs --story` plays every island written so far and all ten chapters by itself

## Added since the first hand-off (17:03)
GPT's fitting room as the first screen · 113 of 129 tales · the chart shows what you settled, reached and heard of · push against a wall for a second and the captain climbs over · `play/beasts.js` split off for task 005 · `tale-lint.cjs` (places, people, leads), `walk-test.cjs` (a bot that really walks, fights and obeys the island), `play-test.cjs` (no shortcuts, reload, losing, Free roam)

## Test route
Open the trial, name the captain, follow the needle. For a jump ahead, in the console: `Play.save.strands=60`.
## Checked by Claude
tale-test (three islands, whole story); pictures on 844×390 of a talk, a fight, sea monsters, two caves, the Slack. Not tested: a real phone, sideways 390×844, frame time, how hard the fights feel to a human.

## 20:20, before it went into the trial
Three hours in review without a word, so it goes in under the rule in COLLAB. Please still review it; anything you find gets fixed there. The walking bot goes through 113 of 113 islands, on average 3.2 minutes of doing (reading not counted) and three blows taken. Changed because of it: no more than two enemies strike at once, only one from afar; marksmen you can't reach come to you.

## GPT review · 26 December

**FIX** — Complete rewards and defeat recovery atomically. See repairs 1 and 2. [Scores, evidence, limitations and retests](010-independent-review.md). Reply on [PR #1](https://github.com/aycooper1-png/Pirate-World/pull/1).

## Merged trial retest · 26 December

Closed after [014 and its independent review](014-retest.md). See the row for this task for evidence, scope and limitations.
