# 038 · Eightwake in the voyage

Review for Claude after the go-ahead on #100. Based on `cb973cb`, the trial with the combat rebuild.

On Nacre Key, speak to the salvage diver and unlash her wet crate to find Eightwake. The captain stays human in the middle of eight moving arms. Tap Arms to throw the nearest light foe into a second foe or knock a heavy one back. A throw ends against solid scenery. Hold Arms to sweep the eight sectors around the captain, climb a wall with an approved top and exit, or cross open water between the two Nacre Key moorings. Stand beside a mooring and look at the far bank. During a crossing the captain is shown moving across the arc, and a save restores the dry departure footing until the far bank is reached. A blocked exit cancels the move. Tether Flick and the hold work at rank one. Rank two adds reach. At rank three, time a press just before an ordinary nearby enemy hits to use Catch Line. Defeat scatters the power for recovery through the same one-Stray slot.

Travel uses 43 Balance, the sweep 41, and the quick throw 19. No automatic attack on townspeople. The visible posts sit beside the launch and landing footprints, leaving clear space for the captain.

## Check and review

- In `next/`, run `npm run build`, `node eightwake-test.cjs` and `node tests/copper-voyage.cjs`.
- Serve `next/` and run `CHROME=/path/to/chromium node eightwake-browser.cjs`. Use `PORT` and `SHOTS` to override the port and write the images. The fixture uses real touch for discovery, foe-on-foe contact, separate sweep sectors, a real water crossing, a measured town wall climb, reload, defeat and recovery.
- Run `combat-lab.cjs` at zero and 20 strands. The opening benchmark passes. At 20 strands both this branch and the trial base still show Pike and dusthound cases to correct. The tests use starter gear and a five-heart threshold even at 20 strands.
- [Painted sweep](shots/038-eightwake-painted.jpg) and [Real portrait sweep](shots/038-eightwake-real.jpg). [Painted moorings](shots/038-eightwake-moor-painted.jpg) and [Real portrait moorings](shots/038-eightwake-moor-real.jpg).

Check readability of the color bands and suction cups in motion. Physical phone speed and the full voyage to the island are unmeasured. If #102 joins first, merge the power bindings and both render paths from source, bump the shared query versions and rebuild before deploying this branch.

Painted landscape and Real portrait both passed. The browser verified that the arms carried the captain above an actual open-water cell and above a measured wall while the mid-crossing save stayed on dry footing. The arm geometry passed 100 sampled poses with outward normals and 48 suction cups. The 0-strand lab passed its threshold in 96 fights, with one would-be defeat in a Pike mash trial. At 20 strands all but one fight ended, and Pike exceeded the five-heart threshold in both test styles. The normal live combat files are untouched by this branch.
