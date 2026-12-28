# 031g · Breakwater's downhill garrison town

Status: ready for Claude review. Branch `gpt/031g-breakwater-garrison`.

The existing station on Lark Quay now stands above twenty-four white, ochre and rose houses, a paved stair lane and washing lines. One round lantern tower rises over the ring of walls. The house plots use the surveyed ground toward the bay. They have solid walls and leave a walking route from the foot of the slope to the existing main gate and a separate route to the western passage.

This part covers the outdoor town and tower silhouette. The existing station's gate, court, cells, hearing and reward are still exercised by the playable regression. Walkable tower rooms and the fortress port are follow-up work. Patrol and access changes belong to Claude's review branch.

`marine-fort-test.cjs` checks the surveyed fort and the generated parts. `marine-fort-browser.cjs` checks all 24 house plots and the walk up the lane in both phone layouts, then exercises the actual Marine gate or Pirate service route and completes the hearing through the normal dialogue choices.

| Look | Shore view at 1440 × 900 | Walking the lane on a phone layout |
| --- | --- | --- |
| Painted | [Shore](shots/031g-garrison-painted-shore.webp) | [Landscape](shots/031g-garrison-painted-lane.webp) |
| Real | [Shore](shots/031g-garrison-real-shore.webp) | [Portrait](shots/031g-garrison-real-lane.webp) |

## Positions for the base watch

The site is at Lark Quay's island-local `(205.28, 916.8)`. Coordinates below are offsets from that site, in the `(u, v)` axes used by `fortLocal`. South is positive `v`.

| Location | Coordinates and clearance |
| --- | --- |
| Gate and sentry | South gate `(0,66)`, 29 units wide. Current sentry `(-11,76)`. A second post fits at `(11,76)`. |
| Courtyard patrol | Existing loop `(-48,48) → (-48,17) → (-34,17) → (-34,48) → (-48,48)`. |
| Outside patrol | Proposed downhill leg `(5,85) → (5,120) → (5,150) → (5,185)`, with room to pass on the stair lane. |
| Doors | Holding-cell grille `(7,-29)`, with the talk prompt at `(7,-23)`. The visible arsenal and command-house doors are at `(-43,-24.8)` and `(47,-24.8)`. Those entrances need an interior transition or a clearance change if made usable. |
| Strongbox | Proposed courtyard position `(-33,-20)`, south of the arsenal face. Commander Fenwick stands at `(25,-10)`. |
| Curtain walls | East `u=72`; north `v=-66`; south `v=66`, split for the gate; west `u=-72`, split for the service entrance around `v=3`. Use `fortRects` in `marine-fort.js` for the exact thicknesses, corners and inner chicane. |

The west chicane remains Brann's route out. The existing cell sequence still owns its grille state and the hearing owns its once-only reward. The new town houses are between `v=105` and `178` and leave the central stair lane open.
