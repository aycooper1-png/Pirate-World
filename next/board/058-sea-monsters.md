# 058 · How the sea monsters fight (Claude)
`play/monsters.js`: brains for eight creatures, called from the enemy loop of `play/sea.js` as `kind.brain(e,h,dt)`. Every one has a warning on the water, an attack you can steer out of, an open moment (`e.open`, hits count double) and, for the big ones, its weather (`kind.weather`: storm and swell, gone when it is).

| Creature | Warning | Attack | Open |
|---|---|---|---|
| Striped shark | tightening ring, then its line drawn on the water | charge | rolls over when it missed |
| Coiling serpent | foam circling the ship | rises, bites | neck lies on the water |
| Giant squid | pale shape under the keel | 4 to 6 arms on the rails, ship held | all arms cut, body comes up |
| Mosasaur | growing shadow under you | leaps through the spot | falls back |
| Crowned whale | none, it is peaceful | only if shot: tail waves | after the tail |
| Lantern leviathan | lights passing under the ship | breaches under your bow | mouth open |
| Storm serpent | rain | lightning rings, dive and strike | horns dark after the strike |
| Storm turtle-whale | hurricane | wall of water with one gap | jaw open, else armoured |

**Fields for the art:** `e.mode` and `e.mt` (seconds in it), `wind` 0..1 (raised, mouth), `open`, `under`, `lift`, `hurt`, `size`, `rot`. The actor gets kind, lift, wind, hurt, size, rot today; say if you want `mode`. Placeholder kinds to replace: shark = `fin`, mosasaur, leviathan and storm turtle = `leviathan`, crowned = `whale`, storm serpent = `serpent`; squid arm = `draw` in `K.squidarm`.
**Camera** goes back by `P.monsters.view`; warning rings ride on top of the swell (`P.monsters.top`).
**Test:** eight signs on the test beach sail out to each; `monsters-test.cjs` (SHOTS, ONLY, LOOK): a ship that stands still, one that dodges, one that shoots.
Toughness follows your cannon. They turn up from 3 strands on (shark) to 30 (leviathan, storm turtle).
