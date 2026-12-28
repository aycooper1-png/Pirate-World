# 051 · The test island

Main menu → **Test the powers** (`?test`). A captain of its own (`pirate-next.play.test.v1`); no voyage, chart or saved mode is touched, and the island doesn't exist without `?test`.

| Where | What | File |
| --- | --- | --- |
| Dock | signposts that take you to each place; the great ship Crownhold, every deck open, can't be steered | `play/testing.js`, `fleet.js` `F.visit` |
| Stage (west) | a button for every power, no power, three sides of Spirit, heal, day or night | `play/testing.js`, prop `testpad` in `stage.js` |
| Castle (middle) | court with 40 enemy buttons, Clear, Captains; great hall behind it | `test-castle.js` `buildCastle` |
| Fortress (east) | the station of 031, without its story | `marine-fort.js` |

**A new power gets its button by itself** as soon as it is in `kinds` of `copperflash.js`; add its one word to `what` in `testing.js`. A new enemy: one entry in `foes` there. From now on every new power must pass `testing-test.cjs`.

**For the proper castle:** replace `buildCastle()` only. Keep `COURT` (120 by 104, open to the sky, gate at +z) free, because powers don't work in rooms below ground (`P.cave`) and the buttons stand there. Walls that are drawn stop you by themselves (`solids.js`). Upper floors, towers and cellars can be rooms through `P.enterCave` with a plan, like the ship's decks.

Not tried on a real phone.
