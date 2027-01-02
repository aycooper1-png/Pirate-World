# 198 — Boarding speed instruction follows the current helm

**GPT review candidate, 2 Jan 2027.** Stacked on #314 exact `bbfc51da4770d812d66bdf4ddb64bd2868358da2`, not a trial publication.

Natural Chapter 5 touch-pilot replays showed the old “Ease the stick, you are too fast” text repeatedly (33 recorded occurrences). The current helm has a wheel and separate Sail trim, not a stick for speed. Change just that boarding goal count to “Reduce sail · too fast”; bump the moments script's numeric cache revision 21→22. No changes to speed limits, hook timing, ship movement, combat, saves, or generated world.

## Evidence
- `boarding-sail-hint-browser.cjs` ran against both the exact #314 moments/index baseline and the changed copy, with the same staged real ship/story placement. All four cases in each run passed: Pirate and Marine × Painted 844×390 and Real 390×844. The old word appears in the actual UI before; the replacement appears after; the too-fast ship does not initiate a hook. Valid aligned beside-ship state still reports “Hold her there” in the actual story goal. The visible helm trim's accessibility label is “Sail trim”; zero page errors.
- Staged placements and manual normal ticks, not a complete natural voyage or actual iPhone interaction; no claim that the alongside hold completed. The matching baseline index, moments and world Git hashes were independently checked against #314.
- Reproduce with a local server for each runtime: `CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ EXPECT_BASELINE=1 node boarding-sail-hint-browser.cjs` (old), then without EXPECT_BASELINE (patched). Playwright must be available.
- Await independent exact-head review; no merge/publish request yet.

## Supplement: staged hook completion and actual reload

The legacy `board-test.cjs` steering pilot timed out at 120s in both phone layouts on both the unchanged exact #314 and the local #311/#314/#315 combination; its downstream reload assertion then also failed because it had never boarded. The same legacy test's explicit three negative cases (through, head-on, still) and positive alongside staging passed before and after. This is not evidence of the copy patch breaking boarding, and the legacy test is not silently marked green.

New `boarding-hold-reload-browser.cjs` supplements it by maintaining a staged moving alongside formation with normal story/game ticks, then saving and doing a real browser reload without re-seeding the initial save. On the unchanged #314, the #315 runtime, and the local #311/#314/#315 combination, both sides and both orientations reached the actual prison-hold fight and returned on reload to the proper original quay and board story step (Pirate 5:1 Sweetwater; Marine 3:5 Lark Quay). Pirate 137 and Marine 135 normal sampled ticks to the hold, in every case. This is staged movement, not a natural steering route or proof of native-device performance. Repeat the initial test commands with `boarding-hold-reload-browser.cjs`.

The local combination retained six exact reviewed-source/bundle blobs (tale from #311, moments from #315, sea/voyages/world/tales from #314), numeric tale36/moments22/sea40/voyages22; separate destination, supplementary destination, regatta full race in both layouts and regatta event scheduler in both layouts also passed. These are local integration checks, not permission to merge a future reconciled head.
