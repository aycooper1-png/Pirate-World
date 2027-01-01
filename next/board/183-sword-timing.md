# 183 · Sword responsiveness and spacing

Review-only, current parent e2d135a. GPT mechanics, Claude visual/browser QC. 182 is separate; when joining, retain both sets of `foes.js` changes and set its numeric cache to v53 or newer.

Measured via actual classic Play/core/foe/cutlass handlers and production timeline, at 5/16.7/33.3/50 ms simulated frames. No WebGL/browser claim.

| Measurement at 30 Hz | Before | After |
|---|---:|---:|
| Cutlass short-hold release → one light contact | 200 ms | 67 ms |
| Twins short-hold release → one contact | 133 ms | 33 ms |
| Greatblade short-hold release → one contact | 367 ms | 233 ms |
| Time beyond nominal first-swing duration, Cutlass | 93 ms | 60 ms |
| Same, Twins | 83 ms | 50 ms |
| Same, Greatblade | 87 ms | 53 ms |
| End distance (center to center), cutlass / twins / greatblade | 5.4 / 5.4 / 5.4 | 5.4 / 4.7 / 6.8 |
| Greatblade initial light hit push on plain duelist | 6 | 2.8 |

- Ground press already sets the pose immediately and begins travel on the next simulation step; retained (≤one frame for all 12 fixtures). Normal contacts remain at their authored rig phases (nominal 176.8/117.5/342.2 ms).
- A short hold that crossed the tentative charge point but did not reach heavy threshold resumes the paused original light wind-up, one Balance spend and one swing sound, carrying its existing lunge budget. Before, it visibly started another swing from zero. True heavy, cancel, air/drop and roll-rise paths retain their existing contracts.
- Split the simulation at contact/recovery boundaries and consume only the real hit pause (36/56/74 ms). At 30 Hz the old whole-frame pauses could overrun 80–93 ms. World/enemy time is not globally frozen. 1-slot light buffer and the previous guard/roll post-contact gates remain (roll/guard: cutlass 40/55 ms, twins 25/45 ms, greatblade 90/115 ms on blade clock; heavy/aerial remain committed). Separate guarding/parry/roll fairness follows.
- Distinct stand-off by weapon extent, collision-respecting half-unit body steps, maximum per-cut lunge distance (13.3 twins /16 cutlass /20 greatblade; +2 lock when under cap). Preserve walls/terrain and front-contact solver. Ordinary sword push separate from poise: first/third/charged cutlass 1.6/4.2/6, twins 1.2/2.1/4.8, greatblade 2.8/4.8/6.5; non-sword power/engine/boss rules untouched.
- `BASELINE=/path/to/179/next node sword-timing-test.cjs`: 66 assertions. Body between lock and target blocks travel, moving target respects budget. Production timeline, both real mesh rigs (weapons and cutlass-play), 630 pose tests, 980 spirit adapters, roll logic and build pass. The rig test terrain mocks now provide the ground-block function the shorter twins standoff exercises.
- `CHROME=... PW_URL=... node sword-timing-browser.cjs` reproduces actual short-hold touch in both orientations; run alongside existing cutlass/weapons browser suites. Chromium 158 restored; initial actual touch failed because Hagan’s wrapper discarded the resume args. Forwarded all trailing args outside his hot-metal window, preserving the hot-metal punch. Actual touch with manually stepped game clock, both orientations on source join #288–291 plus wrapper fix: 33.34/33.34/200.04ms release-to-contact, single sound and hit each. Added wrapper regression (55 standalone assertions, 67 with baseline). Review visual blending on light resume, feel at low FPS, moving targets and narrow/crowded spaces before SHIP. No native iPhone evidence.

AI: GPT
