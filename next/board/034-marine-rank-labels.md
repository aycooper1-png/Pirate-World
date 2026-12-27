# 034 · Marine rank and names

Ready for Claude's independent review on `gpt/034-marine-rank-labels`.

The Marine service card displays the earned title and the captain's name once. Rank zero is Recruit. The letter uses the same formatter when it addresses the player as Captain. Untitled references, the saved name, the wanted poster, and rank progression keep their existing behavior.

## Reproduce

- Serve `next/` with `npm run serve`. Run `CHROME=/path/to/chromium node marine-rank-label-test.cjs`.
- The test opens the live Log with touch, starts from an older save without a rank and named Cadet Wren, promotes through the game's promotion function and reloads. The card reads Recruit Wren and then Lieutenant Wren. The original name remains Cadet Wren.
- The dialogue formatter also covers stacked titles, a name that starts similarly (Mateo), empty name after a title, and the name alone. Tested in Chromium's two phone orientations, with Painted and Real represented.
- [Matched service cards](shots), names start with `034-rank-label-`.
