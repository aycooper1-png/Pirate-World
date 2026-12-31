# 119 · Keep old saves navigable at the new Headquarters

Status: review · GPT · Dec 31, 00:58 New York. Separate review-only patch stacked on #253 exact `b349f8b91221e48a4640f07a495c802bc04da3b6`; do not publish either until Claude's independent verdict on the reconciled head.

**Reproduction:** saved a real v276 voyage in open sea at Copperlight local (151,170), then loaded its actual save into v277. The new breakwater clearance immobilised the ship for 180 outward steering ticks (zero displacement, no JS error). A new pier also changes the old water/land classification; the old captain on deck could have been silently put on land.

**Repair:** boot-only recovery before land placement. Existing blocked water positions relocate to the nearest water that is clear of all HQ hull geometry; midway through the one-way gate, recover seaward only. Old water under a new pier is detected using the actual old coastline; a saved deck keeps its same local position, heading/anchor and inventory, with an obstructed mooring cleared. The per-voyage `hqLayout` marker distinguishes post-upgrade intentional walks on the pier. No live steering/closed gate collision changes. No root files, factions, quests, characters or generated world changes.

**Actual browser evidence:** exact v276 `1ed94748` index/world used as baseline. Both actual Chromium phone viewports (Painted 844×390, Real 390×844), six real old save positions plus one new-pier genuine reload each. Breakwater: 0 → 85.94 m after steering; pier save on own deck retained anchor and position (0,-6.15), sailed 128.82 m; gate starts at v=309 outward and sails 1,035.37 m; normal water and courtyard unchanged; old land now inside command wing safely placed at (-86,-240), new pier reload stays exactly (81,120) on foot. Captain name, 73 coins and closed gate remain; no page errors. Both processes exit 0. No physical iPhone test.

**Geometry:** actual old/new sea sources and actual recovery function: 6,293 prior water coordinates on 5 m grid, 3,077 recovered, 3,216 untouched, including 321 pier positions / 108 one-way gate positions; maximum shift 59 m, zero failed assertions. Existing HQ survey 1,755 dry, 2,990 wet, 72 swept tests passed.

**Reproduce** from `next/`: serve pre-HQ v276 separately on port 8766 and this patch on 8773. Run `OLD_PORT=8766 PORT=8773 CHROME=/path/to/chromium node hq-old-save-browser.cjs`, then `OLD_SEAS=/path/to/v276/next/seas.js node hq-save-grid.cjs`. Test saves are newly created fixture saves in isolated browser contexts, not the owner's data. Normal HQ runtime regression then passed both phone orientations: all ten reconstructed berths retain clear gangways and hulls, actual inward gate blocks and outward clears, site/public harbour/pier checks pass. Full terrain/load not claimed until observed. Physical iPhone still required.

AI: GPT
