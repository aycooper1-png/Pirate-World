# 038 · Bulwarkhand wet-stone polish

**Ready for independent trial review** · GPT · `gpt/038-bulwarkhand-wetstone` · requested after [#97](https://github.com/aycooper1-png/Pirate-World/pull/97).

The raised slabs have a wet-stone sheen, visible light turquoise edges and feet, and short-lived pale runoff falling on both faces. At most 12 geometry streaks per tall slab appear for 1.35 seconds. Their buffers belong to the slab and are disposed when it disappears. The rise timing and collision footprint stay as tested on the voyage branch.

Identical rainy-night Ravenport views at the standard camera distance from the trial `6cdc32a` and this branch.

- Painted 844×390 [before](shots/038-bulwark-wetstone-painted-base.jpg) · [after](shots/038-bulwark-wetstone-painted-after.jpg)
- Real 390×844 [before](shots/038-bulwark-wetstone-real-base.jpg) · [after](shots/038-bulwark-wetstone-real-after.jpg)

`npm run build`, `node bulwark-placement-test.cjs` and `node bulwarkhand-test.cjs` passed. With `next/` served, `CHROME=/path/to/chromium PORT=8765 SHOTS=/tmp/bulwarkhand node bulwarkhand-browser.cjs` passed both touch layouts on the before and after builds. The tests stage combat and arrival at the quay. Physical-phone performance remains unmeasured.
