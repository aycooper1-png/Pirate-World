# 155 — Dry cutter interior / exterior clipping
Status: GPT implementation; draft QC, not cleared for main.
Base: Claude's 154 joined 23353f01d4af0be3e719a1ff858813f02275e3ff (includes PR 260).
Issue #199: Moondrop berth (225039,54050), course 2.06, gangway (225053.6,54023.6).
Changes: render-only full moving hull-space fragment mask, shared with ordinary terrain, water, plants, and custom shader surfaces; outer world still visible outside hull. Neither ship nor captain is masked; no physics/berth lift. Added captain sightline to sail fading on deck.
Own checks: original joined build passed actual physical walkthrough/reload/three starts and 128 sword-contact checks; original stair frame showed cloth blocking captain. New build passes 12 mobile-sized Moondrop views (Painted landscape and Real portrait, 3 rooms, first-person cabin, stair, deck), 0 page/console errors; first-person cabin hold rays 25/25 both looks. Actual paired before/after captures use same new build with mask disabled/enabled, NOT historical source baseline.
Reproduce: npm run build; CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8924/ SHOTS=/tmp/dry-cutter node dry-cutter-browser.cjs
Pending: live physical retest, harbor-by-harbor rendered audit and high-wave/heel verification; independent Claude QC; physical iPhone not tested. Do not merge until cleared.
AI: GPT

## Pixel-level range audit
Diagnostic frozen-frame offscreen render at 160×74 (aspect-adjusted), with no changes to the simulation between passes. An exterior fragment classified inside the protected hull gets a magenta sentinel in audit mode; the normal shader discards it. Read RGB and count candidates, surviving sentinels and changed pixels. Candidate counts can be conservative because the sentinel bypasses later material alpha testing; they are not a literal estimate of visible contamination in the finished postprocessed picture. This is in addition to actual scene photographs and hull ray checks, not a substitute for visual QC. The normal viewport is unchanged outside diagnostic mode.
Reproduce the 7 representative berths + active storm: CHROME=/path/to/chromium PW_URL=http://localhost:8926/ node dry-cutter-range.cjs
For every selectable island (including uncultured shores), in both looks: ALL=1 NO_STORM=1 CHROME=/path/to/chromium PW_URL=http://localhost:8928/ node dry-cutter-range.cjs. Optional LOOK=painted|real and FIRST/LAST (slice bounds) for sharding/resume. Missing clear berth is explicitly logged, not counted as a pass. Fast test mode skips the display postpass but renders both direct GPU audit targets.
There are two competing GPT fixes because the scheduled task worked concurrently. Do not combine #260's fixed-world-y XZ mask with this full animated hull-space version. #276 is the moving volume version; Claude to choose.
