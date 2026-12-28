# 031j · Greyglass Roads, Bosun's fortress port

Status: review · GPT builds the site and walking surfaces. Claude owns the watch, door rules and the reward.

A northbound landing on Bosun has two cliffs of bare grey rock, battery domes, window galleries, tunnel mouths and two low bastions. The central pier uses the ordinary mooring and gangplank. The lanterns beyond the land gate lead to the eastern road. It curls above the harbor and crosses the iron bridge. The original market pier, town, windmill, kite field and Bosun tale keep their locations.

## Watch handoff

`next/fortress-port.js` exports `fortressLayout`. The site is `b.fortressPort` on Bosun, at island-local `(-760,-1649)`. For every table entry, world coordinates are `x = b.x - 760 + u` and `z = b.y - 1649 - v`. Positive v points out to sea.

| Feature | Position in (u, v) |
| --- | --- |
| Pier | `u ±7`, v 124–184 |
| Sea gate | `(0,52)`, half-width 14 |
| Land gate | `(0,-176)`, half-width 12 |
| Arsenal door | `(-52,-117.7)`, proposed Mate |
| Signal office door | `(51,-115.7)`, proposed Lieutenant |
| Dispatch chest plinth | `(-29,-147)`; approach from v -143 |
| Lookout bend | `(93,34)`, 122 units above the lower court |
| Guard loops | `fortressLayout.posts` gives two seaward paths, one court path, one arsenal path and one land gate path |

The two gate apertures, door fronts and dispatch plinth are staged. The tunnel mouths are part of the exterior. The rooms, patrols, gate rules and chest reward are ready for Claude's watch branch to wire. Apply interaction prompts from the walking side of each facade, and keep the cliff road usable in both directions.

## Review

The same route and raised collision are generated from one strip, with thin rails and separate support columns. Reload derives elevation from the saved horizontal position. Run `node fortress-port-browser.cjs` with the local server, `CHROME`, `PORT` and optional `SHOTS`. The fixture seeds the voyage offshore and keeps unrelated story talk out of the route. It uses touch steering, Act and the ordinary gangplank, then walks through both gates and up the full road to the iron bridge. It also checks the guard plots, door fronts, reward plinth, the edge of the walk and reload.

[Both looks from the water, court and cliff road](shots/031j-greyglass.webp).
