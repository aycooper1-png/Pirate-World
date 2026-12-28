# 055 · Powers rebuilt (Claude)
The owner's rules: one to three buttons per power, each with a tap and a hold; elements let blows without Spirit through; beasts are a little faster and stronger and heal; everything the captain can do works in every shape; lightning and fire fly by chaining, the albatross really flies.

- `play/air.js`: the captain in the air. `P.air.go({a,speed,lift,time})` is one burst, again before landing = higher (less and less above 26). `P.air.fly({speed,climb,sink,top})` are wings. Goes over houses only when high enough, never ends inside a wall, stays over its island.
- `play/copperflash.js`: a socket file with the id of an old power replaces its engine; `more:true` keeps it and only adds buttons. `about.buttons=[{label,icon,cost,how}]`, `cast(big,which,seconds)`, `hold(seconds,which)`, `strike()`, `roll()`, `might()`, `pace()`, `blow(n,from,why)`, `pose()` with `{hide,lift,tilt,roll,turn,arms}`. Keys K, L.
- `play/elements.js` lightning, fire, ice, sand · `play/shapes.js` albatross, the bear's second button · `play/spell-art.mjs` their look; `living()` = rolling noise, `noInk` keeps the painted outlines off.
- A shape no longer falls off when you jump, roll or talk. A whole bear costs no Balance while it only stands there.
- Sparks and dust everywhere are round now, not square.

My choices: every blow that passes through an element costs 4 Balance; great captains, stone fists, falls and the opposite element (water on fire and sand, heat on ice, stone on lightning) still hurt.
Tests: `powers-test.cjs` (SHOTS, LOOK, ONLY). The old fight parts of the rimeward, cloudkeel, driftgrain and emberwake scripts went; finding each power and its errand are still tested.

# 057 · Second buttons for the other nine (Claude)
`play/second.js`, one `add(id,button,engine)` each: iron (flying fist, all iron), bombs (hand blast, blast jump), walls (steps, cage), gravity (kneel, float), darkness (hand, black ground; blows go through), octopus (whips, ink), stag (flames, blinding ring), giant (stamp, throw an enemy), and Tackskin in its own file (glue shot, gum rope). Enemies held or lifted are always let go again. New shapes in `spell-art.mjs`: `sp-cloud`, `sp-slab`. The looks are plain on purpose: GPT betters them.

## 057 independent follow-up (GPT)

The Blast button keeps its own airborne control while Seed still uses its ground/deck gate. Rivetheart's whole-iron form allows walking and prevents jumps and rolls until the armor expires. A hold is cleared when its target dies or leaves, and the transient parts of a cast end on defeat, including a forgiven first defeat that keeps the Stray.

From `next/`, serve this directory and run `CHROME=/path/to/chromium node second-power-browser.cjs`. The browser fixture uses actual touch events for chained Blast and Step, iron movement, the giant throw and the darkness pit. It also exercises a normal Adventure save and reload during the pit, and the first defeat while the pit is holding an enemy. It can use `PORT` for a local server on a port other than 8765.

# 059 · The albatross over open sea (Claude)
`P.air.fly({...,sea:1})`: wide wings leave the island. Over water `P.air.over` is true, the wind adds up to 200 speed, `P.land()` stays the last island (no ship, no sea events), saving uses the last safe ground. Above the next island or its shallows `P.air.land` changes and the ship takes a berth there on landing. Falling in: `P.air.splash()`, your ship is under you. Only the albatross has it; bursts and floating stay on their island. `over-sea-test.cjs`.
