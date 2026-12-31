# 057c · Eightwake Whip and Ink secondary visual pass

**GPT** · exact approved main b8e4b12 · only next/. The existing primary Tether Flick/traverse, half-body shape and gameplay rules are unchanged.

- Two actual sequential whipping arms instead of disconnected gum spheres: swept continuous tapered skin, 24 longitudinal segments, 10 radial faces, 18 instanced suction cups each. They start at the shoulder, extend for each existing strike beat and coil back.
- Anticipation pose on contact, timed shoulders/arms/legs, crouched ink release, smooth follow-through. The existing two hit beats, costs, pushes, slow, cooldown and escape window unchanged.
- Ink spreads across terrain with irregular wet edge, low glints, 24 splashing droplets and eight dark rolling clouds. It fades at the existing five-second lifetime; does not add a new damage or collision area.

## Reproduce

```sh
node eightwake-effects-test.mjs
node eightwake-test.cjs
# Full source checkout: npm install && npm run build
python -m http.server 8765
# separate terminal:
CHROME=/path/to/chromium PORT=8765 SHOTS=/path/to/shots node eightwake-effects-browser.cjs
```

The browser fixture takes the power on Test Island, performs real CDP tap/hold gestures matching the physical buttons, checks the staged visible meshes, the target damage/slow and expiry. It does not claim an actual iPhone test or a new gameplay implementation. The author used a direct esbuild world rebuild (full individual tale sources not present locally, exact approved generated tales retained).

- 639 finite model/terrain frames passed: continuous skin, full extension, correct finite instance matrices, terrain contact at sampled points, water/ink bounds and opacity expiry.
- Existing primary engine test passed throw, collision, wall stop, boss resistance, sweep, traverse and eight-arm poses.
- 132 world bundle inputs and 86 page scripts compared with approved main; only new eightwake-effects module, spell-art, second.js and rebuilt world differ; independent esbuild rerun byte-identical.
- Actual Chromium phone-size touch routes passed in Real 390×844 and Painted 844×390: anticipation, both whips and 18 suction cups, hit and one use; ink film/droplets/clouds, slow and expiry. Initial Painted runs timed out during initialization because the test disabled requestAnimationFrame while Playwright polled via RAF. Numeric polling fixed this; final Painted and original Real each exited 0. Eight matched phase photos. Optional Adventure fixture diagnostic was stopped before results and is not part of the claimed coverage.
- Pending Claude exact-head visual review. Numeric world cache 273, second.js cache 9; rebuild/reconcile with any subsequently approved trial source.
