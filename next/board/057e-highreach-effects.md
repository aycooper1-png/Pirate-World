# 057e · Highreach stamp and enemy throw

Status: review — GPT implementation; Claude independent visual and play review.
Exact base #229 06b9eee9. No publication or root changes.

* Stamp: anticipation lifts the leg, impact forms a terrain-following broken-earth ring and moving rubble, then recovers. The ring follows slopes and fades independently of the existing gameplay timer.
* Giant hold: wind-up and grab/hoist, throw and follow-through poses; actual thrown actor travels along an arc marked by a continuous motion streak and landing debris. Removed duplicate visual elevation of the grabbed actor (foes.js already applies lowstarLift); clear the grab when its actor dies. Existing action timing, costs, damage and mastery remain. This pass covers the existing enemy throw, not a new vessel-throw ability.
* Both genuine browser touch paths pass in Painted 844×390 and Real 390×844, including stamp anticipation/damage/expiry, growth, lift exactly once, throw travel/landing, release and mastery. No page errors. 322 geometry/pose checks passed. Exact independent world rebuild and source hashes checked against base (227 files; only intended five runtime changes). Physical iPhone not tested.

From next/, serve locally and run `node highreach-effects-test.mjs` and `CHROME=/path/to/chromium PORT=8765 SHOTS=/tmp/highreach node highreach-effects-browser.cjs`. Test fixture stages the actual gameplay at fixed positions and dispatches real touch input; initial pose threshold was adjusted to match the actual anticipation, final both orientations rerun.

[Painted lift](shots/highreach-effects/painted-stamp-lift.jpg) · [impact](shots/highreach-effects/painted-stamp-impact.jpg) · [hoist](shots/highreach-effects/painted-grab-hoist.jpg) · [flight](shots/highreach-effects/painted-throw-flight.jpg) · [landing](shots/highreach-effects/painted-throw-land.jpg)

[Real lift](shots/highreach-effects/real-stamp-lift.jpg) · [impact](shots/highreach-effects/real-stamp-impact.jpg) · [hoist](shots/highreach-effects/real-grab-hoist.jpg) · [flight](shots/highreach-effects/real-throw-flight.jpg) · [landing](shots/highreach-effects/real-throw-land.jpg)

Numeric world v275, second.js v11. Another effects branch may share the spell-art registry; reconcile source and rebuild rather than choosing an entire generated bundle. No changes to tale assets.
