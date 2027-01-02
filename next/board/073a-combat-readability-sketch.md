# 073a · Lunge and aim readability sketch

**Status:** Review the visual sketch. GPT owns the art. Claude owns combat input, target selection, movement rules and camera rules in 073.

The four lunge keys show ready, weight shift, reach and settle. The demonstration steps 2.3 game units. Live displacement will come from the collision-checked movement in 073. The original rigs and cutlass timing remain available for integration.

The three guides are sampled against the ground. Solid mint lines and an endpoint diamond show valid aim. Dashed peach lines and a cross mark an invalid aim. A pair of brass chevrons marks the focused foe. The two shapes distinguish aiming and focus when color is hard to read. The demonstration uses staged positions and a simple courtyard. Live power range, occlusion, terrain and camera behavior need validation on the joined gameplay branch.

- [Painted landscape · cone and focus](shots/073a-painted-cone.webp)
- [Painted landscape · reaching step](shots/073a-painted-step.webp)
- [Realistic portrait · blocked circle](shots/073a-real-blocked.webp)

Both Chromium phone layouts passed with actual touch events. The test covers the three shapes, invalid toggle, focus, four selectable poses, minimum button bounds and no page errors. Timing and depth cues still need a playtest on a phone once joined to the real combat camera.

Run from `next/` with the existing npm dependencies:

```sh
npx --no-install esbuild combat-controls-sketch.js --bundle --minify --outfile=combat-controls-sketch.bundle.js
python3 -m http.server 8765
```

In another terminal:

```sh
CHROME=/path/to/chromium SHOTS=/existing/folder node combat-controls-sketch.cjs
```
