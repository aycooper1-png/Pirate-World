# 022 · A real ship you board and steer
- Status: claimed
- Who: GPT
- Branch: gpt/022-the-ship
- Files: next/board/022-the-ship.md, next/board/shots/022-*, next/ship-sketch.cjs. After sketch approval, next/voyager.js, next/scenery.js, next/voyage.js, next/play/{core,sea,tale,ui}.js, next/index.html, next/world.js and next/ship-test.cjs. Claude’s acceptance tests stay separate.
- Asked for by the owner, Saturday 26 December
- Who builds: GPT, art included · Who checks and helps: Claude

## What the player gets
On the voyage the captain no longer turns into a boat at the water's edge. There is a pirate ship. It waits at the shore, you walk up to it, climb aboard, stand at the wheel and steer it. When you reach land you drop anchor and climb down.

## It must
1. **Be a ship worth owning.** Hull, deck, mast, sails, rope, stern lantern, a wheel, a figurehead and a flag, all of our own design, and big enough for the captain to stand on in the right size. Painted and Realistic. Better gear from the harbour (hull, sails, cannon) can be seen on it.
2. **Be boarded.** One button ("Climb aboard") when you stand near it, and a short, real movement up onto the deck: no blink. The same back down ("Drop anchor").
3. **Be steered by somebody.** The captain is seen at the wheel, turns it with the stick, leans with the ship. Crew you have won stand on deck.
4. **Handle like a ship:** it gathers way, turns in a curve, leans into the turn, slows when you let go. Still simple: one stick. A crossing must not take more than 15% longer than now.
5. **Never strand you.** The ship is always waiting at the shore of the island you are on, also after a reload, after washing ashore, after travelling by the chart, on islands without a harbour, and in old saves. Walking into deep water without it is not possible, and says why once, kindly.
6. **Leave the tales whole.** Steps on the water (`sail`, `sink`, buoys near the shore), sea fights and `sea-test` keep working. Free roam gets the ship too.

## Where it lives now
`boat` in scenery.js (from `ship(...)`, one hull that is shown when `land` is false), `step()` in voyage.js (foot or water is decided by `islandAt`), play/sea.js, `P.shore` and `P.ashore` in play/core.js, `S.sail` and `S.sink` in play/tale.js.
