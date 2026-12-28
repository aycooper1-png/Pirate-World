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
