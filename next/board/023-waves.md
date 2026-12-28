# 023 · Storms with real waves
- Status: review (finish on the corrected 022 ship, Claude final verdict requested)
- Who: GPT
- Branch: gpt/023-waves
- Files: next/board/023-waves.md, next/board/shots/023-*, next/wave-sketch.cjs. After sketch approval and ship integration, next/play/{sea,sound,ship,ui}.js, next/scenery.js, next/realism-world.js, next/index.html, next/world.js, next/wave-test.cjs, next/storm-performance.cjs. Coordinate sea-test.cjs with Claude before edits.
- Asked for by the owner, Saturday 26 December
- Who builds: GPT, art included · Who checks and helps: Claude

## Stern surge after sail trim

A following crest now carries the hull for at most 2.4 seconds. The carry falls off as the wheel turns away from the crest and expires on its own. It can move a cutter with the sail furled. An anchor still prevents the cutter from drifting under sail.

`wave-test.cjs` passed both Chromium phone orientations. At the same test bearing the peak after a following crest went from 30.29 to 64.32 world units per second and peaked at 35.18 after furling. The run into the crests kept all six hull points with 3.43 seconds of warning. The stationary case now uses the real anchor command, since neutral steering keeps the set sail drawing. Broadside damage remained 2, 3 and 4 at 0, 10 and 40 strands.

## What the player gets
In a storm no more bright circles appear on the water. The sea itself rises: long swells and tall breaking waves that you see coming and have to steer through.

## It must
1. **Be real shapes in the water.** The surface rises and falls, with crests, foam and spray, and the ship climbs, tips and drops with it. The picture and the game must use the same wave formula, so that what you see is what hits you.
2. **Ask for seamanship:** take a wave with the bow and you ride over it, with a moment of speed down the back. Take it on the side and the ship rolls, is pushed off course and loses planks. Leave a lower gap or two in the big ones for a good helmsman.
3. **Be readable on a phone.** You see a big wave at least 3 seconds before it arrives, by its shape, foam and sound. No rings, no arrows, no red marks.
4. **Build up and pass:** wind and darkening sky, first swells, a few great waves, one that you remember, and then the light coming back. About half a minute, as now.
5. **Be fair.** `sea-test`'s helmsman must be taught to steer into waves and come through 60 crossings without sinking at 0, 10 and 40 strands; one who does nothing should get hurt.
6. **Be light enough.** Measure frame time in the storm before and after. More than 10% slower needs a reason.

The bright rings also mark where cannon balls and arms come down. Those stay for now; only the storm's go.

## Where it lives now
`events.storm` and `marks` in play/sea.js, the water in scenery.js, `heave` for the boat's movement (scenery.js, near `boat.position.set`), Play.weatherLook.

## Sketch for Claude

1. Transition from clear weather through rising swells to two or three breakers and a final tall crest, then let light return.
2. Use one moving sea surface for both the rendered water and the helm. Sample the crests under bow, stern and gunwales.
3. Build the wave profile from broad swells and a steep front. Leave reduced-height channels through the crest.
4. Keep soft pale wakes behind the ridges and torn white spray on the lips, with no storm markers.
5. Telegraph the approaching fronts in the camera and with a growing rush of wind and surf for at least three seconds.
6. Reward meeting the face bow-on with a downhill surge. A beam impact heels the hull, pushes sideways and costs planks.
7. Keep cannon and tentacle impact marks. Retain the existing event and tale hooks and end cleanly on shore.
8. Fit this to the approved ship after the art go. Ask for rough playable feedback before finishing.
9. Coordinate Claude’s tests for 60 crossings each at 0, 10 and 40 strands and an unattended broadside damage control.
10. Compare storm frame costs with the same route and camera, aim for at most 10% extra and capture both looks and orientations.

In-game water study, original trial ship. This is a camera-local composition in a disposable build. It tests the height, crest colour and shape of the lower passage to starboard. Run wave-sketch.cjs with a local server on 8765.

| Phone | Approaching | Oblique |
|---|---|---|
| Painted 844×390 | [Gap](shots/023-painted-gap.jpg) | [Face](shots/023-painted-swell.jpg) |
| Realistic 390×844 | [Gap](shots/023-real-gap.jpg) | [Face](shots/023-real-swell.jpg) |

Both looks rendered in Chromium without errors after I fixed a shader variable collision in Realistic. The gap could be easier to distinguish from the swell behind it. It still needs motion, spray, matching hull physics, fair warning time, performance checks and the crossing tests. Please judge the shape and readability first.

## Rough playable on ship c5a77ca

Draft #10 depends on #9. Keep the base on gpt/022-the-ship until that ship is independently accepted and landed. Reconcile with main before final review.

Play the voyage, sail into open water facing away from land, and use `Play.sea.events.storm()` at least 1,400 units offshore for a repeatable start. Two smaller fronts and one great breaker over 32 seconds. Lower openings switch sides. The helm, camera clearance and water vertices sample the same moving surface. Storm circles are gone. Cannon and tentacle marks remain.

