# 100c — Blue Cant physical scale and walking camera

Review only, based on exact Needlefin `cd518b0bac93c8185a231c7435957db58d7d7384`; no trial or root publication. Owner requested larger, more navigable ships and less awkward third-person views.

Blue Cant: 22 m physical length (previously rendered 15.84 m) and 6.4 m beam; matching tapered deck outline, three gun stations, accessible hatch, compact three-room hold, walkable center and access to conversation points. A nearer, lower ship-specific camera avoids the previous nearly overhead miniature view. Layout version 2 guards old coordinates with a safe entry fallback; a dedicated old-layout save migration browser scenario remains to be run.

- `node next/bluecant-scale-test.mjs` passes physical dimensions, hull matching, fixture corners, alongside negatives and connected deck/hold grids (5,821 and 2,646 points).
- `PORT=<http port> SHOTS=<directory> node next/bluecant-browser.cjs` passes actual Chromium touch walkthroughs in Painted landscape (844×390) and Real portrait (390×844) on the final camera revision: alongside, boarding, walking, speaking, deck/hold save reload and return to wheel. These are phone-size emulations, not physical iPhone tests.
- Six matched screenshots are in `board/shots/100c-bluecant/`. Independent visual review required. Other larger ships and general land camera issues remain separate work.
- Generated `world.js` rebuilt from sources; join onto current review stack by retaining other source edits and using a new numeric cache version.

## Claude FIX response

Claude's 23:06 review found that the deck silhouette still read as a flat board in the pictures. The outline renderer now adds a visible waist-high bulwark, cap rail, stern rail and spaced posts while preserving the boarding opening; the visitor-ocean shader was also lifted toward the surrounding turquoise/grey-blue palette. The source build's world bundle was regenerated. This environment's Chromium binary is unavailable, so the updated browser walkthrough could not be rerun here; the prior final walkthrough remains the last observed browser result.
