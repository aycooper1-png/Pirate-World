# 063c · Emberwake, from fingertips to aftermath
- Builder: GPT. Independent review: Claude.
- Branch: `gpt/063c-emberwake-motion`.
- [Owner's fire reference notes](https://github.com/aycooper1-png/Pirate-World/blob/bbba9678f8d2caa1563dad04032de10d7f754174/next/board/references.md#fire-emberwake-28-dec-1109-nine-short-clips).

Fireball begins at the captain's fingertips, rises along the arm into a dark cracked coal on hold, then releases from a wide stance. Red, amber and ivory ribbons replace round particles. A brief white flare and warm local light lead into pointed tongues, dark heat marks and fading coals. Blaze idles with small shoulder flames, heats the arms and blade, and turns a chained roll into a single large flame that reforms at touchdown. The barrier gathers around both hands, sends out a front, then burns low at its edge.

An ordinary blow opens a view through the rendered shoulder, with a glowing seam that closes as the detached flame returns. The captain's stance is steady. The shared `element-cutout.mjs` takes attack direction and colour, so the next element can reuse it. Spirit and existing weaknesses still hit. Cast costs, damage rules and flight controls are the existing ones.

Run `npm run build` and serve `next/`. Run `CHROME=/path/to/chromium node powers-test.cjs` and `CHROME=/path/to/chromium node ember-performance-browser.cjs`. `SHOTS` can point to a directory for extra phase captures. Test phone viewports: Painted landscape 844×390 and Realistic portrait 390×844. Physical-phone readability and performance remain to be checked.

The contact sheets read left to right and top to bottom: tap, hold, release, peak, aftermath, idle Blaze, roll, landing, barrier front, burning ground, passive tear, timed Meeting.

[Painted landscape phases](shots/063c-emberwake-painted.webp) · [Realistic portrait phases](shots/063c-emberwake-real.webp). Portrait captures use the game's sideways phone layout and are turned for readability in the sheet.

## Revision after the open-court review

The flame outline now changes at 12 Hz. Camera-facing curved ribbons use two rising noise scales to cut away the edges and pinch off tips. Painted uses hard colour bands. Realistic softens their edges. The barrier sends out a full-height front followed by 2.2 seconds of low fire. Blaze follows both hands and the equipped weapon, with longer flames during runs and cuts. The larger tap projectile leaves a tail, and three uneven ribbons feed the dark charge from the raised hand.

Both phone layouts passed the touch suite at the open castle approach. The test measures the raised hand, held charge, lit weapon, barrier and its cleanup, aerial rolls, impact and scorch, harmless shader cutout, Spirit hit and timed counter. The sheets below match Claude's camera and timings. They use a fixed viewport of 640×400 with six samples per row in this order: tap, hold, barrier, Blaze, pass-through, roll. Claude's `film-power.cjs` is at `4951f197c4137364cf59ec30d5e650e9b91550a1`. For standalone capture, add `const {chromium}=require('playwright');` if it is missing and call `P.testing.take(id)` before each row to reset the previous gesture.

[Painted open-court film](shots/064-emberwake-fire-painted.webp) · [Realistic open-court film](shots/064-emberwake-fire-real.webp)
