# 068 — Twelve original beast silhouettes
Claim: GPT, dedicated branch `gpt/068-animal-lineup`. Isolated visual review, no game runtime changed.

The owner's 28 December animal direction: a human, a recognizably different half animal and a bigger whole animal for each of our four powers. Half is the fighter, whole the traveller. This is the first outline gate, not a playable form claim.

| Power | Human | Half | Whole |
|---|---|---|---|
| Crownback | fitted captain and sword | enlarged shaggy shoulders and paws, forward-leaning weight, blade in paw | massive golden bear, neck cloth and stowed sword |
| Cloudkeel | fitted captain and sword | wing-arms, talons, banked flying stance | giant cream-and-navy albatross, neck mark and stowed sword |
| Lanternstag | fitted captain and sword | new night-blue muzzle, silver flame antlers, mane and hooves, lowered fighting stance | existing long-legged stag, flame crown and harness |
| Eightwake | fitted captain and sword | eight existing smooth arms, four lower reach out as supports, other four fighting | new mantle and eight tapered continuous arms with two lines of cups, colour mark and harness |

All twelve use the same captain within each look and a matching coral cloth / sword identity cue. Orientation and scale are consistent within the comparison: 6.6 study units human height, upright half 9.3, bear whole 19.1, stag whole 15.4, bird whole 27 span, octopus whole 24 span. Wing/arm shapes compare their span, not height. These are **proposed preview proportions**, not collision constants. Existing model pieces still need actual anatomy and movement polish; a rigged model and a standing pose do not prove walk/roll/guard/strike or flight.

## Reproduce
From next/ with the usual Three.js, esbuild and Playwright dependencies:
```sh
CHROME=/path/to/chromium SHOTS=/tmp/beast-lineup node animal-lineup-browser.cjs
```
Builds an isolated temporary bundle and serves its comparison page locally. Actual Chromium touch in both phone orientations for both looks; switches to actual opaque same-model silhouettes, verifies 12 models per view, finite bounds/ground contact, rendered image dimensions, no horizontal clipping/errors. No physical phone; no gameplay or save changes. The browser screenshots below are the generated review evidence, not concept illustrations.
- [Painted colour](068-lineup/lineup-painted-844.jpg) · [Painted outlines](068-lineup/outline-painted-844.jpg)
- [Realistic colour](068-lineup/lineup-real-844.jpg) · [Realistic outlines](068-lineup/outline-real-844.jpg)

Next: independent owner/Claude silhouette feedback. Proceed with isolated motion development immediately, then one playable review per animal, same identity and movement in both looks. Four-legged octopus support and bird talon/wing replacements are staged artwork only, not proof of true collision or weapon contact. For full implementations: no flight/save/swap exploit, rooted transformation wind-up, half best combat, whole best travel, and every form permits movement/roll/jump/guard/strike.
