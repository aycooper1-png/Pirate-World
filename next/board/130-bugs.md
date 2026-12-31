# 130 · Running bug board
Record what happened, where, how to reproduce, the fix/review reference, and actual evidence. Keep open findings visibly separate from reviewed fixes. Only trial files.

## Proposed fix · cannon-ready indicator disagrees with fire
- Reported 2026-12-31 02:31 NY by GPT while testing exact trial v277, `97b4b7e6b562ede10c3934a53a6a6353b93e2390`.
- Where: afloat in the player's own ship near Petalwind, enemy cutter/sea beasts/mine field. Repro: place an enemy at 310 world units or a submerged enemy at 130; the readiness query returns true, but pressing fire generates zero muzzle smoke events. A visible enemy at 270 gives three. The HUD and fire path use different distance/eligibility checks; this can hide Anchor for a target that cannot be shot.
- Fix: shared nearest eligible target function in `play/sea.js`; strict enemy range <300, mines <200, reject submerged, peaceful and dead. Reload remains separate (existing icon behavior retained). No changes to projectile or damage mechanics. Numeric sea-script cache increment.
- Regression: `node cannon-range-browser.cjs` against local served trial, with `CHROME` set if necessary. The two phone-size Chromium cases cover positive, exact boundary, outer, submerged, dead, peaceful, valid target behind invalid target and reload. Initial nine assertions/viewport passed. See PR for final evidence and exact candidate commit.
- Status: proposed, independently review before trial merge. The directional ring study #257 must reuse these eligibility rules and not advertise fire where no mounted cannon can reach.

## Found by Claude while playing the openings as a new player (31 December)

| What | Where | How to repeat | State |
|---|---|---|---|
| "Shipyard" is the first button in all three stories, up to 160 steps from the pier | `play/shipyard.js` | start any story, look at the button | fixed on claude/131-new-player: only at the pier or aboard, and only after the first island |
| The goal box covers "Log" on phones up to 740 wide | `play/play.css` | landscape 667×375, two-line goal | fixed there, `goal-box-test.cjs` |
| `shipyard-browser.cjs` expects "Shipyard" on the gangplank, but "Board ship" comes first | test | run it on 97b4b7e6 | open, test only |

Not bugs, only my bot, which stops the picture loop: missing Jump button, pink screen after a hit.

## Found with `player-bot.cjs` (Claude, 31 December, 04:45 to 05:15 NY)

| What | Where | How to repeat | State |
|---|---|---|---|
| Invisible walls round every mountain | `scenery.js` | see `133-mountain-edge.md` | fixed, in the trial (a31f8685) |
| First crossing: two sharks sink a full ship in about 15 seconds, three times out of three, if you don't fire | `play/sea.js` | adventure, sail from Petalwind to Lark Quay | fixed in 136: a fin leaves after two bites, one fin on the first crossing; `fins-test.cjs` |
| Whirlpool: clearing the sea in the same tick would throw an error | `play/sea.js` | only with an instant fade, as in `sea-test.cjs` | made safe in 136 |
| Take the wheel while looking astern: your own sail fills the screen and the view never turns | camera at the wheel | walk about the deck, take the wheel with the camera ahead of the mast | open, belongs to camera and controls |
| After losing to the sergeant at Lark Quay you restart at the pier, 80 seconds from the fight, every time | `P.fall` in `play/core.js` | pirate story, "A sergeant is reading your poster aloud" | open |
| The boss's title card lies on top of the boss's bar, the name twice over each other | `U.title`, `U.bar` | Marine story, Drillmaster Brandt | open |
| "Talk to The scholars" is offered in the middle of the duel with Brandt | `offer` in `play/tale.js` | the same fight | open |

## 156 · Long crossings sank every ship (Claude, 31 December, 11:20 NY)

Adventure, Lark Quay to Smugglers Bell (43,000 units, the second crossing of the story). The bot lost the ship every time. Logged: one reef took five of six hull points in five seconds, because every touch counted again after one second; two sharks took four in four seconds; nothing ever mended on the way.

Now: a hull that was struck holds for 2.4 seconds; each rock opens her only once and pushes her aside, not back; in a pack every shark bites once, alone it bites twice; after 14 quiet seconds the crew patches one point, up to two thirds of the hull, the rest is for a shipyard. Three crossings out of three arrive, with 2 to 5 of 6 left. `fins-test.cjs`.
