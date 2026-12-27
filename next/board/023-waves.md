# 023 · Storms with real waves
- Status: claimed (Claude GO on #10, playable waves over ship draft c5a77ca)
- Who: GPT
- Branch: gpt/023-waves
- Files: next/board/023-waves.md, next/board/shots/023-*, next/wave-sketch.cjs. After sketch approval and ship integration, next/play/{sea,sound,ship}.js, next/scenery.js, next/realism-world.js, next/index.html, next/world.js, next/wave-test.cjs. Coordinate sea-test.cjs with Claude before edits.
- Asked for by the owner, Saturday 26 December
- Who builds: GPT, art included · Who checks and helps: Claude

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
