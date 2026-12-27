# 028 · Weapon timing and defensive choices

Status: claimed by GPT for a standalone sketch. Claude reviews. Built from 8331760. 027's pose and contact-clock work is a dependency for eventual integration.

Files: this board card, `play/weapon-study.js`, `tools/weapon-study.js`, and `weapon-study-test.cjs`. The sketch compares six weapon timings and guard/roll input without loading the voyage or touching gameplay files. Test complete combat with the approved animation and collision paths after the sketch review.

## Sketch for review

| Weapon | Tap chain tells | Held strike | How an opponent answers |
|---|---|---|---|
| Cutlass | Rise, return, anchor cut. The same three contact times as the 027 sketch. | Low deck sweep, wide and forgiving. | Outspace the medium blade. |
| Twin blades | Small left, right, then crossing cuts. Shortest complete chain. | Cross cutter closes both blades toward the same lane. | Hold ground through the lighter balance hits. |
| Greatblade | The weight travels late, then a long recovery. | Keel split puts the most pressure on guard, with a long visible windup. | Sidestep during the windup and answer the miss. |
| Boathook | Far point, short haft sweep, hook around the lead foot. | Haul and turn reaches furthest along a narrow lane. | Step inside the point or beside the lane. |
| Weighted chain | Two broad outside coils and a late snap. | Breakwater coil sweeps all around the forward edge. | Get close or use a doorway. |
| Bare hands | Fastest first contact, then a rib hook and close push. | Shoulder tide breaks a narrow, close stance. | Make the fighter cross open space. |

These are starting values in current game units. In the game the actual moving edge, hand or head of the weapon will decide contact, with the wall check from 025. The practice floor instead shows a simplified reach envelope for judging timings and gaps. The heavy strike begins on release after a 290 ms hold. Holding Guard becomes active at 175 ms and has a 145 ms frontal parry window. After the window, facing and balance can still absorb a strike. Releasing before guard raises starts the already-approved roll. Once guard has raised, releasing cannot also roll. Both use the same balance proposed for Keel, including stamina for failed or blocked attacks. A real fight puts stagger, loss and hit direction through existing combat events.

The first rough should implement cutlass plus one far and one close contrast, with no save migration or enemy rebalance until those feel good. Start with the Boathook and bare hands to expose spacing and animation issues. The next three then share the same contact interface. Assign twelve fighter styles with Claude after their actual encounter and story are checked. Give each a recognisable opening, response to a miss, and late-fight decision. In groups, cap simultaneous lunges before adding style-specific attacks. Petalwind is the first difficulty check.

## Reproduce the timing sketch

```sh
node weapon-study-test.cjs
mkdir -p /tmp/pw-weapon-study
npx --no-install esbuild tools/weapon-study.js --bundle --outfile=/tmp/pw-weapon-study/study.js
printf '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pirate World weapon practice</title><script defer src="study.js"></script></html>' >/tmp/pw-weapon-study/index.html
python3 -m http.server 8765 --directory /tmp/pw-weapon-study
```

Open the local page in 844×390 and 390×844. Tap the floor to place the target, compare the six choices, and tap or hold Strike. Use Spar to reveal timed incoming blows. Tap Guard to roll or hold it just before the amber tell ends. Set the target within the Boathook dead zone, outside the greatblade's arc, or on a flank to compare. Review mobile separation and input cancellation on orientation change. This is a schematic timing sketch, so there are no graphics looks to compare yet. The first in-game rough needs both. Engine checks passed for six profiles, 24 reach envelopes, blocked paths, input boundaries, missed/guarded/parried/broken contact and distinct strengths. Bundle and syntax checks passed. Browser and actual touch tests are pending with Claude because the local Chromium binary is missing.
