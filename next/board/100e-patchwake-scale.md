# 100e Patchwake · physical salvage deck and hold

**Claim:** GPT · exact #225 base 2641f29e · only next/ · not a trial merge.

- Match the existing damaged two-mast vessel's approved 24 m overall length, 8.6 m beam and 0.4 m/world-unit scale. Sea actor scale 2.5; 60-unit deck shares the exterior hull section formula, six cannon positions, mast positions and hull outline. Preserve broken rig, exterior list, original salvage contract, NPCs and prices.
- Physical obstacles include broken mast and fallen yard (solid), paired cargo and waist-high rail with a port entrance. Keep a connected walking route to the captain, cargo and hatch. The visitor deck remains a level cutaway (not a physical rolling/listed deck) as in the earlier fleets.
- Compact three-room hold uses 3.2-unit cells and the same cargo lashing objective. Both layout versions 2; existing migration takes old unversioned saves to a safe exit, preserves story state. Same-version safe coordinates retained. Relative approach refuses stopped, opposing and overlapping hulls.

## Reproduce

From a full source checkout, npm install and npm run build; then:
```sh
node patchwake-scale-test.mjs
node hearthbell-scale-test.mjs
node bluecant-scale-test.mjs
python -m http.server 8765
# separate terminal; use an existing SHOTS directory
CHROME=/path/to/chromium PORT=8765 SHOTS=/path/to/shots node patchwake-browser.cjs
CHROME=/path/to/chromium PORT=8765 node patchwake-oldsave-test.cjs
```

## Evidence

- 8,353 reachable deck positions and 2,632 hold positions on a quarter-unit lattice; 101 matching hull sections, all fixture corners, six cannon fixtures, solid fallen yard and broken mast, stations/NPC/hatch access, approach negatives. Hearthbell and Blue Cant scale regressions also passed.
- Exact #225 comparison: 137 nonvendor bundle inputs (only fleet-layout changed), 86 page scripts (only world changed). Generated world via esbuild; approved generated tales.js retained byte-for-byte. Local checkout lacks separate tale sources, so full npm run build was not executed.
- Actual Chromium touch walkthroughs in Painted 844x390 and Real 390x844 each exited 0: 2,820 legacy-tile-only collision samples, genuine alongside, salvage offer, obstacle, deck and hold reload, cargo lashing, one-time payment, return to own wheel. Six matched shots in board/shots/patchwake-scale. Full deck cutaway tends to look distant in portrait; closer zoom/third-person camera remain separate review concerns.
- Old unversioned save coordinates deck (27,29) and hold (9.6,18) independently verified clear in both old/new plans. All four actual unversioned-save reloads passed (both views and levels), safe exit and spoken/order state; exit 0.
- No physical iPhone test. Claude visual/independent SHIP pending. World cache v271; reconcile numeric cache and rebuild if joining the pending animations.
