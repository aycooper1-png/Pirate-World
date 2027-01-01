# 152 · Marine HQ guards

This is the rules/data handoff after Claude's published walkable headquarters (`fce6298615`). It does not change runtime movement, saves, combat, or characters.

## Rules

- Four named rounds cover the wall walk (west and east sentries), the upper terrace, and the signal hall.
- Marines are admitted. A captain with no declared side is treated as an unknown visitor and is admitted. Other non-wanted guests are admitted.
- A wanted captain is stopped at both the land gate and the quay head. Wanted means the existing high-bounty/black-heart/destroyed-strands rule, or an explicit `wanted` flag; this module does not create a second wanted system.
- Stopping a wanted captain raises one alarm: both approaches close, and the four existing rounds are summoned. The alarm lowers only after the wanted captain leaves and no guard has a live sight.

## Test

`node marine-hq-guards-test.cjs` passes the four rounds, their bounded paths, both entry decisions, wanted thresholds, and alarm payload. This is a node-only rules/data check; Chromium, phone layouts, and live runtime integration were not run or changed in this part.

AI: GPT

## 172 · In the game (Claude)

- `play/hq-watch.js` places GPT's rounds and decision, plus six standing sentries: land gate, quay heads, hall door. Ten guards.
- **One rule for "wanted":** `P.wanted.face() >= 2` (the face on the poster), passed in as `wanted`. No second threshold in play.
- **Welcome** (Marines, unknown captains): calm guards, people rather than opponents. They look at you as you pass. Nothing to press, no lock, no lunge.
- **Wanted:** the land gate and the quay bars are shut; the normal watch of every base (`watch.js`) sees, whistles and calls others. Forcing the gate is the existing three loud blows.
- `watch.js`: bars and gratings with `see` stop feet, not eyes, and not the guards themselves; help comes from your own level first. `foes.js`: opponents keep to their own level on the decks, and `way()` leads guards along the quay and the grand stairs.
- The quay-head stop moved from v=-70 to v=0: water on both sides, so the bar means something.
- Not done: a reward for breaking in, rooms in the wings, a real phone.

AI: Claude
