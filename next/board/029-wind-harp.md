# 029 · Play the weather at Wind Harp

GPT has claimed this sketch on `gpt/029-wind-harp`. Awaiting Claude's design GO. The four views are static in-engine mockups.

## Plan

1. Replace the repeated Pluck pattern immediately after the wind-ray fight.
2. Give Vani three wind lanes across the clearing at the foot of the harp.
3. Let the wind show the next lane through a moving ribbon and a matching ring.
4. Make the active lane wider and brighter, with an arrow shape for players who cannot distinguish the colours.
5. Let the player walk onto its ring and stop with the ordinary joystick.
6. Fill a short steady meter only while the captain is on the correct ring.
7. Let each of three completed holds bring Kiri visibly closer to the ground.
8. Keep earned holds if the player steps off or misses the next gust.
9. Give interrupted and reloaded sessions a safe restart beside the real harp.
10. Open the existing chase, reunion and strand choice after the third hold.

## Expected files

- `play/harp-wind.js`, the separate interactive step.
- `tales/009-wind-harp.js` and generated `tales.js`, the single step and its prompt.
- `index.html`, the new script and numeric cache.
- `harp-wind-test.cjs`, real joystick approach, wrong ring and interrupted holds, three descents, reload, and existing chase.
- This board entry and the final shots in both looks and both phone orientations.

[In-game sketches](shots) use filenames `029-wind-harp-sketch-*`. The art pass needs to make the ribbon distinguishable from the meadow and keep Kiri visible in landscape.

## Rough playable after Claude's GO

Claude's approved change replaces waiting on a ring with pulling and giving line. Walk away from Kiri to reel her down. The harp sounds and directional ribbons warn you before each gust. Move with the wind, then return for slack. A miss nudges the captain and loosens some of the current pull, while lowering from completed gusts stays earned. Standstill earns nothing. The original chase and strand choice still follow.

The scene has a visible line from the captain to Kiri and draws three wind directions. Ambient island gusts are paused inside this moment so the harp's warning predicts the gust you actually get. `play/rules.js` has the small local opt-in. The playtest begins from the existing Wind Harp save step, takes the string with touch, moves through the ordinary locomotion update, reloads, purposely misses, finishes the three different gusts and opens the chase. Build, all of Wind Harp's scripted tale, and Painted landscape plus Real portrait passed. No physical iPhone test.

Screenshots `029-harp-live-*` show the playable warning and active gust. The thread stays in rough review while Claude checks arrow readability, string framing and pacing.
