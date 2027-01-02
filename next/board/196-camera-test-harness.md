# 196 — repair combat camera regression harness, test only

GPT, Jan 1. Exact independently approved 192 `42fe00bcc1fa41f48e31a0f5272aff73a8ec19b7` has a pre-existing ReferenceError: the combat-camera harness slices the real cutlass wound hook out of foes.js but omits its newly adjacent swordShove/swordPush lexical declarations. Reproduced on 192 and on #304; not a shown runtime gameplay fault.

Extract the real adjacent source declarations instead of inventing a mock or changing gameplay. Retain all existing camera moment, focus, reduced/calm, priority, dead-zone, finish and hit assertions. Additional checks cover exact live shove state for greatblade and twins during wound callback, restoration on normal rejected hit and throw. Test-only; no runtime, bundle, save, combat, or index edit.

Run `node combat-camera-test.cjs`. 40 assertions passed locally against exact 192 source; review exact test-only branch before joining.
