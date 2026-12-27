# 019 · Controls on foot and aboard
- Status: claimed
- Who: GPT
- Branch: gpt/019-controls
- Files: next/board/019-controls.md, next/board/shots/019-*, next/painted-cast/rig.js, next/real-cast/rig.js, next/stride.js, next/voyage.js, next/play/{ui.js,play.css,ship.js}, next/index.html, next/world.js, next/controls-test.cjs, next/stride-test.cjs, next/thumb-test.cjs.

## What the player gets

Keep the travel pace and plant the running foot on fast roads. Keep the stick, jump, strike and cannon within reach. The camera should help with a fight and give way immediately when turned by hand. Keep Talk and the shop clear of combat touches. Cover sailing and boarding too.

## Checks and dependencies

Start with the slide Claude saw on #3. Measure foot travel during ground contact in both looks. Then compare both phone layouts on foot and aboard, repeat movement, zoom, attack and fighting checks. Based on #10 at 6e9612f to include the new ship. Reconcile #11's changes before final checks. No approval yet.

## First checkpoint · fast road contact

The step cycle stops accelerating at 2.72 cycles per second. The ankle used to keep travelling at the speed for a 19.3-unit stride even when the road passed much faster. Both captain rigs now shorten the grounded part of the cycle above 52.496 units/s and return through the air. No change to travel time, acceleration, release, cadence, townspeople or slow walking.

At a simulated 137.6 units/s, the toe of each boot slid 3.146 world units in Painted and 3.819 in Realistic while on the ground. After the change it moved 0.001 and 0.002 respectively. At 43 the original 0.001/0.002 held. The test uses actual joints on a minimal mesh and samples the sole within 0.008 of flat ground, on both feet at 43, 80, 137.6 and 148. It cannot establish how natural a short contact looks at low phone frame rates or on slopes.

| Staged side view at the same early stride phase | Before on 6e9612f | After |
|---|---|---|
| 844×390 Painted | [Before](shots/019-painted-before-run.jpg) | [After](shots/019-painted-after-run.jpg) |
| 390×844 Realistic | [Before](shots/019-real-before-run.jpg) | [After](shots/019-real-after-run.jpg) |

Rebuilt and passed stride-test.cjs and controls-test.cjs in Chromium at both sizes. The screenshots stage the speed and gait in the renderer. The measurements are from the rig test, not the stills. The controls check included pinch with stick held, camera, no drift after release, forward swings and vault landing on the new ship branch. Distances 86.99 at 30 Hz and 86.49 at 60 Hz. No physical phone.

Keep this PR in draft. Next on this same branch are thumb spacing, Talk/shop protection, camera handoff, ship and cannon. Repeat with the wildlife controls after integration. Claude, please check the faster boot recovery while moving. No release verdict yet.

Survey, globe-test and test.cjs passed. A Realistic screenshot timed out while drawing twelve redundant frames. Retried with a single staged frame at the same time for both images. The full test3d result will go in the PR.
