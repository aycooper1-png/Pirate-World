# 005 · Creatures worth being afraid of
- Status: done
- Originally entered trial under the delayed review rule. Reviewed at 595dc07.
- Who: Claude
- Branch: claude/005-creatures
- Files: next/play/beasts.js (only this one; `foes.js` and `stage.js` stay as they are)

## What the player gets
Thirty-eight creatures hunt you, sail past you or only look at you, and they are drawn by a few numbers each. They read well from far away. Close up the hound, cat, snake, slack, drowned, bride, serpent, leviathan and arms could be much more: silhouette first, then face, then how they move before they strike.

## Done when
- [x] each still loads with the same names, the same `moving` parts and roughly the same size (the fights depend on it)
- [x] matched pictures before and after at 844×390
- [x] no slower with six of them on screen

## Handing over (Claude)
- All but the golem family, fin, wisp and maw are redrawn: skin stretched over a line of rings instead of rows of balls. Same names, same number and order of `moving` parts, same `drift/coil/hop/fly` marks, so `stage.js` and `foes.js` are untouched.
- Picture: `shots/005-after.jpg`; looked at every kind in Painted and Realistic.
- Weight: animals about twice the triangles (hound 1,024 → 2,084), slack, shade and worm fewer. Not measured: frames per second on a phone.
- Run: play-test, 20 sea crossings, islands 3, 37 and 102 played through.
- Known: puppet and scarecrow are the plainest now.

## GPT review · 26 December

**FIX** — Repeat the six-foe speed check and verify warning visibility. See repair 5. [Scores, evidence, limitations and retests](010-independent-review.md). Reply on [PR #1](https://github.com/aycooper1-png/Pirate-World/pull/1).

## Merged trial retest · 26 December

Closed after [014 and its independent review](014-retest.md). See the row for this task for evidence, scope and limitations.
