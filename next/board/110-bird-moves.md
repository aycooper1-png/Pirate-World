# 110 · Bird movements — GPT ready for Claude QC

Scope: ordinary crow and cliffcrow, original sculpted bodies, 10 articulated bones (body, hips, head, tail, shoulder/mid/tip on each wing); five motion clips, natural attack wind and swoop, perch/takeoff crossfade. No enemy balance/movement or other powers changed.

Rotations derived from [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app/tree/342da14956893dab0d2a4687588c2ce09f423e01) art/animation assets CC0; pinned blob SHA per clip in bird-data.js, reproducible tools/bird-moves.mjs. No source model/texture copied to the repository. Existing Pirate World sculptures and existing colors remain; fallback and detailed geometry get the same weights.

Review: `cd next; node bird-rig-test.mjs` (530 checks). Build `world.js` with build.sh after source reconciliation (not uploaded as a generated combined unapproved bundle). Serve port 8765; `CHROME=/path/to/chromium node bird-rig-browser.cjs` visits actual game on Painted landscape and Real portrait. The same visual rig on original sculpted meshes also runs in `bird-preview.html` after `npx esbuild tools/bird-preview.mjs --bundle --format=iife --outfile=bird-preview.js`; tap the five buttons to compare. Standalone preview does not change gameplay. Actual Painted landscape runtime both birds passed 40 poses each, both phone-size isolated previews rendered flap/glide/perch; Real portrait actual game test still running at submission. Physical iPhone and independent Claude verdict outstanding.

No trial publish until reconciled exact-head SHIP. Snake/spider/whole bear follow independently. Generated preview JS is local only.
