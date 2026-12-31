# 111 — Complete-runtime QC companion (Dec 30, New York)

Scope: **test-only**, based on draft #243 exact `1ed94748ef7d7bad5884dc3c7f2474bd07c583e0`. No game/runtime, HTML, asset or production change. Do not merge this companion as approval of #243. Claude exact-head review is still needed. Approved main at testing was `b8e4b12ed43d1f6b147f9502c93facc1e3203505` (trial world v269), candidate world v276.

## Reproduced

- Restored all checked runtime/build paths from exact Git/deployed blobs. 383 sculpt and tale-source blobs matched, 961 non-board files present (local test-only changes excepted); 120 candidate board images/docs were unavailable in the local snapshot, not runtime dependencies. Full `npm run build` reproduced world.js, spirit-rules.js and tales.js byte-for-byte.
- Clean seeded monkey run, both phone-sized Chromium layouts, actual candidate, five powers/islands, no automatic healing, no page/HTTP/invariant errors. Painted 4,482 simulations + **47 actual vista draw calls**, four defeats including one permitted grace; Real 4,451 simulations + **48 actual draw calls**, four defeats including one grace. The earlier 4,484 figure was simulation/invariant checks, not rendered frames; local asset errors made the earlier run non-clean. Do not treat this as frame-rate measurement.
- The native multi-contact test completed both 844×390 Painted and 390×844 Real in its first version: actual joystick movement independent of 0.6 rad view swipe and 1.727× pinch, 5.323 movement units, zero drift on release; native cancel clears both; native power tap during roll casts once after roll. Extended rotation test completed Painted; initial Real extended run sampled pinch too early (state already had two view contacts, zoom still 1), so wait on actual event state before sampling. Revised Real run passed all four scenarios, including rotation while held and the subsequent native power tap. Painted extension passed before the added state wait; repeat exact final harness on both layouts.
- Original adventure, not test mode: all six defeat/reload paths passed (both phone layouts, 0 ms first-land-fall grace, 0 ms ship sink true loss, 600 ms land true loss). Actual damage API and browser reload, no seed rerun on reload. Coins 17, falls 1, recovery at Petalwind, one permitted grace retains power, true loss reduces rank and saves correct site; deck cleared and mission persists as intended. No browser/HTTP errors.
- Previously observed on same exact parent: 84 combat transition presses and 188 warning/damage cases plus four drain-only cases; the separate qc-one-press and qc-warning-time wrappers retain interval-based startup polling so these can be reproduced with animation frames disabled.

## Defects in test harness / outstanding

- Terrain escape harness shadowed its own callable clearance predicate with `let clear=true` precisely when a push goes nowhere. Renamed local flag to `wayClear`. Painted 758 sampled tight spots, 6,064 pushes, no clear-way dead or permanent trapped cases, one gap freed. Dynamic Ravenport synthetic dispatch emitted 28 pointer-capture errors (synthetic PointerEvent has no active native pointer ID). This is **not a clean dynamic pass**; only five accepted casts were observed, none stuck, five expired. Restrict capture stubbing to the single synthetic button during cast and rerun. Native capture has its own separate test. Real full terrain suite and corrected dynamic test pending.
- Generic repair-test timed out during Chromium reload; no repair-suite pass claimed. Sea-look long software-GPU draw run not complete. Both should be repeated without concurrent renderer load.
- New matched-port diagnostic lets a second reviewer compare exact baseline/candidate, same seeded eight foes and scene, same viewport, WebGL2 gl.finish, alternating batches. Both first scene preparations matched. Concurrent software-renderer load produced huge stalls (first baseline batch max 44 s), so **no reliable relative speed/FPS conclusion** from this run; rerun on an otherwise quiet machine. Physical iPhone behavior and performance remain untested.

## Run

Serve `next/` with `python -m http.server 8765`, use the project's Playwright installation and a Chromium binary in CHROME. For each of `LOOK=painted LAYOUT=landscape` and `LOOK=real LAYOUT=portrait`:

```sh
SEED=3112 IDS=eightwake,lanternstag,highreach,tackskin,duskpool RUNS=1 ACTIONS=45 ISLES='Ravenport,Pepper Pot,Test Island,Petalwind,Stag Hill' node monkey-test.cjs
node multi-touch-controls-browser.cjs
node defeat-reload-browser.cjs
POWER=bulwarkhand node stuck-test.cjs
```

Additionally `node qc-one-press-test.cjs`, `node qc-warning-time-test.cjs`; diagnostic only: serve exact main on 8778 and candidate on 8777, `node joined-perf-browser.cjs`. Do not run multiple GPU-heavy suites concurrently for timing. No changes to #243/game files. Independent quality-control request: review the harness fixes and rerun native controls and dynamic trap checks; keep #243 draft until independent exact-head verdict.

AI: GPT
