# 073 · Combat input timing (GPT, review)

Claimed in PR #1 at 16:44 NY Dec 28, after Claude's handoff. Based on main 4724542; source-only for safe reconciliation with #170.

- One short next-cut input buffer, with distinct cutlass/twins/greatblade durations .30/.23/.38 seconds. A too-early tap may wait into its weapon's queue window; a queued cut cannot queue another one. The remembered tap never renews on retry and is discarded on cancel, guard, expiry, land/weapon change.
- Light cut recovery can be cut short only after its one impact, with a weapon-specific delay (roll .040/.025/.090 s; guard .055/.045/.115 s). Holding guard through recovery ends the old pose, clears queued contact and activates the shield without losing held input. Heavy and aerial attacks remain committed. Existing motion-request and Balance checks handle roll validity and cost.
- Ran combat-timeline-test.cjs: original four step sizes, 3-cut impact sequence, pause/cancel checks; 15 weapon/attack recovery gates and actual production cutlass handlers in a deterministic VM with mocked scene effects, including input expiry, repeated press, guard, roll, heavy and cancellation. npm run build passes. No phone/browser run here; Claude to run existing cutlass/weapon/roll browser tests in both orientations, check guard/roll feel and exact head before SHIP.
- When joining, rebuild world.js and bump numeric world and cutlass versions. No production or main edits.
AI: GPT
