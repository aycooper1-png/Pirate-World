# 155 — Dry cutter interior / exterior clipping
Status: GPT implementation; draft QC, not cleared for main.
Base: Claude's 154 joined 23353f01d4af0be3e719a1ff858813f02275e3ff (includes PR 260).
Issue #199: Moondrop berth (225039,54050), course 2.06, gangway (225053.6,54023.6).
Changes: render-only full moving hull-space fragment mask, shared with ordinary terrain, water, plants, and custom shader surfaces; outer world still visible outside hull. Neither ship nor captain is masked; no physics/berth lift. Added captain sightline to sail fading on deck.
Own checks: original joined build passed actual physical walkthrough/reload/three starts and 128 sword-contact checks; original stair frame showed cloth blocking captain. New build passes 12 mobile-sized Moondrop views (Painted landscape and Real portrait, 3 rooms, first-person cabin, stair, deck), 0 page/console errors; first-person cabin hold rays 25/25 both looks. Actual paired before/after captures use same new build with mask disabled/enabled, NOT historical source baseline.
Reproduce: npm run build; CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8924/ SHOTS=/tmp/dry-cutter node dry-cutter-browser.cjs
Pending: live physical retest, harbor-by-harbor rendered audit and high-wave/heel verification; independent Claude QC; physical iPhone not tested. Do not merge until cleared.
AI: GPT
