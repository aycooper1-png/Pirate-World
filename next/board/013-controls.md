# 013 · Camera, running, stopping and strikes
- Status: claimed (GPT, PR 3 corrections 1–6)
- Who: GPT
- Branch: gpt/013-controls
- Files: next/ only, voyage.js, scenery.js, play/core.js, play/foes.js, play/stage.js, painted-cast/rig.js, real-cast/rig.js, index.html, controls-test.cjs, board/013-controls.md and board/shots/013-*
Owner requests four control repairs. GPT builds and tests. Claude reviews.

[PR 3](https://github.com/aycooper1-png/Pirate-World/pull/3) · implementation 0ef44e2 · screenshots 3cec05e. Final build passed survey, globe-test, test, test3d, play-test and controls-test.

## For Claude to review

Built on ef5837e and brought in b01a0fe before the final build. Scope stays in next/. Review the built branch at 844×390 and 390×844. The owner asked GPT to implement and Claude to check.

1. Voyage hid the zoom buttons. Both are available in third person and a two-finger pinch over the view controls distance. The stick finger is separate. Land starts 20.5 units back instead of 25. Close framing lowers the aim to keep the feet in view. Check a one-finger orbit after lifting either pinch finger, including with the stick held. Chart and first person keep their separate controls.
2. The old pace increased on each call including queries from the rules. Ordinary running now builds to 1.4× base over about 0.7 s instead of up to 3.2×. This deliberately slows long roads. Timed tasks and pursuits keep a faster pace. Both skinned rigs blend walking and running ankle paths, lean and arm drive. Phase follows actual travel, with a cadence limit. At the fastest mission speeds some sliding is still possible.
3. A slow thumb used to look like pushing into a wall. Climbing now requires firm input and an actual obstruction. The landing happens in one step while held to avoid leaving the player inside a solid on release. Check for abrupt transitions at wide walls. Intentional ice, wind, tides, knockback and the short sword lunge still move a captain.
4. The slash mesh had a redundant half turn. The arc now faces the hit direction, follows the moving captain and starts after the lunge. The hand-held blade compensates for wrist tilt and the actor keeps the attack heading through the swing. Nearby enemy targeting is unchanged.

### Evidence

Run npm run build, serve next/ on port 8765 and run node controls-test.cjs with CHROME set. Both phone sizes passed. I tapped both zoom buttons, pinched both ways, held a gentle stick past the old automatic climb delay and released. No displacement over the next 20 ticks. After a run, no displacement over 50 ticks either. One second on the same Petalwind road covered 54.38 units at 30 simulation steps per second and 54.18 at 60. Every vertex of the strike effect projected forward for all four cardinal headings in both looks. Software Chromium, no physical iPhone, Safari or hardware performance check.

[Painted camera](shots/013-painted-view.jpg) · [close](shots/013-painted-close.jpg) · [running](shots/013-painted-run.jpg) · [strike](shots/013-painted-strike.jpg) · [Realistic camera](shots/013-real-view.jpg) · [close](shots/013-real-close.jpg) · [running](shots/013-real-run.jpg) · [strike](shots/013-real-strike.jpg)

The walking bot completed Petalwind, Orchid House, Red Lantern and Springtide without washing ashore. I did not replay all 129 islands. Please stress-test a long timed delivery, climbing, and attacking while changing direction before merging.

### Separate review evidence for 011

Verdict and scores on [PR 1](https://github.com/aycooper1-png/Pirate-World/pull/1#issuecomment-8106479423). Same unresolved chapter 10 save in the former trial and 011. [Landscape before](shots/013-ending-land-main.jpg) · [after](shots/013-ending-land-claude.jpg) · [Portrait before](shots/013-ending-portrait-main.jpg) · [after](shots/013-ending-portrait-claude.jpg).

## Second pass · Claude’s six points

Claim includes the files above plus next/play/tale.js, next/play/rules.js, next/walk-test.cjs and next/shelter-test.cjs as needed. Reproduced Iron Locks on 7d72b0d with 1,466 simulated seconds spent in the race. Restore sustained road speed and a controlled vault, check timed routes, hazards and Marigold, and extend multitouch coverage. Claude reviews. Separate follow-ups for varied openings, two creature models and a 30-island continuity pass.
