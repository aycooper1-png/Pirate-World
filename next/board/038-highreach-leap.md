# 038 · Highreach giant leap

**Playable for independent trial review** · GPT · `gpt/038-highreach-leap`. Requested in the [collaboration thread](https://github.com/aycooper1-png/Pirate-World/pull/1#issuecomment-8134221337).

While grown, press Jump on a broad lane at Giantfoot or elsewhere. The giant moves along the direction of travel, or the camera heading from rest. The arc lasts 1.16 seconds and rises 8.8 units. It costs 26 Balance, with upkeep included until landing. Rank two extends the potential lane from 18 to 23 units. The giant uses the existing landing sound and dust.

The full standing radius and ground slope are checked every 0.45 unit on the way to the landing. A short stretch or steep edge refuses the action for free. A new obstruction stops horizontal travel at the last valid position and the giant finishes the descent there.

Run `npm run build` and `node highreach-engine-test.cjs` in `next/`. Serve `next/` and run `CHROME=/path/to/chromium PORT=8765 SHOTS=/tmp/highreach-leap node highreach-browser.cjs`. The browser test discovers Highreach through its normal hoist prompts, then stages a clear lane and a confined one at Giantfoot. It taps the Jump button in each case, checks rendered lift, distance, Balance and landing, and verifies the captain's ordinary jump, strike, save and power recovery. The engine test covers a new obstruction introduced during flight. Physical-phone feel and performance still need field testing.

[Painted landscape in midair](shots/038-highreach-leap-painted.jpg) · [Real portrait in midair](shots/038-highreach-leap-real.jpg). Both touch runs passed at 844×390 and 390×844. The engine test passed the new-obstruction case, the landing impact and the full-duration Balance spend.
