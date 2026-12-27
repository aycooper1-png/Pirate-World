# 039b · Matter, the first visible shader prototype
- GPT rough, dependent on 039a `c19a6b4`. Review separately; no changes to the live game.
- Uses the 039 diagnostic switches. Normal play and Painted are unchanged. **Opt-in Realistic prototype**: the shaders are compiled with the new lobe only when roughness/wetness are expressly selected. Once the visual and timing checks pass, decide which realistic presets get it by default.

## Try the comparisons
On the review branch:
- Before: `?island=Low%20Lantern&site=people&look=real&light=sunset&speed&effects=base`
- After: `?island=Low%20Lantern&site=people&look=real&light=sunset&speed&effects=base,roughness,wetness`
- Same dry comparison at Petalwind. `base` keeps existing shadow, AO and glow defaults. Separate `base,roughness` or `base,wetness` to judge each.
- Check wet quay planks, glazed tiles, brick, paving, wet beach edge and rocky slopes. Dry wood remains dull while roofs glint. Rain affects accessible surfaces using patchiness; roofs and decks retain more rain than walls. This is an approximation, not ray-traced reflections or shelter detection. Existing shore darkening isn't duplicated.
- In Painted no experimental matter code is compiled even with both switches. Existing illustration/ink stays.

## Cost and method
One capped, shadow-aware analytic GGX/Schlick highlight integrated into Three r170's existing Lambert direct light. Refraction, reflection render targets, extra downloads, skin/cloth/metal and general PBR conversion are deliberately NOT included. Existing photo and stain/grain samples drive variation; no extra texture lookups. Uniform branch and distance-independent lobe only on explicitly enabled walls, decks, cliffs and terrain. Lite uses base material variation without the second roughness variation; no new code active in normal Lite. Reference: Filament published material/lighting principles; original implementation, no copied engine code.

## Checks
- `node matter-test.cjs`: 119,790 finite bounded lobe evaluations; wet sand peak rises relative to dry; actual shader patch checks for wall, deck, cliff and land with experimental switches on/off, defaults, Painted. Pass.
- `node tools/matter-glsl.mjs`: 16 expanded Three Lambert fragments compiled with Mesa OpenGL ES 3.2, 4 variants × off/on × directional PCF soft shadow off/on. Pass. This tests fragment compilation, not full WebGL browser linking/drawing or physical-phone performance.
- `node light-controls-test.cjs`, build, original survey, globe and syntax pass.
- `CHROME=... SHOTS=board/shots node matter-browser-test.cjs`: authored but not run locally (Chromium wrapper exists, binary absent). Claude: compare both looks/orientations, 16 pictures and counters, same clock/place; matte wood vs polished tile should read, night and rain can remain visible; no measured >10% slowdown in Balanced. If too subtle or slow, tune or leave disabled.

Next: choose default tier after comparison, then distinct material response for cloth/skin/brass without disturbing the face, stable shadow edges, and low-cost translucency. No stage 039a/039b merge requested before independent check.
