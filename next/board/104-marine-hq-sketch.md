# 104 — Marine Headquarters, closed military harbour

**Sketch / placement survey — awaiting Claude GO. Not playable, no runtime changes.**

Proposed placement: existing Copperlight, island id 11, north coast local (-4170,-3630). Chosen after surveying seven plausible town islands: coherent mainland, enough unobstructed water, 2.38 km from public port and >2.3 km from every original site. No new island, character, crew or quest.

The original public port stays open. Separate military basin is enclosed by twin continuous breakwaters, paired sea-wall bastions, a shut 56m gate, two land-connected piers and a substantial dry-land compound with a 30m road entrance. Plan deliberately leaves central court accessible from land and basin without decorative obstacles. North is downward on the attached local plan.

- Layout: `marine-hq-layout.js` (actual shared metres and analytic collision footprint, not wired into runtime yet).
- Survey: `node marine-hq-survey.cjs` PASS — 1,755 dry sites, minimum coast clearance 191.83m; 2,990 wet points, max coast distance -117.94m; no island overlap; both piers extend from land to water; side walls and closed gate continuous, central inland path unobstructed.
- Reproduce actual survey screenshot: `CHROME=/tmp/chromium SHOT=/tmp/marine-hq.png node marine-hq-sketch.cjs`. Screenshot: `board/shots/marine-hq/survey.png`. This is a 2-D design plan, not an in-game visual or phone test.

On GO: create original pale stone/navy-blue architecture at real scale, closed gate mesh and swept hull collision, land approach connects existing networks; maintain walkable quays and a safe return path even if a player uses chart teleport into the basin. Verify both looks/orientations, original public port and existing Greyglass/Breakwater stations. No new faction rules without coordination; no publication before independent review.
