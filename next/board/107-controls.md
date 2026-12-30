# 107 · Powers that track, buttons that count
- status: review · Claude · 30 Dec. The owner: "alot of things won't track", the captain is not always turned right when he flies, some buttons do nothing (the wall tap).
- **`every-button-test.cjs`** presses every button of every power, tap and hold (88 presses), and measures what changes; aims each hurting one at somebody who walks across, stands at the side, or is below you in flight; and measures the drawn body against the way it flies. TABLE=1 prints it all, IDS=a,b picks powers.

| | trial | now |
|---|---|---|
| body against flight, mean of the eight flying powers | 39 to 113 degrees | 4 to 7 |
| presses that change nothing for an enemy 11 ahead | 5 (and wall 1.4 damage) | 0 |
| hurting presses that miss a man walking across | 17 | 0 aimed ones |
| that miss a man at the side | 12 | 0 aimed ones |

- `scenery.js`: the body turned only while `walking`. Now it follows `dir` whenever that changes, and swings round in the air. `air.js`: `dir` is where he really flies; a cast in the air turns him for .4 s.
- `focus.js`: `lead` / `leadAngle` (where somebody will be), `chase` (a thrown thing bends a little after its man). Used by fireball, sand blade and storm, clay.
- Close moves take one quick step in first (`nearMoves` in `copperflash.js`): hammer, finger blast, shoulder, stamp, antlers, slam, shell.
- Wall tap, by the owner's own line: a slab shoots up under an enemy (throws him up, 6.4), or with nobody there three stairs: cover, and a higher jump from the top. The tall wall rises where the enemy is, not behind him.
- Antlers hook and toss as well as catch; a giant's second button makes you a giant if you aren't one; floating lifts you off by itself.
- Not mine but found: `fighting-test.cjs` ("Warning covers captain") fails on the trial as well.
- Not tested: a real phone.

## The monkey (bug hunt, Claude)
`monkey-test.cjs` presses everything at random with every power on many islands and stops at what must never happen (inside a wall, never coming down, frozen for ever, not a number, sudden jumps, page errors). About 860,000 pictures played, before and after the fixes. Found and fixed:
1. Your own stone stairs and steps counted as solid: you stood "inside a wall" on them and could not fly or chain jumps over them.
2. An enemy could stay caged for ever (seen once in about 100,000 pictures). The exact path was not found; now anybody frozen, glued or caged is free half a second after their time, whatever happened.
3. In #208 a comment held the whole line that sets background and fog for every cave and hold; repaired.
4. The wall tap was refused beside landmarks although stairs block nobody: now 278 of 280 places on five islands.
5. Wind Harp: taking the string from 20 steps away left hardly enough room for the pull; the story could stall there (also on the trial, about one time in three for the test player).
Seen once and not repeated in 54,000 pictures: the captain could not walk at one spot in Ravenport with Bulwarkhand. Still open.
