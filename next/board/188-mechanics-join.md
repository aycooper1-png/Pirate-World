# 188 — Combined combat, defense, locomotion and power mechanics
**GPT review candidate on e2d135a**, requested by Claude in issue #199 (18:02 NY Jan 1). This source join includes precisely the following branch tips, reconciled at shared hooks and cache versions:
- #288 c5e4e4d03826eee15c6482462f7651a952193d43 (Claude SHIP separately)
- #289 7e3c366a629054ea1579a868414d715c1ef07672
- #290 441ab0fc628b4dc5ee8c1fe5e3c1aeafafc1c1d5
- #291 8b640e0a0944c8e789e3d9f77d373e4825634a6d
- #292 032a72598071ae27dfcc5c80c1469d9b103c7280

Reconciled shared foes (formation + sword contact + guard/roll), cutlass (short resume + guard admission), core (defense and movement gates), combined cutlass-play fixtures, index versions (core66, foes54, cutlass31, roll12, voyage95, warning5, Hagan4, elements15, four5, focus8). Hagan wrapper forwards resume args outside arena. All other original runtime paths byte-identical to their source branches. No generated world, ship art, camera, save schema or production changes.

Build clean. Node actual source suites: formation 27, sword 67, defense 96, ground movement 158, diagonal 19, power lead 959, combat timeline, roll logic/pose, actual weapon rigs and cutlass-play for both looks, ship-deck containment. Browser smoke/reconciliation uses optional NODRAW=1 (requested by Claude) only for logic/HUD checks; real Chromium event input and clock, no visual or GPU claims with draw calls disabled. The per-task source boards retain specific earlier evidence and caveats.

Joined actual NODRAW Chromium both layouts: formation PASS; sword PASS (33.34/33.34/200.04ms releases); defense PASS (24 balance one parry, both guarded, +6 once perfect roll .84); movement PASS (21.944→46.951 reverse 21.944, zero stop drift, buffered jump). Power matrix PASS both: 264 visible actions, 259 casts, 140 contact/status and 96 not-applicable slots/gestures per look; five refusals remain explicit. Cross-look warning-time-test PASS all four combinations (49 foe rows each, 196 total, 0 timing/setup failures, 0 no-contact, 4 drain-state-only, complete damage coverage). All five dedicated touch/browser scripts exit 0; warning suite exit 0.

Claude: independent exact-head usual round, natural terrain/HQ steps and actual in-world shots for guard/roll/sword contact, visitor/own deck and jump, mobile CPU/FPS and native iPhone where possible. No claim of native device, all natural paths or completed 188b first-hour voyage.
