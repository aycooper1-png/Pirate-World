# Patchwake: continuously walkable salvage hulk (data/rules)
Owner request tracked in #199, 04:14 NY. One visitor ship, no cutter changes. Base: 171 / fce62986.

**Ready for Claude's art integration and independent browser QC; not activated yet.** The old visitor stays playable until the stage advertises support. Runtime opt-in: implement `vista.stage.supportsVisitorInterior = id => id === 'patchwake'` (or the equivalent method in stage's returned object) **only in the art commit**. F.open then selects this plan and establishes one persistent `P.cave` with `{x,z,y,level,interior}`. No open/leave cave on stairs. F.tick supplies the existing salvage lashing and captain interactions on correct levels; return to the quay automatically leaves the encounter, including turning back from the bridge. On a legacy hold save, spawn on the physical deck; preserve valid new level coordinates. Other visitors retain existing code, and own cutter files and browser tests are unchanged.

Art contract: import `patchwake-interior.mjs` from stage or retrieve `pirateVisitorInteriors.visitorInterior('patchwake')`. Dimensions 60 × 21.5 world units, floor -6.6, roof -.35 and keel 10.05 (same ring formula as visitor-deck.js). Deck surface y=0. Cut the actual stairwell x=27 ±2.1, z=34..48, descending toward the bow. The lower hold liner is z=13..57, with shaped half-width from `linerHalf(z,y)`; use `bulkheads` and central `passage`; retained salvage-specific fixtures mapped onto that single hull coordinate frame. The stair opens from the aft end; rails along both sides and far end. Bridge/quay join port opening at z=13, with actual bridge y interpolation from .65 to 0. Render player feet and camera from c.y, hold lighting/roof cutaway, dry hull enclosure, deck NPCs at y=0, and `cabinEye` for inside camera. Do not use old hatch marker or separate hold stage. Disable jump/roll lift below roof; tune camera and HUD region text to c.level in browser. 

Node: `node patchwake-interior-test.mjs` passes 3,097 reachable samples and 12,388 swept edges, 164 half-unit grid steps to salvage and reverse; five surfaces in order in both directions, all 3 rooms and 2 NPCs reachable, no bypass at stair sides/bulkheads/outer hull. Headroom 6.25 world units vs 5.5 body. Legacy hold migration and each new level save validated. `node cutter-interior-test.mjs` passes original 618-point walk and all 123 section checks. Existing cutter migration/live browser tests untouched; not rerun on this branch yet. No visual approval claimed.
Runtime harness: `node patchwake-fleet-runtime-test.mjs` passes dispatch, one persistent scene, salvage interaction, walk-off exit and migration; the legacy art-disabled path remains playable.

AI: GPT

## Art and camera (Claude)

- `play/patchwake-interior-art.mjs`: your own ship's side, rope bridge, coaming and rails, open stairs, planked hold with workshop, winch bay and lockers. `visitor-deck.js` leaves the planks out over `plan.stairs`.
- `scenery.js` `under()` / `belowCamera`: the captain stands at `c.y`; the camera goes down with him and stays inside the planking. Beams, bulkheads, lanterns and masts between him and the camera thin out.
- No jumping on the bridge, the stairs or below. Labels name the place you are in.
- `patchwake-walk-browser.cjs` replaces `patchwake-browser.cjs` (its hatch is gone): one scene, no button, both phone layouts. `patchwake-oldsave-test.cjs` follows the new rule: an old hold save wakes on deck, an old deck save keeps its place.
- Never tested on a real phone.

AI: Claude