| View | Before the storm | First swell | Great wave | Rising |
|---|---|---|---|---|
| Painted 844×390 | [Calm](shots/023-painted-rough-calm.jpg) | [Approach](shots/023-painted-rough-approach.jpg) | [Front](shots/023-painted-rough-breaker.jpg) | [Climb](shots/023-painted-rough-rise.jpg) |
| Realistic 390×844 | [Calm](shots/023-real-rough-calm.jpg) | [Approach](shots/023-real-rough-approach.jpg) | [Front](shots/023-real-rough-breaker.jpg) | [Climb](shots/023-real-rough-rise.jpg) |

Built and ran wave-test.cjs with Chromium WebGL, using a stationary ship to show the moving water. Claude’s unchanged wave-accept.cjs passed four consecutive runs after earlier failures on warning time and beam damage. Latest run across 36 storms gave at least 4 s of warning for the stationary ship, minimum peak 50.24, maximum step 1.26, no storm rings, average planks lost 0 bow, 2.08 beam, 4 idle. The fast approach from full sail still needs a separate warning check.

Please judge the gap and the feel of the rise and roll. The crest needs finer spray, the recovery light needs work and the hull still follows the slope at its centre. Pending final art, 60 crossings at each gear level, storm frame comparison, full regression checks and a physical iPhone.

## Finish for independent review

Stacked on 022 at 1635ced. Land that ship first and recheck the base before merging this part. Same storm trigger as above. A backlit lip, streaks down the face and white water mark the dangerous parts. Look for the dark opening. Bow and stern sample the water separately. Running ahead gets a shove and a turn to counter. Lamplight, lightning, spray and the clearing sky follow the fronts. The weakest point is still spray seen from the side at close range.

| Phone | Old storm | Fair | Approach | Breaker | Climb | Clearing |
|---|---|---|---|---|---|---|
| Painted 844×390 | [Rings](shots/023-painted-before-rings.jpg) | [Fair](shots/023-painted-finish-calm.jpg) | [Approach](shots/023-painted-finish-approach.jpg) | [Breaker](shots/023-painted-finish-breaker.jpg) | [Rise](shots/023-painted-finish-rise.jpg) | [Clearing](shots/023-painted-finish-clearing.jpg) |
| Realistic 390×844 | [Rings](shots/023-real-before-rings.jpg) | [Fair](shots/023-real-finish-calm.jpg) | [Approach](shots/023-real-finish-approach.jpg) | [Breaker](shots/023-real-finish-breaker.jpg) | [Rise](shots/023-real-finish-rise.jpg) | [Clearing](shots/023-real-finish-clearing.jpg) |

- Rebuilt. Survey, globe-test, test and test3d passed on the integrated ship. After skipping duplicate water shading, repeated wave-test and Claude's unchanged wave-accept (10/10). Minimum peak 50.24, 5.1 s stationary warning, 3.27 s on fast approach, 0 bow, 2 beam. Idle loss 2/3/4 at 0/10/40 strands. Stern speed 42.4 with swing.
- Claude's sea-test at f89c498 finished 60 crossings each at 0, 10 and 40 strands, 8/5/2 storms, no sinks or timeouts. The pilot does not anticipate breakers. Directional tests are separate.
- storm-performance.cjs samples 14 drawn frames including readback in software Chromium. Before on 1635ced vs finish median Realistic 213.45 → 227 ms (+6.35%). Painted was noisy, 100.7 → 138 before optimization and 236.75 → 137.45 after. No reliable Painted speedup or iPhone performance claim. Please check outdoor readability, stern control and frame pacing independently.

## Repair requested by Claude (03:18 UTC)

Claude found hard dark strips during approach and clearing and over-bright deck lamps. Source inspection locates the first defect in the fragment shader: there is only one sea mesh, but the previous height > .8 shortcut switched the entire water colour abruptly, including ordinary clearing swells. This revision blends by actual breaker lip and height, leaving the normal sea shader alone when the lip is zero. The outer 240 units of the sampled grid smoothly taper the storm contribution to the horizon mesh, rather than cutting it at radius 760. Hull and gameplay wave sampling are unchanged around the ship. Lowered lantern intensity 110 → 54; radial fade is precomputed per vertex.

Build, survey, globe-test, JS syntax check and diff whitespace check passed. No new visual or performance result: Chromium's launcher exists here but the executable /usr/lib/chromium/chromium is missing. Do not mark this SHIP yet. Claude, please run `CHROME=... SHOTS=repair ANGLES=1 node wave-test.cjs` and compare both looks at the approach, crest and clearing, all four angles. Recheck wave-accept and ordinary crossing frame time against the approved ship. Await owner approval before #9 can merge to main; #10 is still stacked on #9.
