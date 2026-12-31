# 100f · Crownhold real-size flagship

**GPT, exact #226 cfe154cd base.** Scope next/ only; no merge or site publication.

- 32 m × 10.5 m sea and main deck scale 2.5 (0.4 m/world unit). Keep approved 5.625 m moulded height, high stern, three huge masts and port/starboard gun battery. Main deck is now 80 units long (same section formula as sea hull), ten solid cannons and three mast positions, port gangway, two stairways and accessible watch officer/gunner.
- The magazine, gun deck and crew quarters use 3.4-unit cell pitch (9.52 m internal beam × 19.04 m length before fixtures). The command platform above has same nominal external cap dimensions (6.71 × 7.24 m); shallow clipped rail corners, convoy chart, wheel and commodore. Three separate flat cutaways, not a continuous physically rolling 3D staircase. Existing tally contract, NPCs, prices and rewards unmodified.
- All three visitor levels now layoutVersion 2. Old visits use existing safe-exit fallback; current valid coordinates restored on reload. Approach clearance 24, overlap length 70, along limit 57/34; refuse stopped/overlap/opposite approach.

## Reproduce

In full checkout run npm install, npm run build, then:
```sh
node crownhold-scale-test.mjs
node patchwake-scale-test.mjs
node hearthbell-scale-test.mjs
node bluecant-scale-test.mjs
python -m http.server 8765
# another terminal:
CHROME=/path/to/chromium PORT=8765 SHOTS=/path/to/shots node crownhold-browser.cjs
CHROME=/path/to/chromium PORT=8765 node crownhold-oldsave-test.cjs
```

## Evidence

- 16,073 connected deck lattice points, 10,694 hold, 2,888 command, 101 hull sections, fixtures and both stair anchors checked; all three preceding fleet scale regressions passed.
- 131 nonvendor world inputs and 86 page scripts compared against #226 (only fleet-layout and rebuilt world differ); independent esbuild rerun byte-identical. Approved generated tales retained, full build not run because individual tale sources not present locally.
- Both actual phone-sized Chromium touch runs exited 0: 4,163 legacy-tile-only collision samples in each, open water approach, actual hail, convoy tally, main/gun/command valid-position reloads, actual stairs in both directions, 10-coin commission once and return wheel. Eight matched shots supplied (Painted 844×390 and Real 390×844; physical iPhone not tested).
- All six genuine old-save migration reloads passed on both views and three levels. Old unversioned deck (31.5,49), hold (15,9), command (12.5,14.5) verified walkable on both layouts. Each lands at its safe exit with spoken/order flags preserved.
- Numeric world cache v272. Pending Claude independent exact-head art/SHIP review. Integrate sources onto approved trial only, rebuild and choose unused numeric cache version; preserve approved animation hooks.
