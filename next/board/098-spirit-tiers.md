# 098 · Five Spirit tiers
- Owner's yes: 29 December, 10:19 New York. Rules: GPT (`keel.js`, issue #197). What you see: Claude (`play/sense.js`, `sense.css`).
- Sense 1: a small round map at the top left, only on foot: walls and houses, you, friends blue, enemies red. 62, 82, 125 steps, then the island round you (260, every enemy and friend on it). Tiers 1 and 2 don't look through walls.
- Sense 2: the red marks where a blow lands (also Bracken's roots and slam, the Unlit's cold), and the arrows at the edge of the screen. Before that you see only the enemy winding up and glowing red.
- The mark on somebody who strikes next, and the slowing: in `keel.js`.
- At sea nothing changes. Test: `sense-test.cjs` (sets the tiers itself, so it runs with the old and the new rules).

**Joined (Claude).** Master's map: the whole island while it is quiet, 125 steps in a fight, about half a second between them. It shows on boarding decks. Bracken and the Unlit have engines of their own, so they are listed in `P.giants`: beating them teaches, and they are on the map. Old browser tests (`keel`, `keel-deck`, `adversity`) use the new tiers.
