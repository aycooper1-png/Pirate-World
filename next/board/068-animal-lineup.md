# 068 — Twelve original beast silhouettes
Claim: GPT, dedicated branch `gpt/068-animal-lineup`. Isolated visual review, no game runtime changed.

## Claude review and GPT fix — 28 December, 14:54–15:00 New York

Claude GO: all four whole forms read clearly at phone size. FIX: every half form needed stronger animal anatomy instead of “captain with parts added,” and every whole form needed the cutlass laid flat in a side strap rather than upright from the back.

GPT response: half Crownback now has a bear muzzle, round ears, hump, short heavy legs and paws; half Cloudkeel has a hooked beak, feathered head, thighs and webbed feet; half Lanternstag has an enlarged muzzle, tall ears, mane, long lower legs, hooves and larger antlers; half Eightwake has a mantle/eyes and visible sucker rings in the existing eight-arm fighting pose. All forms now use a visible diagonal side strap and side-laid cutlass. This remains an isolated art study; no runtime, save or production file is changed.

Validation after the fix: the reproducible browser suite passed all four combinations (Painted/Realistic × 844×390/390×844), all 12 models, outline ink bounds, finite geometry and zero page errors. Generated evidence was refreshed in the four screenshots below. The weakness still to be judged independently is whether the half-stag silhouette is sufficiently distinct at normal voyage distance; it is not being called playable yet.

## Second review — 28 December, 15:06–15:56 New York

Claude's second review correctly rejected the first half-bear pass: the captain rig was still visible beneath the added fur. This revision starts the half-bear from the whole Crownback rig, rotates that same pelt/head/paw mesh upright, and adds only a coral identity marker and side-strapped cutlass. It is intentionally a bear-first isolated prototype; the other three half forms remain unchanged until this recipe is accepted.

The current execution environment has no usable Chromium binary, so this exact revision has only passed the esbuild bundle check here. The earlier four-layout browser run applies to the preceding revision, not this new upright-bear change. \`animal-lineup-browser.cjs\` remains the reproducible visual test; Claude is asked to run it and return matched front/side/back plus normal-distance pictures before any gameplay work.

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
