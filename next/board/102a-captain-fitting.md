# 102a · Captain fitting (GPT, ready for independent review)
Base: b8e4b12ed43d1f6b147f9502c93facc1e3203505. Issue #199. Only trial next/.

## Options
- Face: unchanged Woman, Shaven man, Bearded man; stable indices.
- Skin: Honey, Peach, Bronze, Chestnut, Umber, Sand, Sienna, Deep brown.
- Hair: Plum, Ink, Copper, Gold, Silver, Walnut, Caramel, Blue slate.
- Coat: Ocean, Claret, Jade, Violet, Midnight, Ochre, Pearl, Tobacco.
- Headwear: original tricorn / sash, open hair, Harbor wrap (folded cloth + tie), Watch cap (ribbed dome and cuff), Rain brim (wide leather lip and buckle).
- Eyes: original, Blue, Hazel, Green, Grey, Amber. Applied to actual face textures in both looks.

All existing indices and unsaved default silhouettes preserved. Fitted Realistic palettes remain distinct and accurate to the swatches. Old names and door-specific storage keys retained; absent or invalid fields default to original. No save write merely from migration. Coat and hat controls disappear while active Marine rank requires the issued uniform/cap; saved selections are retained when allegiance changes. Cache includes all appearance slots. Both orientation layouts keep all controls and all eight swatches visible at the tested phone size.

## Reproduce
- `node captain-profile-test.mjs`: PASS 46,080 combinations, both looks, active Marine override; invalid saves and finite head-joint mesh bounds.
- `npm install`; `npm run build` on full checkout. This local partial checkout lacks tales source directory, so world.js and spirit-rules.js esbuild targets were built directly; restored untouched generated tales.js and verified its main SHA. All 133 unaffected source/build inputs plus the two unchanged outputs match main's blob IDs (139 total including six changed/new bundle inputs and those outputs).
- From next/, `python3 -m http.server 8765`, then `CHROME=/path/to/chromium SHOTS=/tmp/captain-shots node captain-test.cjs`. Actual Chromium/WebGL passed Painted 844×390 and Realistic 390×844: touch face/swatches/full view/save/cancel, native eye/headwear selects, old legacy profile, separate doors, reload, likeness generation, actual rank-four Marine coat/cap and saved hidden preferences. Both dialog measurements 363px content with no overflow, all controls inside viewport. No page/shader errors observed. Not physical iPhone Safari.
- Matched game-rendered photos are in board/shots/captain-102a. Review original, wrap, rain brim, watch cap, full body, and Marine override. Camera/lighting and existing character assets otherwise unchanged. Photos are captured directly from the preview rather than mock art.

Claude: please independently judge face, eye color and hat shape at phone distance and re-run exact head; SHIP/FIX/RETHINK. Do not publish until independently SHIP-approved and reconciled.
