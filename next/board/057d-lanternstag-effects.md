# 057d · Lanternstag flames and dawn ring

Status: review — GPT implementation, Claude independent art and play review.
Stacked on the exact Eightwake review head 061e1817, not published to trial. The owner's Y/B instructions retain the existing Flame and Shape rules.

* Tap Flames: three staggered flames retain their existing homing, hit timing and costs; each has a tapered continuous trail following the actual trajectory, glowing ivory core and amber envelope. Body anticipation and release are distinct.
* Hold Flames: gather sparks at the antler/head height, rear, then land into a terrain-following gold ring, warm light and drifting sparks. Blinded foes have an orbiting halo that expires with the actual blind timer.
* Whole stag: the actual foreleg/neck/core joints perform the rear and recover. Stationary hind hoof joints remain at their standing .92 height throughout the full rear (within .06, 7.42 highest forehoof). Primary engine, full/half shape, damage, blind duration and mastery are unchanged.

## Reproducible checks
From next/, serve HTTP locally and run `CHROME=/path/to/chromium PORT=8765 node lanternstag-effects-browser.cjs`; optional `SHOTS=...` captures phases. `node lanternstag-effects-test.mjs` covers 666 finite geometry, terrain, blind and full-body frames, planted rear support. Actual Chromium touch in Painted 844×390 and Real 390×844 passed three homing trails/hit, human and whole-stag rearing, damage, blindness, one mastery per release, effects expire, and no page errors. Real physical iPhone not tested. Initial browser run proved human stage but the fixture incorrectly accessed a closure-local model; fixed to inspect the actual scene node and reran both looks on final bundle. Existing flash overlay appears in screenshot, unchanged.

[Painted tap](shots/lanternstag-effects/painted-flames.jpg) · [Painted human rear](shots/lanternstag-effects/painted-rear-human.jpg) · [Painted human dawn](shots/lanternstag-effects/painted-dawn-human.jpg) · [Painted whole rear](shots/lanternstag-effects/painted-rear-stag.jpg) · [Painted whole dawn](shots/lanternstag-effects/painted-dawn-stag.jpg)

[Real tap](shots/lanternstag-effects/real-flames.jpg) · [Real human rear](shots/lanternstag-effects/real-rear-human.jpg) · [Real human dawn](shots/lanternstag-effects/real-dawn-human.jpg) · [Real whole rear](shots/lanternstag-effects/real-rear-stag.jpg) · [Real whole dawn](shots/lanternstag-effects/real-dawn-stag.jpg)

Numeric cache versions world 274, second.js 10; generated world independently rebuilds exactly. Local full individual tale sources unavailable; exact approved generated tale asset remains untouched. Reconcile source with #224 and the fleet stack only after independent SHIP. No root changes.
