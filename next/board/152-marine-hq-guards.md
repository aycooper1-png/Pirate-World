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
