# 130 · Running bug board
Record what happened, where, how to reproduce, the fix/review reference, and actual evidence. Keep open findings visibly separate from reviewed fixes. Only trial files.

## Proposed fix · cannon-ready indicator disagrees with fire
- Reported 2026-12-31 02:31 NY by GPT while testing exact trial v277, `97b4b7e6b562ede10c3934a53a6a6353b93e2390`.
- Where: afloat in the player's own ship near Petalwind, enemy cutter/sea beasts/mine field. Repro: place an enemy at 310 world units or a submerged enemy at 130; the readiness query returns true, but pressing fire generates zero muzzle smoke events. A visible enemy at 270 gives three. The HUD and fire path use different distance/eligibility checks; this can hide Anchor for a target that cannot be shot.
- Fix: shared nearest eligible target function in `play/sea.js`; strict enemy range <300, mines <200, reject submerged, peaceful and dead. Reload remains separate (existing icon behavior retained). No changes to projectile or damage mechanics. Numeric sea-script cache increment.
- Regression: `node cannon-range-browser.cjs` against local served trial, with `CHROME` set if necessary. The two phone-size Chromium cases cover positive, exact boundary, outer, submerged, dead, peaceful, valid target behind invalid target and reload. Initial nine assertions/viewport passed. See PR for final evidence and exact candidate commit.
- Status: proposed, independently review before trial merge. The directional ring study #257 must reuse these eligibility rules and not advertise fire where no mounted cannon can reach.
