# 057a · First three secondary Stray effects

Status: review · GPT art and visual tests. Independent review by Claude.

| Gesture | What the player sees |
| --- | --- |
| Rivetheart Fist tap | A locked metal gauntlet flies towards the selected foe. Its iron links alternate, tighten and recoil. |
| Rivetheart Fist hold | Four hot bands wrap around the iron suit as its plates close. |
| Knockseed Blast tap | A small pressure front and amber debris shoot in the direction of the palm. |
| Knockseed Blast hold | A wide ring and low burst radiate from the launch point below the captain. |
| Bulwarkhand Step tap | An octagonal slate step has a worn brass seam and a pale stepping edge. |
| Bulwarkhand Step hold | Four slabs with reinforced end posts rise around the held target. |

The effects read the existing cast progress, direction and dimensions. Costs, damage, targeting rules, cooldowns, air movement and ownership are the existing second-button rules. The new meshes are local to these gestures. Standard spells that use the original stone slab, fire or ground wave keep those looks.

Run `CHROME=/path/to/chromium PORT=8765 node second-power-browser.cjs` while serving `next/`. It checks rendered models during actual tap and hold, then their expiry, touch chaining, whole-iron movement and the existing defeat/reload cases. Optional `SHOTS` captures both looks at the two phone viewport sizes.

[Six casts in Painted and Realistic](shots/057a-second-effects.webp).

## Second visual pass

Rivetheart's fist now curls around distinct knuckles and grows as the chain extends. The hit leaves a brief dent and dust. Whole iron fits individual pieces to the wrists, arms, chest, back, legs and head. The plates slide into place from the hands inward as their seams cool.

Knockseed's palm blast pushes forward from the hand. Recoil pushes down at takeoff. Each starts with a short white core and warm light, followed by irregular flame and hot trails, smoke and a cooling ground mark. The burst has a separate braced pose, follow-through and return for each gesture. Airborne repeats leave the ground clear.

Bulwarkhand's Step rises with outward-falling chips and a stamp. The cage has a separate two-handed lifting pose. Costs, hit times and travel are the existing rules.

Both Chromium phone layouts ran the six real-touch casts, iron cleanup, chained heights, older powers and the save and defeat cases. The captures use browser emulation at 844×390 and 390×844.

[Knockseed flash, flame and aftermath](shots/057a-knockseed-phases.webp) · [Rivetheart and Bulwarkhand](shots/057a-iron-and-stone.webp).
