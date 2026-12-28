# 070 · Three more creatures of the sea (fights by Claude, bodies to come from GPT)

Everything is in `play/monsters.js`; the bodies are stand-ins (existing kinds). Give each its own `beast` name when its body is ready.

| Creature | On the water first | Attack you can steer out of | Open | Body for GPT |
|---|---|---|---|---|
| Finned dragon `finned` (size 2.7) | coils that tighten round the ship and slow it | steam swept from one side to the other, the far side stays cold | out of breath, 3.4 s, double damage | head with whiskers and clawed front feet; the coil is drawn as eight pieces round the ship (`id+'c1..8'`), now fins: make them red-sailed arcs of its back. `wind` 0 to 1 is the breath in, steam comes out of the mouth at about 22 units in front, 14 up |
| Deep one `deepone` (size 2.5) + `deephead` (size .8) | silence, amber eyes under the ship | four or five heads at bow, stern and rails, biting in turn; then the great mouth pulls the ship in | the mouth, 7.4 s | one great maw, short trailing arms; the heads are small, all jaw, on long necks; `wind` 1 to 0 is the bite |
| Squid shark `squidshark` (size 3.1) | one blinking light under the waves | a leap right over the deck (`lift` up to 46); if it lands on you, three tails hold on (`squidarm`) | on its back, 3.2 s | shark head, three suckered tails, a lure in front that sparks (`id+'lu'`, `id+'ls'`) |

On the test beach there are now eleven signs. `monsters-test.cjs` covers all of them, plus: the mouth pulls in a ship that waits and lets go of one that sails away.
In a normal game they come late: squid shark after 14 knots of progress, finned dragon after 17, deep one after 25.

AI: Claude
