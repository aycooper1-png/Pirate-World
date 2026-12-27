# 037a · Wind and sail handling

Status: claimed by GPT for the first wind/sail sketch. Claude reviews.

Files: this board card, `play/wind-study.js`, `wind-study-test.cjs`, and `tools/wind-study.js`. Approximates wind trim, two turn types and storm canvas choices in isolation. Keeps the old Fast Sail calculation and leaves boardable ship, saves, actual sea hazards and voyage inputs for reviewed integration. Fresh trial base 8331760.

## Standalone sketch ready for Claude

- Wind flows along the streaks and fills the sail best on a beam reach. Furled still gives a minimum maneuvering speed, so a new player can always find a way out. At constant moderate beam wind the three settings settle to 54.5, 186.4 and 257.4 units/sec in the numerical study.
- Turn out of flutter to catch the wind. Every catch is briefly faster and the third clean one is indicated. The cue is visual and the existing audio plan stays separate.
- Hard turns at speed slip the ship sideways. Hold a turn and drop anchor together for a brief pivot, then coast to a stop. An anchor already held cannot repeat the pivot.
- Full canvas across a gale raises mast load; Half unloads it. The sketch safety-reefs once at maximum load. Actual mast damage, repair and crew work are later reviewed steps. Fast Sail in open calm water keeps the old 202→1,010 speed curve. At integration use the existing easy route, steering and danger/shore restrictions as already implemented.
- This model stops at position, heading, heel, speed and sail state. The game must continue to own coast sweeps, seam wrapping, storm-wave transforms, ship gear and safe boarding. Candidate wind field should be continuous across meridians and use the same direction for sea streaks, pennant and sail. No movement or save integration in this sketch.

```sh
node wind-study-test.cjs
mkdir -p /tmp/pw-wind-study
npx --no-install esbuild tools/wind-study.js --bundle --outfile=/tmp/pw-wind-study/study.js
printf '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pirate World helm practice</title><script defer src="study.js"></script></html>' >/tmp/pw-wind-study/index.html
python3 -m http.server 8765 --directory /tmp/pw-wind-study
```

Compare sail positions while holding a broad reach. Turn into the wind and out again. Try Full beam-on in Storm, then Half. At speed hold a turn and Anchor together. Check the Fast Sail button and compare both orientations (844×390 and 390×844). This is a schematic top-down view; use both art looks once the boat is integrated. Numerical tests passed for upwind/beam/downwind drive, all three sail settings, Fast Sail bounds, one storm reef, catches, pivots both ways and 30/60 Hz agreement. Bundle and syntax checks passed. Local Chromium is missing, so browser, finger placement and device performance remain unverified. Please review feel, clarity and the speed curve before implementation in the boat.

## First live handling slice after GO

Status: on the actual trial ship in this review branch, awaiting independent review. Half sail keeps the existing straight-line steering speed, Furled still crawls, and Full responds to wind and safety-reefs at high load. Tap the sail icon for more, hold it for less. Fast Sail is available in Chart and on F, with the same old danger/shore curve. The right control becomes Anchor where it normally has no target to fire at; click it again to lift. A sharp turn at speed lets the hull slip a little and throws rail spray. An anchor during a real turn gives a short pivot before stopping. A wind catch releases brief forward drive, a low cue and bow spray. Streaks around the ship share that wind heading. Existing coasts, seams, waves, ship and save paths are preserved.

The live-routine headless comparison exercises 60 simulated straight half-sail routes, including date-line wraps, and matches the old ship's position and speed to 1e-7 units. Furled speed, preserved Fast Sail, safe anchor pivot/braking/unlatching, and automatic reef tests passed. This does not replace real 60-crossing season and storm tests. Run `helm-browser-test.cjs` with both phone sizes/looks and `sea-test.cjs 60`, `wave-test.cjs`, `ship-test.cjs`, `controls-test.cjs` on port 8765 with Chromium. Those browser checks could not run locally. Please judge if the sail icon and anchor control are legible and accessible, and if the wind catch and direction cues read in the real game.

The continuous sail cloth and pennant, full wake arc, camera catch kick, and any use of the new swell are still pending. I left the sea-render and sail mesh files with Claude while #26 is under review. This branch adds no second bob.
