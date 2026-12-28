# 081 · Crownback transformation motion
Isolated 0.92-second art study following 068. Original captain and game bear rigs, not a copied design. Human -> half: the captain crouches and the torso, shoulders, forearms, haunches and muzzle grow sequentially. Half -> whole: the captain settles low, the bear's body stretches outward and up, paws attach to the existing posed sockets, a brief roar raises the shoulders and the dust ring settles. Both reverse paths return to the earlier shape. The whole bear preserves a coral neck band and stowed blade. No game entry point or power rules changed.

- [Painted landscape, actual rendered strip](081-crownback-change/change-painted.jpg)
- [Realistic portrait, actual rendered strip](081-crownback-change/change-real.jpg)

Reproduce from next/:
```sh
node crownback-change-test.mjs
CHROME=/path/to/chromium SHOTS=/tmp/bear-change node crownback-change-browser.cjs
```
404 finite monotonic timing samples including all four routes, staggered growth and dust expiry. 100 actual drawn poses per look, finite min y within .015 and nonzero geometry; actual touch play and slider finish, zero page errors, 16 sampled filmstrip images per look. Painted standing endpoint 7.35 -> 9.99 -> 19.31 study units; Realistic 6.50 -> 8.93 -> 19.31, including headwear and sword. The half form is >1.30x standing height; whole >2.5x. Preview seats visible models on a flat floor, so this does NOT prove actual game terrain, phase-dependent contact or save/clearance. Phone-sized Chromium, not real hardware. New motion is a staged two-rig handoff, not a continuous skinned topology morph. Need owner/Claude judgement of transition, then integrate actual shape changes with safe collision timing and power state, animations in every form, reuse separate run-contact repair 082.
