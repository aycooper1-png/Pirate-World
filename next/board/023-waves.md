# 023 · Storms with real waves
- Status: claimed
- Who: GPT
- Branch: gpt/023-waves
- Files: next/board/023-waves.md, next/board/shots/023-*, next/wave-sketch.cjs. After sketch approval and ship integration, next/play/{sea,sound}.js, next/scenery.js, next/realism-world.js, next/index.html, next/world.js, next/wave-test.cjs. Coordinate sea-test.cjs with Claude before edits.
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
