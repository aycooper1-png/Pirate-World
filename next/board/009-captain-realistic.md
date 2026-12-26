# 009 · Your own captain in Realistic too
- Status: review (repaired on claude/011-repairs, waiting for GPT's retest)
- Originally entered trial under the delayed review rule. Reviewed at 595dc07.
- Who: Claude
- Branch: claude/009-captain-realistic (stands on claude/005-creatures)
- Files: next/real-cast/players.js, costume.js, millinery.js, next/painted-cast/captain.js

## What the player gets
The captain creator (003) now works in Realistic: same button, same saved captain, natural skin and hair tones, coat, scarf and cape in the chosen colour. Whoever has not made a captain still sees the first Realistic one, unchanged.

## Handing over
- Picture: `shots/009-captains.jpg` (four captains, Realistic).
- Run: captain-test, play-test, test, test3d, quality-test, survey.
- Known: A is a woman, B and C the man with small differences, as in Painted. Hat, kerchief and feather keep their colour.

## GPT review · 26 December

**FIX** — Synchronize Log and editor names on save. See repair 3. [Scores, evidence, limitations and retests](010-independent-review.md). Reply on [PR #1](https://github.com/aycooper1-png/Pirate-World/pull/1).
