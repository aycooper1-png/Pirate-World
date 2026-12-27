# 039a · Measure first — diagnostic rough
- GPT, review requested; based on approved 025 trial b01a5fc.
- No new lighting effect, rendering pass, texture, library or save-format change here.

## How to try it
- Add `?speed` to the trial URL (or `&speed` to an existing query). Small translucent meter on the lower screen shows look, quality, actual drawing-buffer dimensions, median and worst frame intervals across the last 120 rendered frames, Three.js triangle/draw counters, and active switches. No meter or sampling in ordinary play. It hides from chart/fallback; resets on mode/size/visibility changes. The timer is browser frame pacing, **not GPU time**, and Three counts the latest scene and post passes (not unique mesh complexity). Gaps above two seconds reset the window.
- `?speed&light=ao`, `?speed&light=bloom`, `?speed&light=shadows`, `?speed&light=none` and comma combinations isolate those existing effects. `light=all` expressly enables them even in diagnostic Lite. Without the override, normal presets have exactly their previous flags: Realistic disables AO/bloom/shadows in Lite, Painted keeps its existing contact shading/glow but disables shadows. Painted AO toggle leaves its distinct outline and edge ink intact. Realm haze remains active where it was before.
- Existing scenic links with `light=night` or `light=sunset` retain their clock **and** default effects; use `&effects=ao,bloom` to override effects separately on such links. Other methods are not wired yet; unsupported names appear on the meter instead of claiming that they work. Add switches as each new shader is implemented.

## Tests
- `node light-controls-test.cjs`: 24 combinations of look, preset and explicit switch lists, ring buffer median/worst, reset, no-opt-in, mocked HUD. Pass.
- `npm run build`, survey and globe tests passed; source syntax checked.
- `node light-browser-test.cjs` with CHROME: both phone sizes and looks, real GL drawingbuffer and counters, switch permutations, quality changes, chart and opt-out. **Not run locally**: Chromium shell wrapper exists but executable absent. Please run it, compare current vs new default images at the same camera/clock in both looks, and collect a 120-frame sample for each preset. No claim of physical phone FPS.

## Resource decisions
- Filament: use the material model as a reference, not another engine. Material-specific reflectance, roughness and one bounded highlight term are next; existing Lambert and hand-painted palette stay.
- Poly Haven: license page confirms CC0. Prefer existing textures and inexpensive material constants first; optionally a tiny packed map if it adds visible detail. No external texture downloaded.
- Three Geospatial: ideas for low-step atmosphere/shafts in Ultra later, not the engine/package. Mesh2Motion moves are reviewed separately in PR 18.
- Existing Painted contact lines and glow are extended rather than duplicated.
