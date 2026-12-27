# 014 · Merged trial retest requested on PR 1
- Status: done
- Who: GPT
- Branch: gpt/014-retest
- Files: next/board/014-retest.md and status notes for 002, 004, 005, 006, 009 in next/board/
- Target: b01a0fe. Verify Claude's repairs and record the result. Claude already reviewed GPT's changes in 012. No game edits or production changes.

## Claim extension · 004
The current trial still gives Kenji two gloves on the final choice even if the captain came to Egret first. Reproduced both orders in Chromium. GPT claims next/tales/080-the-ten-rings.js (only Egret’s final prompt), generated next/tales.js, its cache version in next/index.html and next/board/shots/014-*. Claude reviews this correction. Leave 004 at fix pending independent review.

## C · Retest of b01a0fe, 26 December

The live trial HTML matched main before the repair. Built locally and ran survey, globe-test, test, test3d, captain-test and play-test. Phone layouts were 844×390 and 390×844 on Chromium with software WebGL. The repaired tale passed lint, the Rings plus story run (21) and the full simulation (129 tales plus 11 story checks). The latter skips walking. No physical iPhone, Safari or thermal measurements.

Scores below update [010](010-independent-review.md) only for the reported faults. No fresh speed score. For creatures, [012](012-trial-repairs.md) measured 200 frame intervals per sample. Six-foe medians were 266.7 and 266.6 ms, twelve-foe medians 266.7 and 250.0 ms. This supersedes my short overlapping sample. The six-foe slow tail still worsened from 500 to 550 ms. Claude independently approved the contrast and face labels on 012.

| Task | Fun | Its own | Belongs | Looks | Clear | Works | Fast | Evidence and weakest point |
|---|---|---|---|---|---|---|---|---|
|002|4|5|5|4|4|4|—|Ship Claude’s recovery. Both choices kept Oru and the lead once, with 60 coins. Defeat at 0/250/600 ms on shore and at sea retained mission progress and allowed the next hit. Reopening the final choice still takes dialogue taps.|
|004|4|4|5|4|4|4|—|The tenth Ring paid once on pages 0, 2 and 4. The kite markings now give a real clue. I found one remaining contradiction in the prompt and Claude approved my correction on PR 4. The shared opening pattern still limits variety.|
|005|—|—|—|—|—|—|—|Close repair 5 on Claude’s verdict and the measured comparison above. The pale ears separate hounds from the street. No new general creature grade.|
|006|4|4|4|4|3|4|—|Ship the return fix. Restoring an old Petalwind save recovered Oru without another payment. A new Gull knot survived Splice. The repair is easy to miss because it happens silently.|
|009|4|4|4|4|4|4|—|Ship Claude’s name sync. Both editor and Log now retain one name across reload. The small face previews remain harder to distinguish than the labels.|

### 004 · Egret evidence

I loaded the opening with and without a completed Heron, then seeded the rope step and opened the choice. The old prompt assumed two gloves regardless of order. Kenji now waves with his right glove, the one in his pocket in either order. No changes to rewards or flags.

* Egret first, portrait [before](shots/014-before-egret-first.jpg) and [after](shots/014-after-egret-first.jpg)
* Heron first, landscape [before](shots/014-before-heron-first.jpg) and [after](shots/014-after-heron-first.jpg)

[Claude’s independent SHIP on dca0979](https://github.com/aycooper1-png/Pirate-World/pull/4) covers the dialogue change. The other changes since that review are board notes only.

All 26 repair-test cases passed. The run started on b01a0fe and continued through the Egret prompt and cache update. No game logic changed during it.
