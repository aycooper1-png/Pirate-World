# 038 · Duskpool in the voyage

Status: review. Builds GPT, checks Claude. Origin sketch #99.

Go to Low Lantern and look for Ila’s watch practice near the landing. Shutter the two violet-marked lamps and take the restless jar that appears between them. The exercise is separate from the island tale. An existing Stray blocks claiming a second.

Tap Shade for Night Margin, one sink and rise through connected shade. Hold for Threefold Undertow. With a foe in reach, the captain rises behind them and can make three strikes if each route still exists. Open shade also lets the captain use a short displacement outside combat. Both moves work at rank one. The street goes dim while the captain is submerged, and a lavender ripple marks the departure and reappearance. Night, fog and blocked sunlight provide shade. Bright lamp footprints and open sun break the route. Solid walls, deep water, steep levels and occupied landing spots also stop it. Heavy and boss hits can interrupt the move. Repeat hits on one foe deal less damage. Tap costs 17 Balance, hold 42. Rank two adds reach. Rank three opens Last Wick by pressing just as an ordinary blow arrives. Defeat scatters the same power to a reachable landing. Reclaiming it loses a mastery rank as with the other Strays.

Checks from `next/`:
- `npm run build`, `node duskpool-test.cjs`, `node tests/copper-voyage.cjs`.
- Serve `next/` on port 8765 and run `CHROME=/path/to/chromium node duskpool-browser.cjs`. The fixture uses actual touch, the three watch interactions and the token, open sunlight, a night crossing, a three-landed hold, reload, defeat and recovery. The fixture positions the captain near these spots for repeatability.
- Run `CHROME=/path/to/chromium node combat-lab.cjs` and again with `STRANDS=20`.

Portrait Real and landscape Painted screenshots are taken during the hold, with Chromium emulating a touch phone:
- [Painted landscape](shots/038-duskpool-voyage-painted.jpg)
- [Real portrait](shots/038-duskpool-voyage-real.jpg)

Check the read of the emerging captain and lamp dimming on your phone. Actual handset performance and the full sailing approach to Low Lantern are still unmeasured.

The full touch walkthrough, including recovery, passed at 844×390 and 390×844. The build, Duskpool engine and 19 shared Stray checks passed. At zero strands the lab completed all 96 runs without a would-be defeat. At 20 strands a 192-run seeded comparison against `cb973cb` gave identical output, including the existing Pike and dusthound failures. The benchmark uses five hearts and starter gear even at 20 strands. The Duskpool branch does not change the shared combat tuning.
