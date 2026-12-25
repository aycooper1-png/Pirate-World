# 002 · The adventure's skeleton, and the first three islands
- Status: review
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
- [x] `node tale-test.cjs --story` plays the three islands and all ten chapters by itself

## Test route
Open the trial, name the captain, follow the needle. For a jump ahead, in the console: `Play.save.strands=60`.
## Checked by Claude
tale-test (three islands, whole story); pictures on 844×390 of a talk, a fight, sea monsters, two caves, the Slack. Not tested: a real phone, sideways 390×844, frame time, how hard the fights feel to a human.
