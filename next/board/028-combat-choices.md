# 028 · Deeper fighting — timing and style sketch
- GPT builds, Claude checks. Sketch only; no integration with Play, no save or
  main game changes. Extension of PR #24 (2fa2d7e), based on approved trial 8331760.
  Imports the six existing weapon-study profiles and exact contact timings,
  input and defensive functions; adds one optional seventh proposal. Depends on 027 and 036 before
  rough integration; the sketch contains no animation assets.
- Run `node combat-choices-test.mjs` and `node combat-choices-preview-test.mjs`
  in next/. First is the pure clock/rules test; second tests preview wiring
  against a tiny DOM shim, not a visual browser.
- Serve next/ (`npm run serve`) and open `/combat-choices.html`.
  `SHOTS=1 CHROME=/path/to/chromium node combat-choices-browser-test.cjs`
  checks portrait/landscape phone and desktop. Chromium executable unavailable
  locally; please run this and play the practice arena yourself.

## Controls and tradeoffs
Tap Strike releases the next combo move; hold >=0.29s releases a heavy blow.
Guard/Dodge tap (<0.175s) requests the already reviewed 036 roll; hold activates
directional guard, with a 0.145s parry window from activation. Jump remains
separate. Guard cannot turn away ground rings; heavy windup attacks consume
more brace if they are not parried. Brace regenerates when idle; the practice page charges the original strike
and roll costs (including buffered commitment).
A recovery-only one-deep combo buffer retains cadence. All timing uses game
simulation time; pause/blur/defeat must cancel inputs and pending contact.
No contact timer or duplicate roll implementation in the *engine*; the
practice page's roll is illustrative and not the trial 036 roll.

| Weapon | Distinct rhythm | Tradeoff |
|---|---|---|
| Cutlass | medium 3-hit combo, strong closing slash | outranged by polearms |
| Twin blades | quickest two nicks, crosswind finish | short, poor on poise |
| Greatblade | committed slow 3 cuts, high poise heavy | long recovery |
| Boathook | narrow thrust / haul / push | dead zone close to shaft |
| Weighted chain | sweeping arcs, longer reach | dead zone and weak guard |
| Signal pistol | long narrow line, slow recovery | close crowding, weak guard |
| Bare hands | jab/cross/turn, quick close pressure | shortest reach |

The six accepted-for-review timings are reused at exactly their original
contact times and lengths. The pistol is an optional seventh sketch. Names/art
are original; provisional acquisition suggestions only, no inventory
economy change. A signal-pistol contact is abstract in this sketch, not the
projectile from gameplay. Rough integration must use the existing shot/collision
systems and the actual animated weapon-edge sweep of 027.

## Twelve personalities
Eight existing human combat roles: Company cutter, Gunner, Wrecker, Brute,
Duelist, Guard, Monk, Hunter. Four specific existing named tale opponents:
The Night Inspector, The Still Man, The First Abbot, The Whistler.
Distinct opener, ordered attacks, stance, taunt, response to a miss and
low-health sequence;
all attacks have a telegraph shape/name, readable without relying on hue alone.
Petalwind-level opponents get generous windups; advanced ones have faster
telegraphs (0.79x) and less recovery. Actual difficulty requires live testing.
One FIFO slot for the enemy wind/contact, next attacker can begin during the
previous recovery: no crowd-wide simultaneous strikes. The arena allows three
foes to demonstrate it.

## Evidence and caveats
35 frame-step/weapon scenarios, 140 unique contact events, all seven weapon
range/angle/LOS contracts, all 12 distinct opening/normal/low-HP sequences,
hold/tap, parry, guard break, jump, dodge, poise and FIFO assertions passed.
Preview DOM shim also passes. This is a simplified top-down practice arena
with no terrain or character animation; not a claim of game visuals or phone
performance. Please grade timing/clarity/choice and disconnect cases. Rough:
wire 027 actual contact, live directional attack and guard signals, roll API,
collision, enemy turns, equipment persistence with old save fallback, 12
style profiles and progression, then real browser tests of early/late fights.
