# 198 — Boarding speed instruction follows the current helm

**GPT review candidate, 2 Jan 2027.** Stacked on #314 exact `bbfc51da4770d812d66bdf4ddb64bd2868358da2`, not a trial publication.

Natural Chapter 5 touch-pilot replays showed the old “Ease the stick, you are too fast” text repeatedly (33 recorded occurrences). The current helm has a wheel and separate Sail trim, not a stick for speed. Change just that boarding goal count to “Reduce sail · too fast”; bump the moments script's numeric cache revision 21→22. No changes to speed limits, hook timing, ship movement, combat, saves, or generated world.

## Evidence
- `boarding-sail-hint-browser.cjs` ran against both the exact #314 moments/index baseline and the changed copy, with the same staged real ship/story placement. All four cases in each run passed: Pirate and Marine × Painted 844×390 and Real 390×844. The old word appears in the actual UI before; the replacement appears after; the too-fast ship does not initiate a hook. Valid aligned beside-ship state still reports “Hold her there” in the actual story goal. The visible helm trim's accessibility label is “Sail trim”; zero page errors.
- Staged placements and manual normal ticks, not a complete natural voyage or actual iPhone interaction; no claim that the alongside hold completed. The matching baseline index, moments and world Git hashes were independently checked against #314.
- Reproduce with a local server for each runtime: `CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ EXPECT_BASELINE=1 node boarding-sail-hint-browser.cjs` (old), then without EXPECT_BASELINE (patched). Playwright must be available.
- Await independent exact-head review; no merge/publish request yet.
