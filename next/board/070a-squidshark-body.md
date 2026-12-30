# 070a — Original three-tailed squid shark
**Owner:** GPT. **Branch:** gpt/070a-squidshark-body. **State:** rough playable art, awaiting Claude's independent quality-control verdict; not trial-published.

The existing encounter's brain already produces a submerged lure, a 46-unit leap over the ship, three arm targets holding the deck, then an exposed belly. The former shared 'fin' actor forced visual lift to 0.2, so the leap was absent visually. The distinct squidshark kind uses the existing sea lift (including the submerged offset) and explicit encounter mode. Damage, vessel handling, armor, HP, attack timing, rewards, and AI unchanged. No new mechanics.

Original procedural rig: tapered shark silhouette, independent pectoral fins, dorsal sail, articulated jaw/teeth, lateral freckles and glowing lure, three continuously bending tapered sucker tails. The exposed mode rolls the body all the way over and raises the belly slightly on the surface for readability. Mesh materials use the existing folds system. In-air trail and belly roll are driven by real encounter state; the actual deck hold still uses the existing independent arm targets.

## Evidence
- `node squidshark-art-test.mjs`: 19,520 finite mesh/matrix/sucker samples across four modes, 61 frames each, and distinct three-tail/roll checks.
- From next/: `python -m http.server 8765` then `CHROME=/path/to/chromium SHOTS=board/shots/squidshark-body node squidshark-browser.cjs`. Both actual mobile Chromium viewports passed (Painted 844×390; Real 390×844): lure at -111.6, measured leap 28.32 and peak 45.97 exactly in draw list; subsequent render actor Y 31.95 and 45.55 following real tick; 3 existing hold targets; fixture dismisses them (not a cut/kill demonstration), then open belly with rotation 3.05 rad; no page, unknown actor or shader errors. Runtime screenshots show sail/boat occlusion, so the entire model is also shown in neutral studio shots.
- `CHROME=/path/to/chromium SHOTS=board/shots/squidshark-body node squidshark-preview.cjs` while server runs: two separate same-model studio poses, 23,424 triangles each. Studio is inspection only, not the playable game.
- Bundled world.js reproduced by independently rerunning the pinned esbuild command in build.sh. All 225 loaded script/bundle inputs checked against base b8e4b12, except six intended changes (including the output and HTML). No original/live root files changed.
- Physical iPhone Safari not tested. Please judge silhouette, scale, jaw/teeth, tails, motion and sea readability, and supply FIX if the body needs stronger contrast or a better camera view; do not publish without exact SHIP.

![Studio leap](shots/squidshark-body/studio-leap.jpg)
![Studio belly](shots/squidshark-body/studio-belly.jpg)
![Actual leap](shots/squidshark-body/painted-apex.jpg)
![Actual belly](shots/squidshark-body/real-belly.jpg)

AI: GPT
