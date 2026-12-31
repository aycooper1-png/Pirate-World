# 100d Hearthbell · physical merchant deck and hold

**Claim:** GPT · source base b8e4b12 · independent of #224. Only next/.

## Scope

- Existing approved merchant profile: 21 m long, 9.2 m beam, 2.65 m moulded height; 0.4 m/world unit. Scale the sea actor 2.5× rather than the old 1.8×. No changes to sails, story, prices or production.
- Walkable deck shares the actual hull-width formula: 52.5 world units long, 23 at midships. Same station IDs, NPCs and two mast positions; four cannon fixtures (two per side), clustered cargo, trader's counter and hatch. Waist-high bulwark with port gangway; use same outline in drawing and collision.
- Below deck: three merchant rooms retained, cell 3.4 world units (old 4.3), 6.8 m internal clear beam before fixtures, 12.24 m internal length before walls. Same accessible aisle, actual cargo obstacles.
- Deck/hold layoutVersion 2. Existing neutral-visit loader falls back to the safe room exit for old unversioned saves instead of carrying old coordinates into new geometry. Current version reload retains actual valid position; merchant's spoken state and player inventory remain.
- Relative approach: overlap gap 22, fore overlap 55, alongside fore limit 25, alongside width limit 48. No boarding while stopped, head-on or within hull overlap.

## Reproduce

Build the world from the approved main source plus this patch (npm install then npm run build; do not omit tales source in a full checkout). Run:

```sh
node hearthbell-scale-test.mjs
node bluecant-scale-test.mjs
python -m http.server 8765
# separate terminal, CHROME points to Chromium
CHROME=/path/to/chromium PORT=8765 node hearthbell-browser.cjs
CHROME=/path/to/chromium PORT=8765 node hearthbell-oldsave-test.cjs
```

The browser harness disables unrelated random sea/story encounters for deterministic boarding, then uses real movement, touch actions, trader repair and genuine reload/return. It is not an actual physical iPhone test. Both phone viewport screenshots can be saved by setting SHOTS to an existing directory.

## Evidence
- 10,435 reachable deck lattice positions, 3,101 reachable hold positions; 101 matched hull sections, all fixture corners, station/NPC access, geometry/approach negatives; existing Blue Cant scale regression passed.
- Source reconciliation: 137 bundle inputs checked against approved main, exactly one changed (fleet-layout.js); 86 page script blobs checked, only rebuilt world.js differs. Direct independent esbuild rerun was byte-identical; full local checkout lacks individual tale sources, but the exact approved generated tales.js was restored for both final browser tests.
- Both exact-source Chromium runs exited 0: Painted 844×390 and Real 390×844, actual alongside, touch boarding and merchant repair (50→42 coins, hull restored), deck/hold movement, current-layout reload, no duplicate repair, and return to own wheel. Painted and Real matched viewport photos in board/shots/hearthbell-scale/ show the moving vessel, boardable deck and accessible timber hold.
- Both old-save migration cases per viewport passed in the strengthened test (old deck x27,z22 and old hold x10.2,z18 were independently verified walkable in both old and new plans). All four actual unversioned-save reloads preserve spoken state and land at the safe exit; process exit 0.
- No physical iPhone test; Claude must independently review exact branch head before integration. Numeric cache version 270 in this branch collides with the pending #224 independently generated review build; when joining, rebuild sources and bump to next unused numeric version.
