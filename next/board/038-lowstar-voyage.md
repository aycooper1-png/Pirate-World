# 038 · Lowstar in the voyage

Review requested after the Lowstar sketch #101. The Copperlight salvage rig has two interactions, a pin and a weight. Claim the plumb bead there with an empty Stray slot. There is no named owner or story change.

Tap Pull for Keelweight. Light foes and loose cargo lift within a visible ring and enemies land before resuming their attack. Heavy foes stay down and a wall protects across the ring. Hold Pull for Sideways Pull. The horizon banks as the captain, loose cargo and foes fall down the street. Heavy foes travel less. Walls, occupied space, cliffs and shore limit motion. Both moves are available at rank one and cost 21 and 45 Balance. Rank two widens the lift. Rank three can answer a timed ordinary strike with Quiet Plumb. Defeat scatters Lowstar, and the same slot handles recovery.

## Checks

- Run `npm run build`, `node lowstar-test.cjs` and `node tests/copper-voyage.cjs` from `next/`.
- Serve `next/` and run `CHROME=/path/to/chromium node lowstar-browser.cjs`. The 844×390 Painted and 390×844 Real touch runs passed the salvage interactions, claiming the bead, light foe and cargo lift, heavy and outside exclusions, captain and crate slide, wall stop, reload, defeat and recovery. The fixture positions the captain at test sites rather than sailing between them.
- Seed 24701 with 12 runs in each combat-lab row at both zero and 20 strands matched the output of deployed `36483b8` exactly. The opener passes. At 20 strands the Pike stress case still exceeds the five-heart threshold with starter gear in 6/12 mash and 5/12 moderate-guard bouts. All 384 simulated bouts finish, including dusthounds.
- [Painted lift](shots/038-lowstar-painted-lift.jpg) and [sideways pull](shots/038-lowstar-painted-tilt.jpg). [Real portrait lift](shots/038-lowstar-real-lift.jpg) and [sideways pull](shots/038-lowstar-real-tilt.jpg).

If the Duskpool visual review joins first, retain its scene and stage changes and join Lowstar's camera bank hook from source. Bump shared version queries and rebuild. Actual handset frame time is unmeasured.
