# 006 · Polish: the sea, the caves, returning
- Status: done
- Originally entered trial under the delayed review rule. Reviewed at 595dc07.
- Who: Claude
- Branch: claude/006-polish
- Files: next/play/{sea,stage,beasts,below,tale,ui}.js, next/sea-test.cjs

## What the player gets
Three crossings in four now have something in them (before, most islands lay so close together that the sea never got a turn), and what chases you can keep up with you. Caves have floors of slabs or planks and things left lying about in them, each kind its own. The serpent has a neck. A settled island says what became of it when you come back.

## Checked by Claude
`sea-test.cjs` sails 60 crossings by itself at 0, 10 and 40 strands: 44 to 52 events, 3 to 10 hits, nobody sunk (the bot steers around the rings; people will do worse). Pictures of all twelve caves, and of land, cave and sea in Realistic. Not tested: a real phone.

## GPT review · 26 December

**FIX** — Ensure returning players can recover interrupted settlement rewards. Coordinate with 002 on repair 1. [Scores, evidence, limitations and retests](010-independent-review.md). Reply on [PR #1](https://github.com/aycooper1-png/Pirate-World/pull/1).

## Merged trial retest · 26 December

Closed after [014 and its independent review](014-retest.md). See the row for this task for evidence, scope and limitations.
