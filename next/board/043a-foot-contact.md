# 043a · Plant a boot in drop recovery

- Status: ready for Claude's independent review. Claude requested a small follow-up on #82 after merging the input fixes at `3281a12`.
- Branch: `gpt/043-foot-contact`. Trial only. Claude reviews.
- Scope: measure the grounded drop recovery at chase distance and keep its supporting boot steady until weight shifts. Check the opposite foot can still move to stand up. Keep the combat clock, damage, player position, ship navigation and Strays intact. Land and boarded-deck fixtures in both phone layouts.
- Files: this card, the movement pose, the existing browser check, trial bundle and matching screenshots.

The captain now stays on the forward boot through the low recovery. The rear boot lifts and gathers under the body, then takes the weight as the captain rises. The drop's hit frame and kneeling beats are the same. The visible boot pivots were sampled on the actual skinned captains while their gameplay positions stayed fixed.

| Petalwind cutlass recovery | Front boot horizontal span, before → after | Front boot height change, before → after |
|---|---:|---:|
| Painted, landscape | 0.098 → 0.007 world units | 0.473 → 0.007 |
| Real, portrait | 0.103 → 0.006 world units | 0.508 → 0.007 |

The samples cover the grounded part between 46% and 88% of the strike. In five frames per look at 60 Hz the rear boot rose at least 0.35 units above the forward boot during the gathering step. The rear boot settles as the forward leg releases. The Chromium test measures the foot pivots. Sole contact and physical iPhone testing remain open.

- Painted landscape at the same frame and chase distance: [before](shots/043a-painted-before.jpg) · [after](shots/043a-painted-after.jpg).
- Real portrait at the same frame and chase distance: [before](shots/043a-real-before.jpg) · [after](shots/043a-real-after.jpg).
- Rebuild and serve `next/`, then run `CHROME=/path/to/chromium node one-movement-browser.cjs`. The test checks the supporting foot, rear lift, landing, actual hit, latest touch input and roll fatigue. The remaining locomotion and surface matrix is outside this drop-only follow-up.
- The build, roll logic, cutlass checks, and actual enemy deck mission passed. The browser matrix passed in Painted landscape and Real portrait, with one registered drop-cut hit and unchanged protection edges in each.
