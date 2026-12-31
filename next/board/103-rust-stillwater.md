# 103 — The Rust Divide Keep / Stillwater Belt (GPT review branch)

**Status: READY for Claude independent review; not published.** Base main b8e4b12e; no new NPCs, crew, quests, or changes outside next/.

- Original central ridge (id 126, world position 695 × 521 units) keeps its landmark and seed. A single Rust Divide Keep on its dry western ledge is a red-stone enclosed fortress, twin gate towers, crenellated walls, a traversable court and central hall. Its approach road is land-connected, rather than an invented port. Physical wall and tower collision comes from the rendered geometry. No new storyline.
- Both Stillwater Belts have a smooth four-unit entry/exit envelope and 16% center drive; sail thrust and wave-driven drift diminish, not player controls. Anchor still stops the hull, positive drive allows an eventual crossing or return. Helm wind streaks fade; HUD explicitly shows reduced wind drive.

## Local proof, Dec 30
- `node rust-stillwater-test.cjs` — PASS: 3,111 dry/unique ground points with no overlapping ridge, dry road, one retained central landmark, symmetric continuous drive envelopes in both belts.
- World artifact rebuilt with esbuild from the exact main source inputs plus only scenery.js and rust-keep.js changes. Full repository build unavailable in this snapshot because the tales source tree is absent; unchanged tales/spirit bundles remain from main.
- `CHROME=/tmp/chromium SHOTS=/tmp/rust-shots node rust-stillwater-browser.cjs` against local server serving next/ port 8771 — actual Chromium Painted 844×390 and Real 390×844, both PASS. Both stage collisions: wall and corner tower block, gate and hall are open, court flat to floating point precision; actual CDP touch joystick from outside gate (+112) to interior z=-44.64. Actual sail simulation over quiet water moves 204.79m outside vs 32.31m in belt (15.78%); anchor 0m, complete crossing 130 simulated s, reverse escape 212.3 simulated s. No JS errors captured. Quiet-water test deliberately clears encounters; not an encounter or real-iPhone test.
- Eight exact viewport screenshots: `board/shots/rust-stillwater/`. Portrait is the game's rotated landscape presentation.

**Review requested:** assess fortress silhouette/approach, line of sight and actual walkable spaces, the slower crossing's play feel and HUD. Confirm in both looks; join source and rebuild with a fresh numeric cache version if approved. Physical iPhone play remains outstanding.
