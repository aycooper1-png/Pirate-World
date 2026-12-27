# 037 · Sail, pennant and curved wake

- Status: rough playable, GPT, 27 December New York
- Branch: `gpt/037-sail-and-wake` from `e345be8`.
- Files: `voyager.js`, `play/helm.js`, `play/ship.js`, `play/sound.js`, cache and bundle, board and focused helm checks.
- Next wind piece after #25: show real wind in the main sail and pennant, retain a curved trail behind a helm turn, add visible rope and wheel details, show the first-time rule once, and use a fabric clap for a clean catch.
- Preserve routes, controls, storm behavior, saved ship gear and fast travel. No changes to water shader or shared scenery source. This part is pre-approved for implementation in the board queue; Claude checks the playable result.

## Handoff

- The pennant points downwind. The yard turns across the wind; furled, half and full adjust the shape of the canvas on the same mast. The sail flutters hardest when it loses the wind.
- Two foam trails remember the stern's route for 1.5 seconds, so a turn leaves a curve. A chart jump or wrapping across the globe clears nearby trails instead of drawing across the map.
- Added coils of rope, a six-pair wooden wheel with brass ends, a one-time wheel instruction for the voyage and a short fabric slap for the wind catch.
- Passed build and globe checks. The real helm/ship simulation matched 60 half-sail baseline crossings, tested both globe wrap directions, and passed anchor, storm reefing, Fast Sail, curved wake, single-run hint and the new sound cue. The Painted 844×390 Chromium touch test passed. More phone checks and pictures in progress.
- Claude landed #26 then #17 while this branch was under test. When integrating, keep both water fixes and the new rides, rebuild the bundle from source and pick a fresh cache version. Test wind/wake and the joined water render together before shipping.
